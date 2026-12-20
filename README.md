# Tiny Talkers

A learning app for toddlers aged 1 to 5: learning to talk, shapes, numbers, fruits, colors and games.
Voice-first with big pictures, English, Spanish or both, and no ads or internet needed.

## Install
Open **Releases** on your Android phone, download `TinyTalkers.apk` and tap it to install.
Every push to `main` builds a new APK automatically (GitHub Actions).

## Inside
- **Talk:** 12 first words. It says the word, says it slowly, then listens and gives a star when your child says it.
- **Shapes, Numbers, Fruits, Colors:** swipeable cards that speak.
- **Games:** Find it, Bubbles, Count, Match.
- **Grown-ups** (press and hold): age 1-2 / 3-5, language, voice speed, sound, microphone, pin the app.

The app is a WebView (`app/src/main/assets/www/index.html`) with a small native bridge (`MainActivity.java`) for text-to-speech and speech recognition.
