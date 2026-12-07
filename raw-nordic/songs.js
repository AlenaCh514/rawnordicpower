/* ============================================================
   RAW NORDIC POWER — СПИСОК ПЕСЕН
   ------------------------------------------------------------
   НА САЙТЕ ИГРАЕТ ТОЛЬКО ПРЕВЬЮ ПЕСНИ (~30 сек, припев).
   Целиком песня слушается на Spotify (кнопка Spotify у песни).
   Бесплатного скачивания у викингов нет.

   ГДЕ ЧТО ЛЕЖИТ:
   - Превью (~30 сек, MP3) — в ОТДЕЛЬНОМ репозитории
     raw-nordic-power-songs
     (https://github.com/AlenaCh514/raw-nordic-power-songs).
   - Полные MP3 песен — в Google Drive (архив), на сайте их нет.
   - Обложки — в папке assets/covers/ рядом с этим файлом.

   КАК ДОБАВИТЬ НОВУЮ ПЕСНЮ САМОЙ (без Muse):
   1. Сделай превью песни (~30 сек, самый громкий кусок — припев)
      и загрузи его в репозиторий raw-nordic-power-songs
      (GitHub → raw-nordic-power-songs → Add file → Upload files).
      Имя файла превью — латиницей, например: new-song-preview.mp3
   2. Скопируй блок одной песни ниже (от { до },) и вставь его
      СВЕРХУ списка, перед первой песней (новые песни — всегда
      сверху, старые — ниже по порядку).
   3. Поменяй в скопированном блоке:
      - id: короткое имя песни латиницей, без пробелов
        (например: "never-give-up")
      - title: название песни, как оно показывается на сайте,
        с большой буквы, как положено (например: "Never Give Up")
      - mp3: ПОЛНАЯ ссылка на превью:
        https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/
        + имя файла превью
      - cover: обложка песни, например "assets/covers/never-give-up.jpg"
        (или "" если обложки нет)
      - video: ссылка на клип на YouTube (или "" если пока нет)
      - spotify: ссылка на песню в Spotify
        (или "" если песни нет в Spotify)
      - lyrics: текст песни между обратными кавычками `
        (пусто — показывается «Текст скоро появится»)
   4. Сохрани файл — песня сама появится на сайте.
   Кнопка "Support the Artist" пока без ссылки — она появится,
   когда будет ссылка для донатов.
   ============================================================ */

/* Ссылки на магазины — кнопки сверху и внизу сайта.
   Вставь сюда ссылки на свои страницы артиста.
   Пустая строка "" — кнопка не показывается. */
const LINKS = {
  spotify: "https://open.spotify.com/artist/4Q9DwFClcy4tc3WDVEiBjY",
  apple: "https://music.apple.com/us/artist/raw-nordic-power/6796071953",
  amazon: "https://music.amazon.com/artists/B0HC5DM6D9",
  youtube: "https://www.youtube.com/@RawNordicPower"
};

