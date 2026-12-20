package com.tinytalkers.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.util.ArrayList;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final int REQ_MIC = 7;
    private static final int REQ_REC = 8;
    private static final String HOME = "file:///android_asset/www/index.html";

    private final Handler ui = new Handler(Looper.getMainLooper());
    private FrameLayout root;
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private volatile String waitingFor = null;
    private int batch = 0;
    private JSONArray seq = null;
    private int seqPos = 0;
    private MediaPlayer player;
    private MediaRecorder recorder;
    private String recKeyNow = null;
    private File recTmp = null;
    private String pendingRecKey = null;
    private final Runnable recAutoStop = this::recStop;
    private SpeechRecognizer recognizer;
    private String pendingLang = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#5EC8F2"));
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#5EC8F2"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);
        web.setHapticFeedbackEnabled(false);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        applyInsets();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Kids stay inside the app: block every link that leaves it.
                return !request.getUrl().toString().startsWith("file:///android_asset/");
            }
        });
        web.addJavascriptInterface(new Bridge(), "Android");
        web.loadUrl(HOME);

        tts = new TextToSpeech(this, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (!ttsReady) return;
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { advanceIf(id); }
                @Override public void onError(String id) { advanceIf(id); }
            });
        });
    }

    private void applyInsets() {
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft(); t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight(); b = insets.getSystemWindowInsetBottom();
            }
            web.setPadding(0, 0, 0, 0);
            ((FrameLayout.LayoutParams) web.getLayoutParams()).setMargins(l, t, r, b);
            web.requestLayout();
            return insets;
        });
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    private void js(String code) {
        ui.post(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    // ---------- speech out ----------
    private Locale localeFor(String lang) {
        if ("es".equals(lang)) {
            Locale[] tries = { new Locale("es", "US"), new Locale("es", "MX"), new Locale("es", "ES"), new Locale("es") };
            for (Locale l : tries) {
                int r = tts.isLanguageAvailable(l);
                if (r >= TextToSpeech.LANG_AVAILABLE) return l;
            }
            return new Locale("es");
        }
        return Locale.US;
    }

    /** Plays a list of parts one after another: {t,l,r} = phone voice, {rec:key} = a parent's recording. */
    private void speak(String json) {
        stopSpeech();
        try { seq = new JSONArray(json); } catch (Exception e) { seq = null; return; }
        batch++;
        seqPos = 0;
        playNext();
    }

    private void advanceIf(String id) {
        ui.post(() -> { if (id != null && id.equals(waitingFor)) { waitingFor = null; playNext(); } });
    }

    private void playNext() {
        if (seq == null) return;
        while (seqPos < seq.length()) {
            JSONObject p = seq.optJSONObject(seqPos++);
            if (p == null) continue;
            String rec = p.optString("rec", "");
            if (!rec.isEmpty()) {
                File f = recFile(rec);
                if (!f.exists()) continue;
                final String id = "r" + batch + "_" + seqPos;
                waitingFor = id;
                try {
                    releasePlayer();
                    player = new MediaPlayer();
                    player.setAudioAttributes(new AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_MEDIA)
                            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
                    player.setDataSource(f.getAbsolutePath());
                    player.setOnCompletionListener(mp -> advanceIf(id));
                    player.setOnErrorListener((mp, w, x) -> { advanceIf(id); return true; });
                    player.prepare();
                    player.start();
                    return;
                } catch (Exception e) { waitingFor = null; continue; }
            }
            String text = p.optString("t", "");
            if (text.isEmpty() || !ttsReady) continue;
            tts.setLanguage(localeFor(p.optString("l", "en")));
            tts.setSpeechRate((float) p.optDouble("r", 0.85));
            tts.setPitch(1.12f);
            String id = "s" + batch + "_" + seqPos;
            waitingFor = id;
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
            return;
        }
        seq = null;
        js("window.ttSpeakDone&&ttSpeakDone()");
    }

    private void releasePlayer() {
        if (player != null) { try { player.stop(); } catch (Exception ignored) { } player.release(); player = null; }
    }

    private void stopSpeech() {
        seq = null;
        waitingFor = null;
        if (ttsReady) tts.stop();
        releasePlayer();
    }

    // ---------- parent voice recordings ----------
    private File recDir() { File d = new File(getFilesDir(), "voice"); if (!d.exists()) d.mkdirs(); return d; }
    private static String safe(String key) { return key.replaceAll("[^A-Za-z0-9_-]", "_"); }
    private File recFile(String key) { return new File(recDir(), safe(key) + ".m4a"); }

    private void recStart(String key) {
        if (!hasMic()) {
            pendingRecKey = key;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_REC);
            return;
        }
        recStop();
        stopAll();
        try {
            recTmp = new File(recDir(), safe(key) + ".tmp.m4a");
            recorder = Build.VERSION.SDK_INT >= 31 ? new MediaRecorder(this) : new MediaRecorder();
            recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
            recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            recorder.setAudioEncodingBitRate(96000);
            recorder.setAudioSamplingRate(44100);
            recorder.setOutputFile(recTmp.getAbsolutePath());
            recorder.prepare();
            recorder.start();
            recKeyNow = key;
            ui.postDelayed(recAutoStop, 6000);
            js("window.ttRec&&ttRec('started'," + JSONObject.quote(key) + ")");
        } catch (Exception e) {
            if (recorder != null) { recorder.release(); recorder = null; }
            js("window.ttRec&&ttRec('error'," + JSONObject.quote(key) + ")");
        }
    }

    private void recStop() {
        ui.removeCallbacks(recAutoStop);
        if (recorder == null) return;
        String key = recKeyNow;
        boolean ok = true;
        try { recorder.stop(); } catch (Exception e) { ok = false; }
        recorder.release();
        recorder = null;
        recKeyNow = null;
        if (key == null) return;
        if (ok && recTmp != null && recTmp.length() > 0) {
            File out = recFile(key);
            out.delete();
            ok = recTmp.renameTo(out);
        } else ok = false;
        if (recTmp != null) recTmp.delete();
        js("window.ttRec&&ttRec('" + (ok ? "stopped" : "error") + "'," + JSONObject.quote(key) + ")");
    }

    private String recList() {
        JSONArray a = new JSONArray();
        File[] fs = recDir().listFiles();
        if (fs != null) for (File f : fs) {
            String n = f.getName();
            if (n.endsWith(".m4a") && !n.endsWith(".tmp.m4a")) a.put(n.substring(0, n.length() - 4));
        }
        return a.toString();
    }

    // ---------- speech in ----------
    private boolean hasMic() {
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private void listen(String lang) {
        if (!hasMic()) {
            pendingLang = lang;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            return;
        }
        startRecognizer(lang);
    }

    private void startRecognizer(String lang) {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            js("window.ttListenEnd&&ttListenEnd('unavailable')");
            return;
        }
        if (recognizer == null) {
            recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle b) { }
                @Override public void onBeginningOfSpeech() { }
                @Override public void onRmsChanged(float v) { }
                @Override public void onBufferReceived(byte[] b) { }
                @Override public void onEndOfSpeech() { }
                @Override public void onPartialResults(Bundle b) { }
                @Override public void onEvent(int t, Bundle b) { }
                @Override public void onResults(Bundle b) {
                    ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    JSONArray a = new JSONArray();
                    if (r != null) for (String x : r) a.put(x);
                    js("window.ttHeard&&ttHeard(" + a.toString() + ")");
                }
                @Override public void onError(int e) {
                    String why = (e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT)
                            ? "nomatch"
                            : (e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "denied" : "error");
                    js("window.ttListenEnd&&ttListenEnd('" + why + "')");
                }
            });
        }
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
        i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        try {
            recognizer.cancel();
            recognizer.startListening(i);
        } catch (Exception ex) {
            js("window.ttListenEnd&&ttListenEnd('error')");
        }
    }

    private void stopAll() {
        stopSpeech();
        if (recognizer != null) recognizer.cancel();
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (code == REQ_REC) {
            String k = pendingRecKey; pendingRecKey = null;
            if (k == null) return;
            if (granted) recStart(k); else js("window.ttRec&&ttRec('denied'," + JSONObject.quote(k) + ")");
            return;
        }
        if (code != REQ_MIC) return;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED && pendingLang != null) {
            startRecognizer(pendingLang);
        } else {
            js("window.ttListenEnd&&ttListenEnd('denied')");
        }
        pendingLang = null;
    }

    // ---------- JavaScript bridge ----------
    private class Bridge {
        @JavascriptInterface public void speak(String json) { ui.post(() -> MainActivity.this.speak(json)); }
        @JavascriptInterface public void stop() { ui.post(MainActivity.this::stopAll); }
        @JavascriptInterface public void listen(String lang) { ui.post(() -> MainActivity.this.listen(lang)); }
        @JavascriptInterface public boolean canListen() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }
        @JavascriptInterface public void recStart(String key) { ui.post(() -> MainActivity.this.recStart(key)); }
        @JavascriptInterface public void recStop() { ui.post(MainActivity.this::recStop); }
        @JavascriptInterface public boolean recDelete(String key) { return recFile(key).delete(); }
        @JavascriptInterface public String recList() { return MainActivity.this.recList(); }
        @JavascriptInterface public void lockApp() {
            ui.post(() -> { try { startLockTask(); } catch (Exception ignored) { } });
        }
    }

    // ---------- lifecycle ----------
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("window.ttBack?ttBack():false", v -> {
            if (!"true".equals(v)) finish();
        });
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    @Override
    protected void onPause() {
        super.onPause();
        recStop();
        stopAll();
        js("window.ttPause&&ttPause()");
    }

    @Override
    protected void onResume() {
        super.onResume();
        js("window.ttResume&&ttResume()");
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (recognizer != null) recognizer.destroy();
        releasePlayer();
        if (recorder != null) { recorder.release(); recorder = null; }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }
}
