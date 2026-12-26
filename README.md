<div align="center">

# Lisan · لسان

**Learn Arabic. Understand the Quran.**

A free, beginner-friendly Quranic Arabic learning website, designed for learners who want to understand the words they encounter in the Quran and their prayers.

**[Open Lisan](https://salimtech1.github.io/Lisan/)** · [Alternate live site](https://arabic-for-muslims.sarimu-7620.chatgpt.site)

</div>

## Learn at your own pace

- Begin with an optional private intention reflection and Quranic duas for learning.
- Study in a clean, editorial reading layout. Choose warm paper, light, dark, or match your device, adjust Arabic text size, and hide or show Latin-letter transliteration from **Aa Reading settings**.
- Learn the Arabic script, its vowel marks, and common particles and grammar.
- Explore vocabulary, roots and verses from Al-Fatihah, Al-Ikhlas and a dua for knowledge.
- Practice with flashcards, short quizzes and explanations.
- **Verse Explorer:** tap words in 15 Quranic passages for contextual meanings, grammar, roots where applicable, and precise source references.
- **Listen:** open the corresponding verse on Quran.com for recitation; audio stays on the source website.
- **Mistake Trainer:** revisit missed questions in a private, device-local retry queue without changing previous lesson scores.
- **Listen & Repeat:** choose a Quranic vocabulary word, hear approximate spoken pronunciation from an installed local Arabic voice (or listen using the source website), record up to 15 seconds, and compare your own playback. No speech recognition or pronunciation score.
- Review words over time and track progress locally in your browser.
- Use it without an account, advertising, or paid API keys.

## Screenshots

[![Lisan welcome dashboard](screenshots/home.jpg)](https://salimtech1.github.io/Lisan/)

| Renew your intention | Quranic Arabic lesson |
| :---: | :---: |
| ![Optional intention reflection and Quranic dua](screenshots/intention.jpg) | ![Arabic script lesson with source citations](screenshots/lesson.jpg) |

| Reading preferences | Dark theme |
| :---: | :---: |
| ![Appearance and text size controls](screenshots/settings.jpg) | ![Dark mode reading settings](screenshots/dark.jpg) |

![Interactive Arabic flashcard prompt](screenshots/flashcard.jpg)

## Run locally

No framework, account or build service is required. Clone this repository and serve the `docs/` directory over HTTP:

```bash
git clone https://github.com/salimtech1/Lisan.git
cd Lisan
python3 -m http.server 8080 --directory docs
```

Open [http://localhost:8080](http://localhost:8080). After the first online visit, supported browsers can use the service worker to cache the app for offline study. Your reading progress stays on that device. Microphone practice requires HTTPS (or localhost) and a browser with microphone permission and MediaRecorder support. An installed Arabic voice is needed for local synthesized vocabulary pronunciation; it is not Quran recitation or tajwid.

## Learning methodology and sources

- Quranic passages are referenced by surah and ayah, linked to [Quran.com](https://quran.com/).
- Linguistic concepts are cross-checked against the [Quranic Arabic Corpus](https://corpus.quran.com/documentation/).
- Bundled Noto Naskh Arabic font: [font license](docs/FONT-LICENSE.txt).
- The text uses simplified Arabic orthography for learning, not a complete mushaf. Short English glosses are teaching aids, not authoritative full tafsir.
- Transliteration is approximate. Consult a qualified teacher for pronunciation, recitation, and deeper interpretation.

The intention reflection is optional and private; it is not presented as a required formula or religious obligation. Lisan is a learning tool, not a source of religious rulings.

## Privacy

Lessons, exercises, mistakes, preferences and progress are processed locally. External listening opens Quran.com. Optional Listen & Repeat requests microphone permission only when you click Record; the temporary in-memory recording is never uploaded or stored persistently, and is discarded on changing words or leaving the practice view. No microphone is required for other lessons. No user accounts, personal information, tracking, or server-side progress storage are required.