const SONGS = [
  {
    id: "i-am-ragna",
    title: "I Am Ragna",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/i-am-ragna-preview.mp3",
    cover: "assets/covers/i-am-ragna.jpg",
    video: "https://www.youtube.com/watch?v=W3xrZftW6M4",
    spotify: "https://open.spotify.com/track/4iupBZIZfwJZk0ody5YRpj",
    lyrics: ``
  },
  {
    id: "stolen-drakkar",
    title: "Stolen Drakkar",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/stolen-drakkar-preview.mp3",
    cover: "assets/covers/stolen-drakkar.jpg",
    video: "https://www.youtube.com/watch?v=SerIWKykvUQ",
    spotify: "https://open.spotify.com/track/4aVpmb5RUDSdNIGYFEYBuc",
    lyrics: ``
  },
  {
    id: "the-island-of-the-dammed",
    title: "The Island of the Dammed",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-island-of-the-dammed-preview.mp3",
    cover: "assets/covers/the-island-of-the-dammed.jpg",
    video: "",
    spotify: "",
    lyrics: ``
  },
  {
    id: "the-valkyries-call",
    title: "The Valkyries Call!",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-valkyries-call-preview.mp3",
    cover: "assets/covers/the-valkyries-call.jpg",
    video: "https://www.youtube.com/watch?v=MhtQZtACJLg",
    spotify: "",
    lyrics: `Raise your shields!
Raise your blades!
Hear the call!
No one fades!

From the mountains, from the skies,
Hear the ravens, hear their cries!
Through the thunder, through the flame,
Warriors rise to claim their name!

Do you hear them?
Do you hear?

They are calling!
They are near!

The dead arise, the dead return!
The ravens cry, the heavens burn!

THE VALKYRIES CALL!
RISE, warrior, RISE!
A NEW BATTLE WAITS!
BEHOLD THE SKIES!

THE VALKYRIES CALL!
RISE FROM THE GROUND!
A NEW fight AWAITS!
HEAR THIS SOUND!
THE VALKYRIES CALL!

Across the sky, their shadows fly,
With wings of fire, they ride the night.
They choose the fallen, call their name,
And lead them through the gates of flame.

Hear them calling!
Hear them cry!

Raise your voices!
Touch the sky!

The dead arise, the dead return!
The ravens cry, the heavens burn!

THE VALKYRIES CALL!
RISE, warrior, RISE!
A NEW BATTLE WAITS!
BEHOLD THE SKIES!

THE VALKYRIES CALL!
RISE FROM THE GROUND!
A NEW fight AWAITS!
HEAR THIS SOUND!
THE VALKYRIES CALL!

They fall at dusk, they rise at dawn,
Their swords are ready, their fear is gone.
They fight again, they never tire,
Till Odin calls them back to fire!

Fall and rise!
Fight again!

Death is not the end!
We rise again!

The dead arise, the dead return!
The ravens cry, the heavens burn!

THE VALKYRIES CALL!
RISE, warrior, RISE!
A NEW BATTLE WAITS!
BEHOLD THE SKIES!

THE VALKYRIES CALL!
RISE FROM THE GROUND!
A NEW fight AWAITS!
HEAR THIS SOUND!
THE VALKYRIES CALL!

Fall and rise!
Fight again!

THE VALKYRIES CALL!`
  },
  {
    id: "never-give-up",
    title: "Never Give Up",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/never-give-up-preview.mp3",
    cover: "assets/covers/never-give-up.jpg",
    video: "https://www.youtube.com/watch?v=PKjgEfUN7OY",
    spotify: "https://open.spotify.com/track/3vY6BzAFabjA2LtkagLgpK",
    lyrics: ``
  },
  {
    id: "wake-your-dragon",
    title: "Wake Your Dragon",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/wake-your-dragon-preview.mp3",
    cover: "assets/covers/wake-your-dragon.jpg",
    video: "https://www.youtube.com/watch?v=lxsPuSbHGjs",
    spotify: "https://open.spotify.com/track/1QizpOtREp0QjLus7W6358",
    lyrics: ``
  },
  {
    id: "we-are-wolves",
    title: "We Are Wolves",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/we-are-wolves-preview.mp3",
    cover: "assets/covers/we-are-wolves.jpg",
    video: "https://www.youtube.com/watch?v=djUAvRsJBxg",
    spotify: "https://open.spotify.com/track/3GuWOvAWjtDq5gzb7ZXjU6",
    lyrics: ``
  },
  {
    id: "strike-the-ground",
    title: "Strike the Ground",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/strike-the-ground-preview.mp3",
    cover: "assets/covers/strike-the-ground.jpg",
    video: "",
    spotify: "https://open.spotify.com/track/60sgERnJSp0p0TnE8vwhJH",
    lyrics: ``
  },
  {
    id: "two-hunters",
    title: "Two Hunters",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/two-hunters-preview.mp3",
    cover: "assets/covers/two-hunters.jpg",
    video: "https://www.youtube.com/watch?v=PMz7RoOb8C0",
    spotify: "https://open.spotify.com/track/53s2RUHOSsDQhnGTYtiMkX",
    lyrics: ``
  },
  {
    id: "gates-of-valhalla",
    title: "Gates of Valhalla",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/gates-of-valhalla-preview.mp3",
    cover: "assets/covers/gates-of-valhalla.jpg",
    video: "https://www.youtube.com/watch?v=hkCMO82J6-U",
    spotify: "https://open.spotify.com/track/4SGd2SEAo0n3nAh8KBjVaV",
    lyrics: ``
  },
  {
    id: "the-ravens-call",
    title: "The Raven's Call",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-ravens-call-preview.mp3",
    cover: "assets/covers/the-ravens-call.jpg",
    video: "https://www.youtube.com/watch?v=wrNSMePum80",
    spotify: "https://open.spotify.com/track/65aJf309YigfqoYTjgfO5H",
    lyrics: ``
  },
  {
    id: "thor-thunder",
    title: "Thor Thunder",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/thor-thunder-preview.mp3",
    cover: "assets/covers/thor-thunder.jpg",
    video: "",
    spotify: "",
    lyrics: ``
  },
  {
    id: "berserker-rage",
    title: "Berserker Rage",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/berserker-rage-preview.mp3",
    cover: "assets/covers/berserker-rage.jpg",
    video: "https://www.youtube.com/watch?v=Aj5y4n6wA6w",
    spotify: "https://open.spotify.com/track/4QqnRouy64iFz6iY7fS5Wt",
    lyrics: ``
  },
  {
    id: "black-wings-rise",
    title: "Black Wings Rise",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/black-wings-rise-preview.mp3",
    cover: "assets/covers/black-wings-rise.jpg",
    video: "https://www.youtube.com/watch?v=JeQY60yZHvA",
    spotify: "https://open.spotify.com/track/2QfKCQPqumWAvpDiWl1KFS",
    lyrics: ``
  },
  {
    id: "blood-eagle",
    title: "Blood Eagle",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/blood-eagle-preview.mp3",
    cover: "assets/covers/the-blood-eagle.jpg",
    video: "https://www.youtube.com/watch?v=qmYYrZ9rcEA",
    spotify: "https://open.spotify.com/track/5WTDu8migBQcVOCkhXFBf5",
    lyrics: ``
  },
  {
    id: "dragon-of-the-waves",
    title: "Dragon of the Waves",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/dragon-of-the-waves-preview.mp3",
    cover: "assets/covers/dragon-of-the-waves.jpg",
    video: "",
    spotify: "https://open.spotify.com/track/04E3ouhEZJd09fpbS1eWIn",
    lyrics: ``
  },
  {
    id: "horns-of-valhalla",
    title: "Horns of Valhalla",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/horns-of-valhalla-preview.mp3",
    cover: "assets/covers/horns-of-valhalla.jpg",
    video: "https://www.youtube.com/watch?v=kR0JTKhPcO8",
    spotify: "https://open.spotify.com/track/7eKbVUEhgmXonde5JBv1h7",
    lyrics: ``
  },
  {
    id: "odins-power",
    title: "Odin's Power",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/odins-power-preview.mp3",
    cover: "assets/covers/odins-power.jpg",
    video: "https://www.youtube.com/watch?v=FmO-NjF8Ab0",
    spotify: "https://open.spotify.com/track/4FwtOcxgTDt78dQlGBDxzl",
    lyrics: ``
  },
  {
    id: "odin-take-the-fallen-soul",
    title: "Odin, Take the Fallen Soul",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/odin-take-the-fallen-soul-preview.mp3",
    cover: "assets/covers/odin-take-the-fallen-soul.jpg",
    video: "https://www.youtube.com/watch?v=oD0Ohn4G_Fs",
    spotify: "https://open.spotify.com/track/7MpP4s4xQTEGHRAbOF2yWs",
    lyrics: ``
  },
  {
    id: "ride-the-wind",
    title: "Ride the Wind",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/ride-the-wind-preview.mp3",
    cover: "assets/covers/ride-the-wind.jpg",
    video: "",
    spotify: "https://open.spotify.com/track/6vO6561Wp7ij31fZmldZM8",
    lyrics: ``
  },
  {
    id: "run",
    title: "Run",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/run-preview.mp3",
    cover: "assets/covers/run.jpg",
    video: "https://www.youtube.com/watch?v=dVlV1K6Mkls",
    spotify: "https://open.spotify.com/track/1Zck8lvdpAgEPAhqSYhhyv",
    lyrics: ``
  },
  {
    id: "shield-wall-spirit",
    title: "Shield Wall Spirit",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/shield-wall-spirit-preview.mp3",
    cover: "assets/covers/shield-wall-spirit.jpg",
    video: "https://www.youtube.com/watch?v=F6UpTjfRGUU",
    spotify: "https://open.spotify.com/track/3mba5QUWyIST6JXVOtXJXT",
    lyrics: ``
  },
  {
    id: "wolf-pack-raid",
    title: "Wolf-Pack Raid",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/wolf-pack-raid-preview.mp3",
    cover: "assets/covers/wolf-pack-raid.jpg",
    video: "",
    spotify: "https://open.spotify.com/track/5NJ3WTysUM73NpYt4TKn74",
    lyrics: ``
  },
  {
    id: "brother-hold-me",
    title: "Brother, Hold Me",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/brother-hold-me-preview.mp3",
    cover: "assets/covers/brother-hold-me.jpg",
    video: "https://www.youtube.com/watch?v=Y8CSS7MGWvA",
    spotify: "https://open.spotify.com/track/7puUdVHNvZIftNzxgJRZdi",
    lyrics: ``
  },
  {
    id: "dont-hold-me-father",
    title: "Don't Hold Me, Father",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/dont-hold-me-father-preview.mp3",
    cover: "assets/covers/dont-hold-me-father.jpg",
    video: "https://www.youtube.com/watch?v=WI3HKQwHWVI",
    spotify: "https://open.spotify.com/track/6zstO0OVVoKqmzlWgeVUFw",
    lyrics: ``
  }
];
