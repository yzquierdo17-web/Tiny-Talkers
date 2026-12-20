# Tiny Talkers

A learning app for toddlers aged 1 to 5, with Kiki the parrot as their buddy.
Voice-first with big pictures, English, Spanish or both, no ads and no internet needed.

## Install
Open **Releases** on your Android phone, download `TinyTalkers.apk` and tap it to install.
Every push to `main` builds a new APK automatically (GitHub Actions).

## What's inside
- **Talk:** 7 word packs (first words, animals, my body, family, food, clothes, action words). Kiki says the word, says it slowly, then listens and gives a star when your child says it.
- **Learn:** ABC with letter pictures and the ABC song, shapes, numbers, colors, fruits, feelings.
- **Games:** Find it, Who says?, Bubbles, Count, Match, Color in, Sort. Each game levels up or down by itself.
- **Rewards:** stars, confetti, Kiki cheering, and a sticker for every star to place in a sticker book.
- **Grown-ups** (press and hold): child's name and picture, age, language, voice speed, sound effects, music, microphone, screen-time limit, pin the app, a progress page, and recording your own voice for each word.

## Code
`app/src/main/assets/www/` is the app (HTML + `js/`), and `MainActivity.java` is a small native bridge for the phone's voice, speech recognition, and recording/playing a parent's voice.
