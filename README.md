# RAW POWER — rawnordicpower.com

Общий сайт двух проектов. Домен rawnordicpower.com (Porkbun, GitHub Pages, репозиторий AlenaCh514/rawnordicpower).

## Структура

- `index.html` — чёрная главная RAW POWER: две карточки проектов.
- `raw-nordic/` — Raw Nordic Power (английский):
  - `index.html` — домашняя: раздел «Songs» + кнопка «Sing Along», карусель видео (первые 12 клипов), раздел «Albums», «About».
  - `songs.html` — полный список песен + тексты.
  - `songs.js` — список песен и ссылки (LINKS).
  - `audio/` — MP3 песен. `assets/` — логотип и баннер.
- `boromir-dara/` — Boromir & Dara (русский):
  - `index.html` — домашняя: раздел «Песни» + кнопка «Поём вместе», карусель видео (8 клипов), раздел «Альбомы», «О нас».
  - `songs.html` — полный список песен (25) + тексты.
  - `songs.js` — список песен и ссылки (LINKS). Генерируется скриптом `gen-songs.py` из MP3 в `audio/`.
  - `audio/` — 25 MP3 (320 kbps). `assets/` — аватар и баннер.
- `assets/` — общие картинки главной (баннеры и аватары обоих проектов).

## Кнопки у песен

- Boromir & Dara: «Скачать бесплатно» (MP3) + «Текст» + «Видео» + «Помочь артисту».
- Raw Nordic Power: «Текст» + «Видео» + «Помочь артисту» (без бесплатного скачивания — только магазины).
- Ссылки внизу — просто словами: Spotify, Apple Music, Amazon Music, YouTube, Facebook, Instagram, TikTok.

## Как добавить песню самой

- Raw: MP3 в `raw-nordic/audio/`, блок песни в `raw-nordic/songs.js` перед `];` (id, title, mp3, video, lyrics).
- Boromir: MP3 в `boromir-dara/audio/`, затем блок песни в `boromir-dara/songs.js` (или поправь список в `gen-songs.py` и запусти его).
- После Commit на GitHub сайт обновляется через ~2 мин.

## Что пока не готово (03.12.2026)

- Ссылка для донатов («Помочь артисту» / «Support the Artist») — кнопки показывают «скоро появится».
- Тексты песен Boromir & Dara — на сайте стоит «Текст скоро появится», тексты пришлёт она.
- Google Analytics — заводится отдельно, код вставится на все страницы.
- Ссылка на Facebook-страницу Boromir & Dara — в подвале её пока нет.
- У викингов в «Альбомах»: THE NORTH AWAKENS + 40-минутный микс Iron Rhythm of the North (второго альбома-видео на YouTube нет).
