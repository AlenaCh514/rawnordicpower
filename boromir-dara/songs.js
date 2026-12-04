/* ============================================================
   BOROMIR & DARA — СПИСОК ПЕСЕН
   ------------------------------------------------------------
   ГДЕ ЛЕЖАТ ПЕСНИ:
   MP3 песен — в ОТДЕЛЬНОМ репозитории boromir-dara-songs
   (https://github.com/AlenaCh514/boromir-dara-songs),
   а не в этом репозитории. В этом репозитории — только сайт
   (страницы, обложки, баннеры).

   КАК ДОБАВИТЬ НОВУЮ ПЕСНЮ САМОЙ (без Muse):
   1. Загрузи MP3 песни в репозиторий boromir-dara-songs
      (GitHub → boromir-dara-songs → Add file → Upload files).
   2. Скопируй блок одной песни ниже (от { до },) и вставь его
      после последнего блока, перед закрывающей скобкой ];
   3. Поменяй в скопированном блоке:
      - id: короткое имя песни латиницей, без пробелов
      - title: название песни, как оно показывается на сайте
      - mp3: ПОЛНАЯ ссылка на MP3 в репозитории boromir-dara-songs:
        https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/
        + закодированное имя файла (пробелы и русские буквы —
        в виде %XX, как в примерах ниже; имя файла бери точное,
        как оно лежит в репозитории)
      - video: ссылка на клип на YouTube (или "" если пока нет)
      - cover: обложка песни, например "assets/covers/semargl.jpg"
        (или "" если обложки нет)
      - spotify: ссылка на песню в Spotify
        (или "" если песни нет в Spotify)
      - lyrics: текст песни между обратными кавычками `
        (пусто — показывается «Текст скоро появится»)
   4. Сохрани файл — песня сама появится на сайте.
   Кнопка «Помочь артисту» пока без ссылки — она появится,
   когда будет ссылка для донатов.
   ============================================================ */

/* Ссылки на магазины — внизу сайта, просто словами.
   Пустая строка "" — ссылка не показывается. */
const LINKS = {
  spotify: "https://open.spotify.com/artist/4hhMuCL2MZktPqvQswqIvU",
  apple: "",
  amazon: "https://music.amazon.com/artists/B0H445M2S3",
  youtube: "https://www.youtube.com/@BoromirAndDara"
};

