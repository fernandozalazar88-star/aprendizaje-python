# Aprendizaje Python

Learn Python by playing: an educational quiz (UI in Spanish) with 5 levels,
50 questions, hints, streaks and synthesized sounds. Version 1.2.
Works fully offline; no permissions requested.

<p>
  <img src="screenshot-welcome.png" width="260" alt="Aprendizaje Python welcome screen">
  <img src="screenshot-quiz.png" width="260" alt="Question with the 'Aprender más' hint open">
  <img src="screenshot-results.png" width="260" alt="Level passed results screen">
</p>

## Features

- **5 levels, 50 questions** — 10 per level, 3 options each, shuffled on every run.
- **“Aprender más” hint before answering** — a short conceptual explanation
  without examples and without revealing the correct option.
- **Explanation + code example after answering** — every question has one.
- **Mistake review round** — questions you miss come back at the end of the level.
- **Spaced review** — missed questions return after 1 → 3 → 7 → 16 days until
  mastered, with a “Repaso de hoy” card on the levels screen.
- **Jokers (1 per level session):** 50:50, “Ver ejemplo” (−10 pts if correct)
  and “Segunda oportunidad” (retry the question; a corrected answer is worth 5 pts).
- **Two streaks:** daily streak (consecutive days playing) and in-session
  correct-answer streak, with a points bonus.
- **Per-topic statistics and 11 achievements** — accuracy by category with a
  “topic to reinforce” hint, plus unlockable achievements tracked in the profile.
- **Progress saved locally** in `localStorage` (points, best accuracy per level,
  streaks, categories, review schedule, achievements). Levels unlock at 70%
  accuracy or higher.
- **Sounds synthesized with the Web Audio API** — no audio files, toggle 🔊/🔇.
- Animated feedback, progress bar and confetti when a level is passed.
- Self-hosted font, production Content-Security-Policy, no network requests.

## Run the web version

Requires Node.js.

```sh
npm install
npm run dev      # http://localhost:5173
```

Production build (what the APK packages):

```sh
npm run build    # outputs dist/
npm run preview  # http://localhost:4173
```

## Build the Android APK

Requires Node.js, JDK 17 and the Android SDK
(platform 35, build-tools 35.0.0).

```sh
cd android && ./build-apk.sh
```

The script builds the web app, copies `dist/` into the app assets, and
packages a signed WebView APK at `aprendizaje-python.apk` in the project root.
No Gradle and no AndroidX: the Java shell is compiled against the Android
framework APIs only (`javac --release 8`), then packaged with
`aapt2` / `d8` / `apksigner`. If no local debug keystore exists, the script
generates one automatically.

## Tech

- **Web:** React 18 + TypeScript + Vite 8.
- **Android:** native Java WebView shell serving the bundled web app from a
  virtual `https://appassets.local` origin (equivalent to WebViewAssetLoader,
  without AndroidX and without the `INTERNET` permission).
- **Permissions:** none.

This is source-only: `.gitignore` excludes `node_modules/`, the web build
output, the generated asset copies, the local debug keystore and the built APK
(regenerate them with the commands above).

Personal sideload build (debug-signed for your own devices) — not a
Play Store release.

## Structure

```
src/          React app (components, hooks, data, utils)
android/      WebView shell + script that generates the APK
index.html    web entry point
vite.config.ts  Vite config (production CSP injected at build time)
```
