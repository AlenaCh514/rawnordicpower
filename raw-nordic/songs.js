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
    id: "the-last-gift-of-the-king",
    title: "The Last Gift of the King",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-last-gift-of-the-king-preview.mp3",
    cover: "assets/covers/the-last-gift-of-the-king.jpg",
    video: "https://www.youtube.com/watch?v=EaVNuhbQ7js",
    spotify: "",
    lyrics: `Verse 1:
The king stood watching from the high green hill,
The valley below him was roaring and shrill,
His banners were sinking like ships in the foam,
And he knew in his heart they weren't going home.

Verse 2:
Behind him the fortress, the land of his birth,
The children, the women, the whole of his earth,
And among them his daughter, young Ragna, his light.
He knew if he fell, they would die in the night.

Chorus:
Quick, my people, quick! Run, my people, run!
The night's coming down, and the war has begun!
Time is the last gift that I can give,
I'll spend it all so you may live!
Run, my people, run!
Run, my people, run!
Run

Verse 3:
"This is the last fight, and no one returns.
Who goes with me?" And the silence just burns.
No one cheered, and no one made a sound,
They all stepped forward, and stood their ground.

Verse 4:
Ragna begged him to let her stay by his side,
But he ordered her: lead them, be their guide.
The boats are waiting, and the night is long,
"Don't look back, my daughter, and be strong."

Bridge:
He touched her face, and lied with a smile:
"Go to the river. I'll come in a while."

Chorus:
Quick, my people, quick! Run, my people, run!
The night's coming down, and the war has begun!
Time is the last gift that I can give,
I'll spend it all so you may live!
Run, my people, run!
Run, my people, run!
Run

Verse 5:
They fell one by one, and the king fell last,
With his face to the war and his back to the past,
And the boats slid out in the evening shade,
And every life on board was the bargain he made.

Final Chorus:
Quick, my people, quick! Run, my people, run!
The night's coming down, and the war has begun!
Time is the last gift that I can give,
I'll spend it all so you may live!
Run, my people, run!
Run, my people, run!

Outro:
One last breath, one name
And silence fell again.`
  },
  {
    id: "burn-bright-our-king",
    title: "Burn Bright, Our King",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/burn-bright-our-king-preview.mp3",
    cover: "assets/covers/burn-bright-our-king.jpg",
    video: "https://www.youtube.com/watch?v=KYFxytB4CRc",
    spotify: "",
    lyrics: `[Verse 1]
Lay him down on his own long ship
Sword on his chest and the salt on his lip,
Mead for the road, and a bone-handled knife,
And the honor he carried all his life

The women have wept till no tears remain,
The children stand silent, too young to know pain
The sea holds its breath and the wind lies down,
And the ship goes out with its burning crown

[Chorus]
Burn bright, burn bright, ship of the dead,
Carry our king where the brave souls tread
Burn bright, burn bright, let the heavens know,
A king has fallen, but his name will grow

Burn bright, burn bright!

[Verse 2]
No stone shall mark the place where he lies,
His burning ship sails under northern skies
The flames may take his body from sight,
But his name will burn forever bright

[Chorus]
Burn bright, burn bright, ship of the dead,
Carry our king where the brave souls tread
Burn bright, burn bright, let the heavens know,
A king has fallen, but his name will grow

[Final Chorus]
Burn bright, burn bright!

[Outro]
Burn bright, burn bright
Our king, ascend tonight!
Rise high, rise high
To Valhalla in the sky!`
  },
  {
    id: "the-altar-of-fear",
    title: "The Altar of Fear",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-altar-of-fear-preview.mp3",
    cover: "assets/covers/the-altar-of-fear.jpg",
    video: "",
    spotify: "",
    lyrics: `Verse 1:
Through tangled woods, through endless night,
Where ancient trees conceal the light.
The roots reach out, they clutch our feet,
The forest closes; we'll not retreat!

But Odin's ravens know the way,
We trust the gods; we will not stray.
Through twisted roots, through shadowed ground,
We march ahead, our fate unbound!

Pre-Chorus:
At last, the trees give way to stone,
A cursed altar stands alone.
A ghostly witch begins to rise,
And bones awaken before our eyes!

Chorus:
You feed your fears — they grow and rise!
You give them life — they rule your mind!
Break their hold! Cast them away!
The road is open — seize the day!
Break the spell! Let darkness fall!
We live! We rise! We break it all!

We break it all!

Verse 2:
The dead arise from graves below,
We strike them down — they rise once more!
The witch just laughs above the ground,
No mortal blade can bring her down!

I see the sparks beneath the stone,
The ancient altar stands alone.
The runes ignite, their words aflame,
And suddenly I read the name...

Bridge:
While you believe — we rise and grow!
While you fear — you cannot go!

Battle Break:
Break the stone!

Final Chorus:
You feed your fears — they grow and rise!
You give them life — they rule your mind!
Break their hold! Cast them away!
The road is open — seize the day!
Break the spell! Let darkness fall!
We live! We rise! We break it all!

Final Chant:
We crushed our fears.
The road is clear.`
  },
  {
    id: "two-memories",
    title: "Two Memories",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/two-memories-preview.mp3",
    cover: "assets/covers/two-memories.jpg",
    video: "",
    spotify: "",
    lyrics: `Intro:
Two lives...
One flame...
Two worlds...
One name...

Verse 1:
I walk beneath the city lights,
Among the strangers, cold and blind.
But something ancient wakes at night,
A thousand years inside my mind.
I hear the waves, I feel the storm,
The iron weight, the battle cries.
Another life, another form,
A warrior who never died.

Pre-Chorus:
The years are gone!
The fires remain!
I remember the woman
Calling my name!

Chorus:
Two memories! Two lives!
Two worlds are burning deep inside!
Two memories! One name!
I carry both through fire and flame!
The years may pass, the worlds may fall,
But I will find you! I hear your call!

I hear your call!

Verse 2:
I remember your eyes, your name,
The way you stood against the tide.
We shared the fire, we shared the flame,
And stood together side by side.
I don't know where you are tonight,
Or where your new life has begun.
But I will search through every land,
Until our two lives become one.

Pre-Chorus:
The years are gone!
The fires remain!
I hear the North
Calling my name!

Chorus:
Two memories! Two lives!
Two worlds are burning deep inside!
Two memories! One name!
I carry both through fire and flame!
The years may pass, the worlds may fall,
But I will find you! I hear your call!

I hear your call!

Final Chorus:
Two memories! Two lives!
Two worlds are burning deep inside!
Two memories! One name!
I carry both through fire and flame!
The years may pass, the worlds may fall,
But I will find you! I hear your call!`
  },
  {
    id: "i-am-ragna",
    title: "I Am Ragna",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/i-am-ragna-preview.mp3",
    cover: "assets/covers/i-am-ragna.jpg",
    video: "https://www.youtube.com/watch?v=W3xrZftW6M4",
    spotify: "https://open.spotify.com/track/4iupBZIZfwJZk0ody5YRpj",
    lyrics: `Verse 1:
Salt on my lips, blood on my oars.
Stole father's ship, kicked down the door.
No husband's chains, no father's lies.
I left their fire for darker skies.

Pre-Chorus:
No titles here, no brides, no slaves.
Just me and the raging waves!

Chorus:
No map, no compass, sea and sky.
Behind me darkness, behind me lies.
Sea is calling, wind is wild.
I am coming, I am alive!
I will never be your bride.
I am the storm, I am the tide!

I am Ragna!!!
Ragna! Ragna!
I am Ragna!!!
Ragna! Ragna!

Verse 2:
Three nights alone, the sky turned black.
Thor's hammer fell, no turning back.
Waves like wolves were tearing at the hull.
I laughed and screamed into the squall.

Breakdown:
You want me kneeling! You want me tame!
Now hear me! Ragna's my name!

Final Chorus:
No map, no compass, sea and sky.
Behind me darkness, behind me lies.
Sea is calling, wind is wild.
I am coming, I am alive!
I will never be your bride.
I am the storm, I am the tide!

I am Ragna!!!
Ragna! Ragna!

Outro:
I am Ragna!!!`
  },
  {
    id: "stolen-drakkar",
    title: "Stolen Drakkar",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/stolen-drakkar-preview.mp3",
    cover: "assets/covers/stolen-drakkar.jpg",
    video: "https://www.youtube.com/watch?v=SerIWKykvUQ",
    spotify: "https://open.spotify.com/track/4aVpmb5RUDSdNIGYFEYBuc",
    lyrics: `Verse 1:
I stole the drakkar from the bay.
No man to guide, no man to pray.
The fjord was black as raven's wing.
The north wind taught my sail to sing.

Pre-Chorus:
Hold the sail — break the chain!

Chorus:
I took the sea to set me free.
No crown nor god can master me.
The waves will never conquer me.
I am the tide, I am the sea.

Battle Shout:
Hey! Hey! Blood on steel!
Hey! Hey! Never kneel!

Verse 2:
My sail was once a wedding dress,
Now torn by wind and salt spray.
No more to serve, no more to bless,
I traded white for iron gray.

Pre-Chorus:
Fire ahead!
Let it spread!
Dead behind!
Left blind!

Chorus:
I took the sea to set me free.
No crown nor god can master me.
The waves will never conquer me.
I am the tide, I am the sea.

Verse 3:
I split the sea, I broke the chain.
No longer a daughter, wife, or slave.
The gods now whisper out my name.
Not she who waited — she who is brave.

Bridge:
Ek klauf sjóinn! Ek er laus!
I split the sea, I am free.
Hey! Hey! Hey! Hey!

Final Chorus:
I claimed the wind, I claimed the wave.
No hearth will hold me, nor the grave.
The North now sings the name I gave.
I burned the past and sailed away.

Outro:
Heia! Heia! Heia!
Sailed away.`
  },
  {
    id: "the-island-of-the-dammed",
    title: "The Island of the Damned",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-island-of-the-dammed-preview.mp3",
    cover: "assets/covers/the-island-of-the-dammed.jpg",
    video: "",
    spotify: "",
    lyrics: `Intro:
The sea has thrown me on these stones.
No ship, no light, no way back home.
I lift my head, I hear a sound.
A thousand footsteps all around.

The dead! The dead!

Verse 1:
I see them standing in the mist,
With broken shields and swords in fists.
Their eyes are cold, their faces grey,
They stand in silence, night and day.
No breath, no sleep, no rest, no grave,
No peace for those the witch enslaved.
I hear the chains beneath the ground,
And feel a dark force all around.

Pre-Chorus:
Come closer, child, don't be afraid.
You have survived, you should have stayed.
The sea was kind, it tried to claim.
But now you're mine, just like the slain.

Not this time!

Chorus:
Break the chains! — Let them rise!
Wake the warriors! — Stand and fight!
No more slaves! — No more pain!
Let them rise — and fight again!
Break the chains! — Hear their call!
Let the witch — and her spell — fall!
From the dark — into the light!
Valhalla calls tonight!

Verse 2:
She walks among them, pale and crowned,
The only heartbeat on this ground.
The dead bow down at her command,
Their souls imprisoned by her hand.
She stole their fate, she stole their flame,
She bound their souls and took their names.
They died in battle, brave and free,
But now they serve eternally.

Pre-Chorus:
You want to run, you want to live.
But none escape, and none forgive.
Your flesh will fade, your bones will stay.
And you will serve me, night and day.

Not this time!

Chorus:
Break the chains! — Let them rise!
Wake the warriors! — Stand and fight!
No more slaves! — No more pain!
Let them rise — and fight again!
Break the chains! — Hear their call!
Let the witch — and her spell — fall!
From the dark — into the light!
Valhalla calls tonight!

Verse 3:
I see their hands, I see their scars,
I hear their cries beneath the stars.
They fought for home, for blood, for kin,
Now chained in death, they cannot win.
I raise my voice against the night,
I call the dead to claim their rights!
You took their death, you stole their name,
But you can't steal what makes them brave!

Bridge:
Take your swords! Raise your shields!
The final battle — no one yields!

You cannot break my spell!

Watch me!

Break! — The! — Chains!
Break! — The! — Chains!

One lifts his sword! One breaks his chain!
One cries out loud! We live again!
The dead are waking! The skies ignite!
The lost are rising! Valhalla calls tonight!

Final Chorus:
Break the chains! — Let them rise!
Wake the warriors! — Stand and fight!
No more slaves! — No more pain!
They will never serve again!
Break the spell! — Let it fall!
Raise your swords! — Hear the call!
From the dark — into the light!
Valhalla calls tonight!`
  },
  {
    id: "the-valkyries-call",
    title: "The Valkyries Call!",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/the-valkyries-call-preview.mp3",
    cover: "assets/covers/the-valkyries-call.jpg",
    video: "https://www.youtube.com/watch?v=MhtQZtACJLg",
    spotify: "",
    lyrics: `Intro:
Raise your shields!
Raise your blades!
Hear the call!
No one fades!

Verse 1:
From the mountains, from the skies,
Hear the ravens, hear their cries!
Through the thunder, through the flame,
Warriors rise to claim their name!

Do you hear them?
Do you hear?

They are calling!
They are near!

Pre-Chorus:
The dead arise, the dead return!
The ravens cry, the heavens burn!

Chorus:
The Valkyries call!
Rise, warrior, rise!
A new battle waits!
Behold the skies!

The Valkyries call!
Rise from the ground!
A new fight awaits!
Hear this sound!
The Valkyries call!

Verse 2:
Across the sky, their shadows fly,
With wings of fire, they ride the night.
They choose the fallen, call their name,
And lead them through the gates of flame.

Hear them calling!
Hear them cry!

Raise your voices!
Touch the sky!

Pre-Chorus:
The dead arise, the dead return!
The ravens cry, the heavens burn!

Chorus:
The Valkyries call!
Rise, warrior, rise!
A new battle waits!
Behold the skies!

The Valkyries call!
Rise from the ground!
A new fight awaits!
Hear this sound!
The Valkyries call!

Verse 3:
They fall at dusk, they rise at dawn,
Their swords are ready, their fear is gone.
They fight again, they never tire,
Till Odin calls them back to fire!

Fall and rise!
Fight again!

Death is not the end!
We rise again!

Pre-Chorus:
The dead arise, the dead return!
The ravens cry, the heavens burn!

Final Chorus:
The Valkyries call!
Rise, warrior, rise!
A new battle waits!
Behold the skies!

The Valkyries call!
Rise from the ground!
A new fight awaits!
Hear this sound!
The Valkyries call!

Outro:
Fall and rise!
Fight again!

The Valkyries call!`
  },
  {
    id: "never-give-up",
    title: "Never Give Up",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/never-give-up-preview.mp3",
    cover: "assets/covers/never-give-up.jpg",
    video: "https://www.youtube.com/watch?v=PKjgEfUN7OY",
    spotify: "https://open.spotify.com/track/3vY6BzAFabjA2LtkagLgpK",
    lyrics: `Intro:
The ship is gone, the shore is far,
The sea has torn my world apart.
But!!!
Move and fight!

Verse 1:
The storm has ripped my sails to shreds,
The waves have swallowed all my friends.
My blood runs cold, my strength is gone,
But I'm still fighting to hold on.
My arms are weak, my hope is slim,
Against the storm so dark and grim.
The shore is just a shadow there,
I gasp for breath in cold despair.

Pre-Chorus:
Close your eyes, the pain will fade.
I'll hold you gently, don't be afraid.
Let me touch your weary soul.
I'll give you peace, I'll make you whole.

But!!!

Chorus:
Move and fight! — Never bend!
Move and fight! — Till the end!
Through the pain! Through the pain!
Rise again! I'll rise again!
Move and fight!

Verse 2:
The water churns, my fingers bleed,
The sea keeps pulling me beneath.
A wave rolls over, steals my breath,
I feel the grip of freezing death.

Pre-Chorus:
I'll stroke your hair, I'll close your eyes.
And no more sorrow, no more cries.

But!!!

Chorus:
Move and fight! — Never bend!
Move and fight! — Till the end!
Through the pain! Through the pain!
Rise again! I'll rise again!
Move and fight!

Verse 3:
You want my breath — but I will fight!
You want my soul — but not tonight!
You want me still — you want me blind!
But I still have a shore to find!

Bridge:
You cannot see, you cannot stand.
The waves move over, no dry land.
I'll take you away.
No pain, no pain.

But!!!

Final Chorus:
Move and fight! — Never bend!
Move and fight! — Till the end!
Through the pain! Through the pain!
Rise again! I'll rise again!
Move and fight!`
  },
  {
    id: "wake-your-dragon",
    title: "Wake Your Dragon",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/wake-your-dragon-preview.mp3",
    cover: "assets/covers/wake-your-dragon.jpg",
    video: "https://www.youtube.com/watch?v=lxsPuSbHGjs",
    spotify: "https://open.spotify.com/track/1QizpOtREp0QjLus7W6358",
    lyrics: `Intro:
Wake your dragon!

Verse 1:
Deep in your soul, beneath the stone,
A sleeping fire waits alone,
Sometimes it roars, sometimes it sleeps,
A restless beast your spirit keeps.
It fights your chains, it breaks your pride,
Some days you run, some days you ride.
It can be wild, it can be kind,
It's always with you, deep down inside.

Pre-Chorus:
You cannot hide him, cannot run,
He's your shadow, he's your sun.
Don't hold the fire, don't hide the flame,
Unleash your dragon!
Call his name!

Chorus:
Wake your dragon!
Let him fly!
Spread his wings across the sky!
Wake your dragon!
Set him free!
Let him show what you can be!
Let him roar! Let him rise!
Let him set your spirit high!

Post-Chorus:
Wake your dragon!

Verse 2:
Some days he burns, some days lies still,
Sometimes he won't bend to your will.
He holds the fire, he guards the flame,
And no two dragons burn the same.
He's seen your storms, he's felt your pain,
His wings will shield you from the rain,
And when the world has closed its door,
He gives you strength to rise once more.

Pre-Chorus:
You cannot chain him, cannot hide,
He's been with you your whole damn life!
The time has come, the time is right,
Unleash your dragon, let him rise!

Chorus:
Wake your dragon!
Let him fly!
Spread his wings across the sky!
Wake your dragon!
Set him free!
Let him show what you can be!
Let him roar! Let him rise!
Let him set your spirit high!

Post-Chorus:
Wake your dragon!

Bridge:
He's not your enemy; he's your flame,
Don't hide his fire, don't feel ashamed.
Take control and ride the storm,
Together you'll be reborn!

Final Chorus:
Wake your dragon!
Let him fly!
Spread his wings across the sky!
Wake your dragon!
Set him free!
Let him show what you can be!
Let him roar! Let him rise!
Let him set your spirit high!

Outro:
Wake your dragon!`
  },
  {
    id: "we-are-wolves",
    title: "We Are Wolves",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/we-are-wolves-preview.mp3",
    cover: "assets/covers/we-are-wolves.jpg",
    video: "https://www.youtube.com/watch?v=djUAvRsJBxg",
    spotify: "https://open.spotify.com/track/3GuWOvAWjtDq5gzb7ZXjU6",
    lyrics: `Verse 1:
Born of the storm, raised by the flame,
The gods of the North remember our name.
Ice in our eyes, stone instead of bones,
We fear no king; we bow to none.

Verse 2:
We are the thunder, we are the flame,
No mortal hand can bind us in chains.
Not made of flesh, not born to kneel,
Our veins run hot with molten steel!

Verse 3:
Odin above us, guiding our way!
Thor brings the thunder, lighting the day!
Hear the wild call, hear the wolves cry!
The sons of the North will never die!

Chorus:
We are wolves! We are the storm!
Forged in fire, we are born!
Howl! Howl! Mountains hear!
Howl! Howl! The wolves are here!

Verse 4:
The banners rise, the ravens fly,
We claim the earth, we shake the sky.
No blade can break what gods have made,
No darkness dims the fire we bear.

Verse 5:
We hunt like wolves beneath the moon,
Our war drums shake the earth in tune.
No chains, no fear, no master above,
Our strength is forged in blood and love!

Verse 6:
Tremble, cowards, under iron tread,
Hear the whispers of the waking dead.
Hear the wild call, hear the wolves cry!
The sons of the North will never die!

Chorus:
We are wolves! We are the storm!
Forged in fire, we are born!
Howl! Howl! Mountains hear!
Howl! Howl! The wolves are here!

Bridge:
One pack! One fate! One oath! One flame!
Born in the North! Raised by the storm!

Final Chorus:
We are wolves! We are the storm!
Forged in fire, we are born!
Howl! Howl! Mountains hear!
Howl! Howl! The wolves are here!`
  },
  {
    id: "strike-the-ground",
    title: "Strike the Ground",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/strike-the-ground-preview.mp3",
    cover: "assets/covers/strike-the-ground.jpg",
    video: "",
    spotify: "https://open.spotify.com/track/60sgERnJSp0p0TnE8vwhJH",
    lyrics: `Verse 1:
Out of the fog we come,
Salt on the tongue, blood on the drum.
Black water licking the oar,
We know this road, we've sailed before.
Lantern low and eyes like steel,
Every man here knows the deal.
No king above, no fear below,
Only the tide and the row, row, row.

Pre-Chorus:
Hear the hull complain,
Feel the cold sea rain.
The dark breaks at the bow,
We're ashore right now.

Chorus:
Hoist it high! Hoist it high!
We take the shore by morning light!
Sing it loud! Land to land,
We touch the clouds!
Hoist it high! Hoist it high!
Fog falls back when the wolves arrive!
Strike the ground!
One by one, we turn it round!

Verse 2:
First the cliff and the fir-tree smoke,
Then the river and the oath we spoke.
Stone by stone, we take our place,
Hard like iron, face to face.
From marsh to field to market lane,
Every name bends under rain.
We don't beg, we don't crawl,
We carve our mark across them all.

Bridge:
No more drifting, no more doubt,
Deep sea brought us, hear it shout.
If the sea wants songs, it can keep ours,
We'll plant our boots on farther shores!
Farther shores, farther shores.

Final Chorus:
Hoist it high! Hoist it high!
We take the shore by morning light!
Sing it loud! Land to land,
We touch the clouds!
Hoist it high! Hoist it high!
Fog falls back when the wolves arrive!
Strike the ground!
One by one, we turn it round!`
  },
  {
    id: "two-hunters",
    title: "Two Hunters",
    mp3: "https://raw.githubusercontent.com/AlenaCh514/raw-nordic-power-songs/main/two-hunters-preview.mp3",
    cover: "assets/covers/two-hunters.jpg",
    video: "https://www.youtube.com/watch?v=PMz7RoOb8C0",
    spotify: "https://open.spotify.com/track/53s2RUHOSsDQhnGTYtiMkX",
    lyrics: `Verse 1:
Three days, no water, tongue like stone.
Salt ate my lips, cracked to the bone.
No water left, no bread, no hope,
Bow on my back, I'm freezing cold.

I saw black cliffs through the spray.
Gulls screaming: grave, grave, grave.
Father's ship thrown on jagged rocks,
Keel on shore, the oar is broke.

Pre-Chorus:
No welcome fire, no helping hand.
And something breathing in this land.

Breakdown:
I string my bow! With bleeding hands!
Let any beast come — I will stand!
This is my shore! My thirst! My kill!
If this is death, I take it still!

Chorus:
I thought this isle was mine alone!
Cold stone! Cold blood! Cold bone!
Then eyes met eyes! And soul met soul!
Two hunters, now one whole!

Post-Chorus:
Same fang! Same hunger! Same cold will!
Two shadows on one frozen hill!
You and I, breath to breath,
Till the end, till our death!

Verse 2:
Foot in the heather, arrow nocked.
Something moved behind the rock.
Not deer, not fox, low growl, white fang.
Wolf's eyes met mine, and silence.

He leapt! I fell! Teeth grazed my throat!
My knife found fur, his claw, my coat!
We rolled and tore till neither stood.
Two beasts collapsed in sand and blood.

He breathed, I breathed, eye to eye.
No prey, no hunter, just you and I.
The same cold hunger, the same lone will.
Two outcasts on that frozen hill.

Chorus:
I thought this isle was mine alone!
Cold stone! Cold blood! Cold bone!
Then eyes met eyes! And soul met soul!
Two hunters, now one whole!

Post-Chorus:
Same fang! Same hunger! Same cold will!
Two shadows on one frozen hill!
You and I, breath to breath,
Till the end, till our death!

Outro:
Not alone, you have a home!
I am Ragna!`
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
    video: "https://www.youtube.com/watch?v=8tGHqXJ2RhE",
    spotify: "https://open.spotify.com/track/6zstO0OVVoKqmzlWgeVUFw",
    lyrics: `Verse 1:
Why, father, does your hand remain
Upon my young and restless shoulder?
The sea calls me to sail away,
And every wave grows dark and colder.

I know, my father, you understand,
I cannot stay here any longer.
The longships wait, the warriors stand,
And the call of the North grows stronger.

You've grown so old, it breaks my heart,
As if one night had stolen years.
Though now the time has come to part,
I see the pain behind your tears.

Chorus:
Don't be sad, my old man, don't cry!
I wish I didn't have to say goodbye!
Don't hold me back, oh, don't hold me back,
Don't let your fear turn my soul black!
Don't torment me, oh, don't tear me apart!
I will return; I swear upon my heart!

Verse 2:
You taught me never to bend or break,
Even when the pain runs deep.
Never surrender, never forsake
The vows a warrior swore to keep.
You know you cannot hold me tight,
You once stood where I stand today.
You'll tell me, "If it's your duty, fight,
But find your way back home someday."

Chorus:
Don't be sad, my old man, don't cry!
I wish I didn't have to say goodbye!
Don't hold me back, oh, don't hold me back,
Don't let your fear turn my soul black!
Don't torment me, oh, don't tear me apart!
I will return, I swear upon my heart!

Verse 3:
You hide your tears beneath your pride,
But I can see them in your eyes.
May Odin guard me on this tide,
And guide me home beneath the skies.
If fate should claim me in the fight,
And ravens bear me far away,
I'll wait for you in Valhalla's light,
Where fallen heroes feast till break of day.

Final Chorus:
Don't be sad, my old man, don't cry!
I wish I didn't have to say goodbye!
Don't hold me back, oh, don't hold me back,
Don't let your fear turn my soul black!
Don't torment me, oh, don't tear me apart!
I will return, I swear upon my heart!

Outro:
Father, don't you cry.
We'll meet beneath the northern sky!`
  }
];