const SONGS = [
  {
    id: "legenda-o-semargle",
    title: "Легенда о Семаргле",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/1%D0%BB%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0%20%D0%BE%20%D1%81%D0%B5%D0%BC%D0%B0%D1%80%D0%B3%D0%BB%D0%B5.mp3",
    video: "https://www.youtube.com/watch?v=YKDvzWwtVu0",
    cover: "assets/covers/semargl.jpg",
    spotify: "https://open.spotify.com/track/7jHUJqGKCRbwCxaHytsNGL",
    lyrics: ``
  },
  {
    id: "kto-vam-pravo-dal",
    title: "А кто вам право дал меня судить",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%90%20%D0%BA%D1%82%D0%BE%20%D0%B2%D0%B0%D0%BC%20%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%20%D0%B4%D0%B0%D0%BB%20%D0%BC%D0%B5%D0%BD%D1%8F%20%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C....mp3",
    video: "https://www.youtube.com/watch?v=LXjMphyg77s",
    cover: "assets/covers/a-kto-vam-pravo-dal-menya-sudit.jpg",
    lyrics: ``
  },
  {
    id: "na-poroge-stoyal-otets",
    title: "А на пороге стоял отец",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%90%20%D0%BD%D0%B0%20%D0%BF%D0%BE%D1%80%D0%BE%D0%B3%D0%B5%20%D1%81%D1%82%D0%BE%D1%8F%D0%BB%20%D0%BE%D1%82%D0%B5%D1%86.mp3",
    video: "https://www.youtube.com/watch?v=ejmodNw4jmQ",
    cover: "assets/covers/a-na-poroge-stoyal-otets.jpg",
    lyrics: ``
  },
  {
    id: "arinushka-arinka",
    title: "Аринушка-Аринка",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%90%D1%80%D0%B8%D0%BD%D1%83%D1%88%D0%BA%D0%B0%20-%20%D0%90%D1%80%D0%B8%D0%BD%D0%BA%D0%B0.mp3",
    video: "https://www.youtube.com/watch?v=FKN4dn-fZLI",
    cover: "assets/covers/arinushka-arinka.jpg",
    lyrics: ``
  },
  {
    id: "v-boy",
    title: "В бой",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%92%20%D0%B1%D0%BE%D0%B9.mp3",
    video: "",
    cover: "assets/covers/v-boy.jpg",
    lyrics: ``
  },
  {
    id: "vstrechay-menya-rodnaya-storona",
    title: "Встречай меня, родная сторона!",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%92%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B0%D0%B9%20%D0%BC%D0%B5%D0%BD%D1%8F%20%D1%80%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F%20%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%BD%D0%B0%21.mp3",
    video: "https://www.youtube.com/watch?v=RFiu1Bf-iXk",
    cover: "assets/covers/vstrechay-menya-rodnaya-storona.jpg",
    spotify: "https://open.spotify.com/track/59VGYaFrtIi32i2nVlc86U",
    lyrics: ``
  },
  {
    id: "vurdalak",
    title: "Вурдалак",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%92%D1%83%D1%80%D0%B0%D0%B4%D0%B0%D0%BB%D0%B0%D0%BA.mp3",
    video: "https://www.youtube.com/watch?v=89dn7F2rO18",
    cover: "assets/covers/vurdalak.jpg",
    lyrics: ``
  },
  {
    id: "moy-syn-nikogda-ne-budet-mnoy",
    title: "Мой сын никогда не будет мной",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%9C%D0%BE%D0%B9%20%D1%81%D1%8B%D0%BD%20%D0%BD%D0%B8%D0%BA%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%BD%D0%B5%20%D0%B1%D1%83%D0%B4%D0%B5%D1%82%20%D0%BC%D0%BD%D0%BE%D0%B9..mp3",
    video: "https://www.youtube.com/watch?v=INFbECAeiHk",
    cover: "assets/covers/moy-syn-nikogda-ne-budet-mnoy.jpg",
    lyrics: ``
  },
  {
    id: "ne-derzhi-menya-batya",
    title: "Не держи меня, Батя",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%9D%D0%B5%20%D0%B4%D0%B5%D1%80%D0%B6%D0%B8%20%D0%BC%D0%B5%D0%BD%D1%8F%20%D0%91%D0%B0%D1%82%D1%8F.mp3",
    video: "https://www.youtube.com/watch?v=RSlcS-wifTI",
    cover: "assets/covers/ne-derzhi-menya-batya.jpg",
    spotify: "https://open.spotify.com/track/4ar62auQZgDHbC1XAu75Rj",
    lyrics: ``
  },
  {
    id: "po-kalinovu-mostu",
    title: "По Калинову мосту",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%9F%D0%BE%20%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%BE%D0%B2%D1%83%20%D0%9C%D0%BE%D1%81%D1%82%D1%83%20%28Slavic%20Dark%20Folk%29.mp3",
    video: "https://www.youtube.com/watch?v=Fntmvv06GGg",
    cover: "assets/covers/po-kalinovu-mostu.jpg",
    spotify: "https://open.spotify.com/track/0rcbaK02SBfFv3LC6uOajk",
    lyrics: ``
  },
  {
    id: "rusalka",
    title: "Русалка",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%A0%D1%83%D1%81%D0%B0%D0%BB%D0%BA%D0%B0.mp3",
    video: "https://www.youtube.com/watch?v=E3KQbnFm254",
    cover: "assets/covers/rusalka.jpg",
    lyrics: ``
  },
  {
    id: "severnyy-veter",
    title: "Северный ветер",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B9%20%D0%B2%D0%B5%D1%82%D0%B5%D1%80.mp3",
    video: "https://www.youtube.com/watch?v=UYiWqKysnlY",
    cover: "assets/covers/severnyy-veter.jpg",
    spotify: "https://open.spotify.com/track/2gARSbKjOIYVdDAPbA9sZ0",
    lyrics: ``
  },
  {
    id: "smerti-net",
    title: "Смерти нет",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%A1%D0%BC%D0%B5%D1%80%D1%82%D0%B8%20%D0%BD%D0%B5%D1%82.mp3",
    video: "https://www.youtube.com/watch?v=Tq3knJMrO20",
    cover: "assets/covers/smerti-net.jpg",
    spotify: "https://open.spotify.com/track/2Ct9E9zCJOQytzlSt3Syj5",
    lyrics: ``
  },
  {
    id: "ya-tebya-dozhdus",
    title: "Я тебя дождусь",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%AF%20%D1%82%D0%B5%D0%B1%D1%8F%20%D0%B4%D0%BE%D0%B6%D0%B4%D1%83%D1%81%D1%8C.mp3",
    video: "https://www.youtube.com/watch?v=J2KNX41zW-4",
    cover: "assets/covers/ya-tebya-dozhdus.jpg",
    spotify: "https://open.spotify.com/track/63Nnm2RR8b2Biam9hlo0jd",
    lyrics: ``
  },
  {
    id: "vedunya-deva-lesnaya",
    title: "Ведунья, дева лесная",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%B2%D0%B5%D0%B4%D1%83%D0%BD%D1%8C%D1%8F%20%D0%B4%D0%B5%D0%B2%D0%B0%20%D0%BB%D0%B5%D1%81%D0%BD%D0%B0%D1%8F.mp3",
    video: "",
    cover: "assets/covers/vedunya-deva-lesnaya.jpg",
    lyrics: ``
  },
  {
    id: "edu-ya-domoy",
    title: "Еду я домой",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%B5%D0%B4%D1%83%20%D1%8F%20%D0%B4%D0%BE%D0%BC%D0%BE%D0%B9.mp3",
    video: "https://www.youtube.com/watch?v=raxEN8eQJXw",
    cover: "assets/covers/edu-ya-domoy.jpg",
    spotify: "https://open.spotify.com/track/7pwnYihngvY0vXZzbLqbte",
    lyrics: ``
  },
  {
    id: "klyatva-na-pepelishche",
    title: "Клятва на пепелище",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BA%D0%BB%D1%8F%D1%82%D0%B2%D0%B0%20%D0%BD%D0%B0%20%D0%BF%D0%B5%D0%BF%D0%B5%D0%BB%D0%B8%D1%89%D0%B5.mp3",
    video: "https://www.youtube.com/watch?v=qRBv8lCJ5AM",
    cover: "assets/covers/klyatva-na-pepelishche.jpg",
    spotify: "https://open.spotify.com/track/2YVHu5f0U5A0eabmQZRy30",
    lyrics: ``
  },
  {
    id: "mama-matushka-ne-plach",
    title: "Мама-матушка, не плачь",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BC%D0%B0%D0%BC%D0%B0-%D0%BC%D0%B0%D1%82%D1%83%D1%88%D0%BA%D0%B0%20%D0%BD%D0%B5%20%D0%BF%D0%BB%D0%B0%D1%87%D1%8C.mp3",
    video: "https://www.youtube.com/watch?v=iwoS2Y7mH-0",
    cover: "assets/covers/matushka-ne-plach.jpg",
    spotify: "https://open.spotify.com/track/6gcOu6btmtUMWGebpdUktS",
    lyrics: ``
  },
  {
    id: "minuta-do-boya",
    title: "Минута до боя",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BC%D0%B8%D0%BD%D1%83%D1%82%D0%B0%20%D0%B4%D0%BE%20%D0%B1%D0%BE%D1%8F.mp3",
    video: "",
    cover: "assets/covers/minuta-do-boya.jpg",
    spotify: "https://open.spotify.com/track/4j3mrDi1BLrGc6Z12A6gFo",
    lyrics: ``
  },
  {
    id: "moe-bezbashennoe-detstvo",
    title: "Моё безбашенное детство",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BC%D0%BE%D0%B5%20%D0%B1%D0%B5%D0%B7%D0%B1%D0%B0%D1%88%D0%B5%D0%BD%D0%BD%D0%BE%D0%B5%20%D0%B4%D0%B5%D1%82%D1%81%D1%82%D0%B2%D0%BE%281%29.mp3",
    video: "https://www.youtube.com/watch?v=563OSnRaZpI",
    cover: "assets/covers/moyo-bezbashennoe-detstvo.jpg",
    spotify: "https://open.spotify.com/track/5njZJ1BJe5lsMYFqpYkLIi",
    lyrics: ``
  },
  {
    id: "my-volki",
    title: "Мы волки",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BC%D1%8B%20%D0%B2%D0%BE%D0%BB%D0%BA%D0%B8.mp3",
    video: "https://www.youtube.com/watch?v=5T-0uA5PX4Y",
    cover: "assets/covers/my-volki.jpg",
    lyrics: ``
  },
  {
    id: "ottsovskaya-molitva",
    title: "Отцовская молитва",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D0%BE%D1%82%D1%86%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BC%D0%BE%D0%BB%D0%B8%D1%82%D0%B2%D0%B0%202.mp3",
    video: "https://www.youtube.com/watch?v=WZYYLsO7xmA",
    cover: "assets/covers/ottsovskaya-molitva.jpg",
    spotify: "https://open.spotify.com/track/1r4vRCdwhH3PdYaIhLd0uS",
    lyrics: ``
  },
  {
    id: "razbey-koleso-voyny",
    title: "Разбей колесо войны",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D1%80%D0%B0%D0%B7%D0%B1%D0%B5%D0%B9%20%D0%BA%D0%BE%D0%BB%D0%B5%D1%81%D0%BE%20%D0%B2%D0%BE%D0%B9%D0%BD%D1%8B.mp3",
    video: "https://www.youtube.com/watch?v=XTdPpVSvizE",
    cover: "assets/covers/razbey-koleso-voyny.jpg",
    spotify: "https://open.spotify.com/track/1AK2rJqDgHxDlvl59kn97J",
    lyrics: ``
  },
  {
    id: "shalnoy",
    title: "Шальной",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/boromir-dara-songs/main/%D1%88%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9.mp3",
    video: "https://www.youtube.com/watch?v=BHWy8ltoKes",
    cover: "assets/covers/shalnoy.jpg",
    lyrics: ``
  },
];
