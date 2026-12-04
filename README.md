# RAW POWER — rawnordicpower.com

Общий сайт двух проектов. Домен rawnordicpower.com (Porkbun, GitHub Pages, репозиторий AlenaCh514/rawnordicpower).

Аудио живёт в ОТДЕЛЬНЫХ репозиториях (с 04.12.2026, чтобы сайту хватало места):
- Песни Boromir & Dara — репозиторий AlenaCh514/boromir-dara-songs (полные MP3).
- Песни Raw Nordic Power — репозиторий AlenaCh514/raw-nordic-power-songs (только превью ~30 сек).
- В этом репозитории — только сайт: страницы, обложки, баннеры, видео-баннеры.

## Структура

- `index.html` — чёрная главная RAW POWER: две карточки проектов.
- `raw-nordic/` — Raw Nordic Power (английский):
  - `index.html` — домашняя: раздел «Songs» + кнопка «Sing Along», карусель видео (первые 12 клипов), раздел «Albums», «About».
  - `songs.html` — полный список песен + тексты.
  - `songs.js` — список песен и ссылки (LINKS). Превью песен — прямые ссылки raw.githubusercontent.com на репозиторий raw-nordic-power-songs.
  - `assets/` — логотип, баннер, обложки песен (`assets/covers/`).
- `boromir-dara/` — Boromir & Dara (русский):
  - `index.html` — домашняя: раздел «Песни» + кнопка «Поём вместе», карусель видео (8 клипов), раздел «Альбомы», «О нас».
  - `songs.html` — полный список песен (24) + тексты.
  - `songs.js` — список песен и ссылки (LINKS). MP3 — прямые ссылки raw.githubusercontent.com на репозиторий boromir-dara-songs.
  - `assets/` — аватар, баннер, обложки песен (`assets/covers/`).
- `assets/` — общие картинки главной (баннеры и аватары обоих проектов).

## Кнопки у песен

- Boromir & Dara: «Скачать бесплатно» (MP3) + «Видео» + «Spotify» + «Помочь артисту» + «Скопировать ссылку».
- Raw Nordic Power: превью песни (~30 сек, припев) прямо на сайте + «Видео» + «Spotify» + «Support the Artist» + «Copy link». Целиком песня — на Spotify, бесплатного скачивания нет.
- Ссылки внизу — просто словами: Spotify, Apple Music, Amazon Music, YouTube, Facebook, Instagram, TikTok.

## Как добавить песню самой

- Raw: сделай превью (~30 сек, самый громкий кусок — припев), загрузи его в репозиторий raw-nordic-power-songs, затем блок песни в `raw-nordic/songs.js` СВЕРХУ списка (новые песни — всегда сверху). Подробности — в шапке `raw-nordic/songs.js`.
- Boromir: MP3 в репозиторий boromir-dara-songs, затем блок песни в `boromir-dara/songs.js` после последнего блока. Подробности — в шапке `boromir-dara/songs.js`.
- После Commit на GitHub сайт обновляется через ~2 мин.

## Что пока не готово (04.12.2026)

- Ссылка для донатов («Помочь артисту» / «Support the Artist») — кнопки показывают «скоро появится».
- Тексты песен Boromir & Dara — на сайте стоит «Текст скоро появится», тексты пришлёт она.
- Страницы альбомов с прослушиванием без видео — ждут составов альбомов от неё.
- У викингов в «Альбомах»: THE NORTH AWAKENS + 40-минутный микс Iron Rhythm of the North (второго альбома-видео на YouTube нет).
