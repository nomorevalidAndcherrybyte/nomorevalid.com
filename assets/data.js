/* =================================================================
   nomorevalid: SITE DATA
   Emails, social links and games live here.
   Every game has its texts in 9 languages under "text".
   ================================================================= */
window.SITE = {
  contactEmail: "mert@nomorevalid.com",                          // shown big in "Say hello"
  emails: ["mert@nomorevalid.com", "yekbun@nomorevalid.com"],    // shown in the footer
  // "Notify me" sign-ups. provider "formsubmit" emails each sign-up to `to`.
  // To keep a real list instead, make a Buttondown account, set provider to "buttondown" and buttondown to your username.
  newsletter: { provider: "formsubmit", to: "mert@nomorevalid.com", buttondown: "" },
  discord: "",                                                   // paste your Discord invite link here, the button appears automatically
  socials: [
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/nomorevalid" },
    { label: "X",         icon: "x",         url: "https://x.com/nomorevalid" },
    { label: "LinkedIn",  icon: "linkedin",  url: "https://www.linkedin.com/in/nomorevalid" },
    { label: "WhatsApp",  icon: "whatsapp",  url: "https://wa.me/905307111382" },
    { label: "Facebook",  icon: "facebook",  url: "https://www.facebook.com/mertsenel44" },
    { label: "Steam",     icon: "steam",     url: "https://store.steampowered.com/search/?developer=nomorevalid" }
  ],

  /* release: YYYY-MM-DD ("" = not announced). Future dates show "Coming", past dates "Out now".
     trailer: Steam .m3u8 link or your own .mp4. shots: Steam image ids or files in assets/.
     sys: system requirements per platform, min and rec. */
  games: [
    {
      slug: "nuvereth", title: "Nuvereth", appid: 5829510, release: "", accent: "#E2B46C",
      steam: "https://store.steampowered.com/app/5829510/Nuvereth",
      youtube: "https://www.youtube.com/@Nuvereth",
      trailer: "assets/nuvereth-trailer.mp4", videoZoom: 1.34, widget: false,
      developer: "cherrybyte", publisher: "nomorevalid",
      platforms: ["windows", "mac", "linux"],
      shots: ["assets/nuvereth-1.webp","assets/nuvereth-2.webp","assets/nuvereth-3.webp","assets/nuvereth-4.webp","assets/nuvereth-5.webp","assets/nuvereth-6.webp"],
      wiki: "https://wiki.nomorevalid.com/Nuvereth/",
      sys: {
        windows: {
          min: { os: "Windows 10 version 21H1 or later, 64-bit", cpu: "Intel Core i3-8100 or AMD Ryzen 3 1200", ram: "8 GB", gpu: "Intel UHD Graphics 630 or equivalent", dx: "11", storage: "2 GB" },
          rec: { os: "Windows 11, 64-bit", cpu: "Intel Core i5-8400 or AMD Ryzen 5 2600", ram: "8 GB", gpu: "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 560", dx: "11", storage: "2 GB" }
        },
        mac: {
          min: { os: "macOS 12 Monterey or later", cpu: "Apple M1", ram: "8 GB", gpu: "Metal", storage: "2 GB" },
          rec: { os: "macOS 14 Sonoma or later", cpu: "Apple M2 or newer", ram: "8 GB", gpu: "Metal", storage: "2 GB" }
        },
        linux: {
          min: { os: "Ubuntu 22.04 LTS, 64-bit", cpu: "Intel Core i3-8100 or AMD Ryzen 3 3200G", ram: "8 GB", gpu: "AMD Radeon Vega 8 or Radeon RX 550", storage: "2 GB" }
        }
      },
      text: {
        en: { genre: "Atmospheric platformer", tagline: "Light what the water forgot.",
          about: ["The kingdom of Nuvereth has drowned, and every candle in it has gone dark. You are the last small flame still burning.", "Descend through flooded cathedrals and silent bell towers, face the keepers of the dark, and carry your light to the First Candle before it fades forever."],
          features: ["Descend through flooded cathedrals and silent bell towers", "Face the keepers of the dark", "Carry the last flame to the First Candle", "Play on Windows, macOS, Linux and SteamOS"] },
        tr: { genre: "Atmosferik platform oyunu", tagline: "Suyun unuttuğunu aydınlat.",
          about: ["Nuvereth krallığı sulara gömüldü ve içindeki bütün mumlar söndü. Hâlâ yanan son küçük alev sensin.", "Su basmış katedrallerden ve sessiz çan kulelerinden aşağı in, karanlığın bekçileriyle yüzleş ve ışığını sönmeden İlk Mum'a ulaştır."],
          features: ["Su basmış katedrallerden ve sessiz çan kulelerinden aşağı in", "Karanlığın bekçileriyle yüzleş", "Son alevi İlk Mum'a taşı", "Windows, macOS, Linux ve SteamOS'ta oyna"] },
        de: { genre: "Atmosphärischer Plattformer", tagline: "Erhelle, was das Wasser vergaß.",
          about: ["Das Königreich Nuvereth ist versunken, und jede Kerze darin ist erloschen. Du bist die letzte kleine Flamme, die noch brennt.", "Steig hinab durch überflutete Kathedralen und stille Glockentürme, stell dich den Wächtern der Dunkelheit und trag dein Licht zur Ersten Kerze, bevor es für immer erlischt."],
          features: ["Steig hinab durch überflutete Kathedralen und stille Glockentürme", "Stell dich den Wächtern der Dunkelheit", "Trag die letzte Flamme zur Ersten Kerze", "Spielbar auf Windows, macOS, Linux und SteamOS"] },
        fr: { genre: "Plateforme atmosphérique", tagline: "Éclaire ce que l'eau a oublié.",
          about: ["Le royaume de Nuvereth a sombré sous les eaux, et chacune de ses bougies s'est éteinte. Tu es la dernière petite flamme encore allumée.", "Descends à travers des cathédrales inondées et des clochers silencieux, affronte les gardiens des ténèbres et porte ta lumière jusqu'à la Première Bougie avant qu'elle ne s'éteigne à jamais."],
          features: ["Descends à travers des cathédrales inondées et des clochers silencieux", "Affronte les gardiens des ténèbres", "Porte la dernière flamme jusqu'à la Première Bougie", "Disponible sur Windows, macOS, Linux et SteamOS"] },
        es: { genre: "Plataformas atmosférico", tagline: "Ilumina lo que el agua olvidó.",
          about: ["El reino de Nuvereth se ha hundido y todas sus velas se han apagado. Eres la última pequeña llama que sigue ardiendo.", "Desciende por catedrales inundadas y campanarios silenciosos, enfréntate a los guardianes de la oscuridad y lleva tu luz hasta la Primera Vela antes de que se apague para siempre."],
          features: ["Desciende por catedrales inundadas y campanarios silenciosos", "Enfréntate a los guardianes de la oscuridad", "Lleva la última llama hasta la Primera Vela", "Juega en Windows, macOS, Linux y SteamOS"] },
        pt: { genre: "Plataforma atmosférico", tagline: "Ilumine o que a água esqueceu.",
          about: ["O reino de Nuvereth afundou, e todas as suas velas se apagaram. Você é a última pequena chama ainda acesa.", "Desça por catedrais inundadas e campanários silenciosos, enfrente os guardiões da escuridão e leve sua luz até a Primeira Vela antes que ela se apague para sempre."],
          features: ["Desça por catedrais inundadas e campanários silenciosos", "Enfrente os guardiões da escuridão", "Leve a última chama até a Primeira Vela", "Jogue no Windows, macOS, Linux e SteamOS"] },
        ru: { genre: "Атмосферный платформер", tagline: "Освети то, что забыла вода.",
          about: ["Королевство Nuvereth затонуло, и все его свечи погасли. Ты — последний маленький огонёк, который ещё горит.", "Спустись через затопленные соборы и безмолвные колокольни, сразись со стражами тьмы и донеси свой свет до Первой Свечи, пока он не угас навсегда."],
          features: ["Спускайся через затопленные соборы и безмолвные колокольни", "Сразись со стражами тьмы", "Донеси последний огонь до Первой Свечи", "Windows, macOS, Linux и SteamOS"] },
        ja: { genre: "アトモスフェリック・プラットフォーマー", tagline: "水が忘れたものを、照らせ。",
          about: ["Nuvereth の王国は水に沈み、すべてのろうそくの火が消えた。まだ燃えているのは、最後の小さな炎であるあなただけ。", "水没した大聖堂と静まり返った鐘楼を下り、闇の番人たちに立ち向かい、光が消える前に「最初のろうそく」へと届けよう。"],
          features: ["水没した大聖堂と静かな鐘楼を下っていく", "闇の番人たちに立ち向かう", "最後の炎を「最初のろうそく」へ運ぶ", "Windows、macOS、Linux、SteamOS に対応"] },
        zh: { genre: "氛围平台跳跃", tagline: "照亮被水遗忘的一切。",
          about: ["Nuvereth 王国已沉入水底，城中所有的蜡烛都已熄灭。你是最后一簇仍在燃烧的小小火焰。", "穿过被淹没的大教堂与寂静的钟楼一路向下，直面黑暗的守护者，在光芒永远熄灭之前，把它带到“第一支蜡烛”身边。"],
          features: ["深入被淹没的大教堂与寂静的钟楼", "直面黑暗的守护者", "将最后的火焰带往“第一支蜡烛”", "支持 Windows、macOS、Linux 和 SteamOS"] }
      }
    },
    {
      slug: "draggable", title: "DRAGGABLE", appid: 5786220, release: "2026-12-25", accent: "#FF5CC8",
      steam: "https://store.steampowered.com/app/5786220/DRAGGABLE/",
      youtube: "https://www.youtube.com/@PlayDraggable",
      trailer: "https://video.akamai.steamstatic.com/store_trailers/5786220/1291919720/cbaa9390319ea01059dff3f343b49716083ee8ec/1796156056/hls_264_master.m3u8?t=1797051018",
      developer: "cherrybyte", publisher: "nomorevalid",
      platforms: ["windows"],
      shots: ["5786220/88e5ecb9e1ad59983842cf2be193e2010639232c/ss_88e5ecb9e1ad59983842cf2be193e2010639232c","5786220/3b330220124d22f1f8b8e6897c34db60a675d05a/ss_3b330220124d22f1f8b8e6897c34db60a675d05a","5786220/b8e50f7a0148ef62078b08a975c4f9752ba0ea1d/ss_b8e50f7a0148ef62078b08a975c4f9752ba0ea1d","5786220/74f1e1877dd8fb2152c7b0230f74a9f144a03c36/ss_74f1e1877dd8fb2152c7b0230f74a9f144a03c36","5786220/885e860a6d4371e82f094e36d06e4c5fa7b5ad51/ss_885e860a6d4371e82f094e36d06e4c5fa7b5ad51","5786220/459650831eab557dfb1f73e053e8686baf70dae1/ss_459650831eab557dfb1f73e053e8686baf70dae1"],
      sys: {
        windows: {
          min: { os: "Windows 10 64-bit", cpu: "Intel Core i3-4130", ram: "4 GB", gpu: "Intel HD Graphics 4400", dx: "11", storage: "1 GB" },
          rec: { os: "Windows 11 64-bit", cpu: "Intel Core i5-8400", ram: "8 GB", gpu: "Intel UHD Graphics 630", dx: "11", storage: "1 GB" }
        }
      },
      text: {
        en: { genre: "Puzzle platformer", tagline: "Drag the world. Find your own way.",
          about: ["DRAGGABLE is a playful 2D puzzle-platformer where moving your character is only part of the solution. Drag objects, rethink familiar controls, and turn unexpected interactions into a way forward on your journey to Mimi.", "Buttons, pop-up windows, sound and light can all become part of the challenge. A good jump helps. A clever idea can change the whole level."],
          features: ["2D platforming combined with environmental puzzles", "Drag-and-drop interactions that rearrange the challenge", "Playful interface tricks inspired by familiar computer controls", "Puzzles built on physics, timing, balance and observation", "A mischievous journey full of surprises on the way to Mimi"] },
        tr: { genre: "Bulmaca-platform", tagline: "Dünyayı sürükle. Kendi yolunu bul.",
          about: ["DRAGGABLE, karakterini hareket ettirmenin çözümün yalnızca bir parçası olduğu eğlenceli bir 2D bulmaca-platform oyunu. Nesneleri sürükle, alışık olduğun kontrolleri yeniden düşün ve Mimi'ye giden yolda beklenmedik etkileşimleri bir çıkış yoluna dönüştür.", "Butonlar, açılır pencereler, ses ve ışık bulmacanın bir parçası olabilir. İyi bir zıplama işe yarar. Akıllıca bir fikir bütün bölümü değiştirebilir."],
          features: ["Çevre bulmacalarıyla birleşen 2D platform oynanışı", "Bulmacayı yeniden düzenleyen sürükle-bırak etkileşimleri", "Tanıdık bilgisayar kontrollerinden ilham alan arayüz oyunları", "Fizik, zamanlama, denge ve dikkat isteyen bulmacalar", "Mimi'ye giden, sürprizlerle dolu yaramaz bir yolculuk"] },
        de: { genre: "Puzzle-Plattformer", tagline: "Zieh die Welt. Finde deinen Weg.",
          about: ["DRAGGABLE ist ein verspielter 2D-Puzzle-Plattformer, in dem das Bewegen deiner Figur nur ein Teil der Lösung ist. Ziehe Objekte, denke vertraute Steuerungen neu und verwandle unerwartete Interaktionen in einen Weg nach vorn, auf deiner Reise zu Mimi.", "Buttons, Pop-up-Fenster, Ton und Licht können Teil der Herausforderung werden. Ein guter Sprung hilft. Eine clevere Idee kann das ganze Level verändern."],
          features: ["2D-Plattforming kombiniert mit Umgebungsrätseln", "Drag-and-Drop-Interaktionen, die die Herausforderung umbauen", "Verspielte Interface-Tricks, inspiriert von vertrauten Computersteuerungen", "Rätsel rund um Physik, Timing, Balance und Beobachtung", "Eine schelmische Reise voller Überraschungen auf dem Weg zu Mimi"] },
        fr: { genre: "Puzzle-plateforme", tagline: "Fais glisser le monde. Trouve ton propre chemin.",
          about: ["DRAGGABLE est un jeu de plateforme et de réflexion en 2D où déplacer ton personnage n'est qu'une partie de la solution. Fais glisser des objets, repense des commandes familières et transforme des interactions inattendues en chemin vers Mimi.", "Boutons, fenêtres pop-up, son et lumière peuvent tous faire partie du défi. Un bon saut aide. Une idée astucieuse peut changer tout le niveau."],
          features: ["Plateforme 2D mêlée à des énigmes environnementales", "Des interactions glisser-déposer pour réorganiser le défi", "Des astuces d'interface inspirées de commandes informatiques familières", "Des énigmes de physique, de timing, d'équilibre et d'observation", "Un voyage espiègle plein de surprises jusqu'à Mimi"] },
        es: { genre: "Puzles y plataformas", tagline: "Arrastra el mundo. Encuentra tu camino.",
          about: ["DRAGGABLE es un juego de plataformas y puzles en 2D en el que mover a tu personaje es solo parte de la solución. Arrastra objetos, replantea controles conocidos y convierte interacciones inesperadas en un camino hacia Mimi.", "Botones, ventanas emergentes, sonido y luz pueden formar parte del reto. Un buen salto ayuda. Una idea ingeniosa puede cambiar todo el nivel."],
          features: ["Plataformas 2D combinadas con puzles de entorno", "Interacciones de arrastrar y soltar que reorganizan el reto", "Trucos de interfaz inspirados en controles de ordenador conocidos", "Puzles de física, ritmo, equilibrio y observación", "Un viaje travieso lleno de sorpresas camino de Mimi"] },
        pt: { genre: "Plataforma e quebra-cabeça", tagline: "Arraste o mundo. Encontre seu caminho.",
          about: ["DRAGGABLE é um jogo de plataforma e quebra-cabeça em 2D em que mover seu personagem é só parte da solução. Arraste objetos, repense controles conhecidos e transforme interações inesperadas em um caminho até Mimi.", "Botões, janelas pop-up, som e luz podem fazer parte do desafio. Um bom pulo ajuda. Uma ideia esperta pode mudar a fase inteira."],
          features: ["Plataforma 2D combinada com quebra-cabeças de cenário", "Interações de arrastar e soltar que reorganizam o desafio", "Truques de interface inspirados em controles de computador conhecidos", "Desafios de física, tempo, equilíbrio e observação", "Uma jornada travessa cheia de surpresas até Mimi"] },
        ru: { genre: "Головоломка-платформер", tagline: "Перетащи мир. Найди свой путь.",
          about: ["DRAGGABLE — озорной 2D-платформер с головоломками, где управлять персонажем — лишь часть решения. Перетаскивай предметы, переосмысливай привычное управление и превращай неожиданные взаимодействия в путь к Мими.", "Кнопки, всплывающие окна, звук и свет — всё может стать частью испытания. Хороший прыжок помогает. Удачная идея может изменить весь уровень."],
          features: ["2D-платформинг в сочетании с головоломками окружения", "Перетаскивание объектов, меняющее устройство уровня", "Игры с интерфейсом по мотивам привычного управления компьютером", "Задачи на физику, тайминг, равновесие и наблюдательность", "Озорное путешествие к Мими, полное сюрпризов"] },
        ja: { genre: "パズルプラットフォーマー", tagline: "世界をドラッグして、自分だけの道を見つけよう。",
          about: ["DRAGGABLE は、キャラクターを動かすことが答えの一部にすぎない、遊び心あふれる 2D パズルプラットフォーマー。オブジェクトをドラッグし、見慣れた操作を捉え直し、思いがけない仕掛けを使ってミミのもとへ進もう。", "ボタン、ポップアップウィンドウ、音や光までもが仕掛けになる。うまいジャンプも大事だけれど、ひらめきひとつでステージ全体が変わる。"],
          features: ["2D アクションと環境パズルの組み合わせ", "ドラッグ＆ドロップで仕掛けを組み替える", "おなじみのパソコン操作から生まれたインターフェースのトリック", "物理、タイミング、バランス、観察力を試すパズル", "ミミのもとへ向かう、驚きに満ちたいたずらな旅"] },
        zh: { genre: "解谜平台跳跃", tagline: "拖动世界，找到属于你的路。",
          about: ["DRAGGABLE 是一款充满趣味的 2D 解谜平台游戏，移动角色只是解法的一部分。拖动物体、重新思考熟悉的操作，把意想不到的互动变成通往 Mimi 的道路。", "按钮、弹出窗口、声音和光线都可能成为谜题的一部分。跳得好固然有用，一个巧妙的点子却能改变整个关卡。"],
          features: ["2D 平台跳跃与环境解谜相结合", "通过拖放互动重新布置关卡", "灵感来自常见电脑操作的界面巧思", "考验物理、时机、平衡与观察力的谜题", "一路惊喜不断、前往 Mimi 身边的调皮旅程"] }
      }
    },
    {
      slug: "realloc", title: "RE_ALLOC", appid: 4774270, release: "2026-06-14", accent: "#5BE38B",
      steam: "https://store.steampowered.com/app/4774270/REALLOC/",
      youtube: "",
      trailer: "https://video.akamai.steamstatic.com/store_trailers/4774270/862569085/337ecd2479706f282c48ccbc74099775fec65887/1779753516/hls_264_master.m3u8?t=1780266412",
      developer: "nomorevalid, cherrybyte", publisher: "nomorevalid, cherrybyte",
      platforms: ["windows", "mac", "linux"],
      shots: ["4774270/47e5596e4bf50f103c7413221b5cb36a04d375f2/ss_47e5596e4bf50f103c7413221b5cb36a04d375f2","4774270/ba83bd66debbbd1a8686f895967d732482c7b0ae/ss_ba83bd66debbbd1a8686f895967d732482c7b0ae","4774270/7cda8d9fe4b53dca313d051af9a39d4f4a82adbe/ss_7cda8d9fe4b53dca313d051af9a39d4f4a82adbe","4774270/77b62ecc2fbf0f7966d39a963b3937e6dbd757de/ss_77b62ecc2fbf0f7966d39a963b3937e6dbd757de","4774270/5833fc343e341672b2fe84b4142e5f0f70957fa8/ss_5833fc343e341672b2fe84b4142e5f0f70957fa8"],
      sys: {
        windows: {
          min: { os: "Windows 10 (64-bit)", cpu: "2.0 GHz Dual Core", ram: "4 GB", gpu: "Integrated graphics (Intel HD 4000+)", dx: "11", storage: "1 GB" },
          rec: { os: "Windows 11 (64-bit)", cpu: "3.0 GHz Quad Core", ram: "8 GB", gpu: "Dedicated GPU (2 GB VRAM)", dx: "12", storage: "1 GB" }
        },
        mac: { min: { os: "macOS 12.0 (Monterey)", cpu: "Intel Core i5 / Apple M1", ram: "4 GB", gpu: "Metal compatible GPU", storage: "1 GB" } },
        linux: { min: { os: "Ubuntu 22.04 LTS (64-bit)", cpu: "2.0 GHz Dual Core", ram: "4 GB", gpu: "Vulkan compatible graphics", storage: "1 GB" } }
      },
      text: {
        en: { genre: "Programming puzzle", tagline: "Every cycle counts.",
          about: ["In RE_ALLOC you don't just write code, you design the architecture of execution. Build intrusion pipelines from a grid of CPUs, Stack RAM and Indexed Memory nodes.", "Making it run is not enough. Your solution is measured by cycle count, node usage and instruction density, and a single overflow, deadlock or infinite loop crashes the system."],
          features: ["Write raw, low-level assembly with registers, pointers and conditional jumps", "Design your own hardware topology on a grid", "Optimize for cycles, nodes and instruction density", "Strict logic: overflows, deadlocks and infinite loops crash the system", "A minimalist, terminal-focused interface"] },
        tr: { genre: "Programlama bulmacası", tagline: "Her döngü önemli.",
          about: ["RE_ALLOC'ta sadece kod yazmazsın, çalışmanın mimarisini tasarlarsın. CPU'lardan, Stack RAM'den ve indeksli bellek düğümlerinden oluşan bir ızgarada sızma hatları kurarsın.", "Çalışması yetmez. Çözümün döngü sayısı, düğüm kullanımı ve komut yoğunluğuyla ölçülür; tek bir taşma, kilitlenme ya da sonsuz döngü sistemi çökertir."],
          features: ["Yazmaçlar, işaretçiler ve koşullu atlamalarla düşük seviye assembly yaz", "Izgara üzerinde kendi donanım topolojini tasarla", "Döngü, düğüm ve komut yoğunluğu için optimize et", "Katı mantık: taşma, kilitlenme ve sonsuz döngü sistemi çökertir", "Odaklanmak için sade, terminal odaklı bir arayüz"] },
        de: { genre: "Programmierrätsel", tagline: "Jeder Zyklus zählt.",
          about: ["In RE_ALLOC schreibst du nicht nur Code, du entwirfst die Architektur der Ausführung. Baue Intrusion-Pipelines aus einem Raster von CPUs, Stack-RAM und indizierten Speicherknoten.", "Dass es läuft, reicht nicht. Deine Lösung wird an Zyklen, genutzten Knoten und Befehlsdichte gemessen, und ein einziger Überlauf, Deadlock oder eine Endlosschleife bringt das System zum Absturz."],
          features: ["Schreibe Low-Level-Assembly mit Registern, Zeigern und bedingten Sprüngen", "Entwirf deine eigene Hardware-Topologie auf einem Raster", "Optimiere auf Zyklen, Knoten und Befehlsdichte", "Strenge Logik: Überläufe, Deadlocks und Endlosschleifen bringen das System zum Absturz", "Eine minimalistische, terminalorientierte Oberfläche"] },
        fr: { genre: "Puzzle de programmation", tagline: "Chaque cycle compte.",
          about: ["Dans RE_ALLOC, tu n'écris pas seulement du code : tu conçois l'architecture de l'exécution. Construis des pipelines d'intrusion sur une grille de CPU, de RAM de pile et de nœuds de mémoire indexée.", "Que ça fonctionne ne suffit pas. Ta solution est jugée au nombre de cycles, aux nœuds utilisés et à la densité d'instructions, et un seul dépassement de mémoire, interblocage ou boucle infinie fait planter le système."],
          features: ["Écris de l'assembleur bas niveau avec registres, pointeurs et sauts conditionnels", "Conçois ta propre topologie matérielle sur une grille", "Optimise les cycles, les nœuds et la densité d'instructions", "Logique stricte : dépassements, interblocages et boucles infinies font planter le système", "Une interface minimaliste centrée sur le terminal"] },
        es: { genre: "Puzle de programación", tagline: "Cada ciclo cuenta.",
          about: ["En RE_ALLOC no solo escribes código: diseñas la arquitectura de la ejecución. Construye rutas de intrusión sobre una cuadrícula de CPU, RAM de pila y nodos de memoria indexada.", "Que funcione no basta. Tu solución se mide por ciclos, nodos usados y densidad de instrucciones, y un solo desbordamiento, interbloqueo o bucle infinito hace caer el sistema."],
          features: ["Escribe ensamblador de bajo nivel con registros, punteros y saltos condicionales", "Diseña tu propia topología de hardware en una cuadrícula", "Optimiza ciclos, nodos y densidad de instrucciones", "Lógica estricta: desbordamientos, interbloqueos y bucles infinitos tiran el sistema", "Una interfaz minimalista centrada en la terminal"] },
        pt: { genre: "Quebra-cabeça de programação", tagline: "Cada ciclo conta.",
          about: ["Em RE_ALLOC você não só escreve código: você projeta a arquitetura da execução. Monte pipelines de invasão numa grade de CPUs, RAM de pilha e nós de memória indexada.", "Funcionar não basta. Sua solução é medida por ciclos, nós usados e densidade de instruções, e um único estouro de memória, deadlock ou loop infinito derruba o sistema."],
          features: ["Escreva assembly de baixo nível com registradores, ponteiros e saltos condicionais", "Projete sua própria topologia de hardware numa grade", "Otimize ciclos, nós e densidade de instruções", "Lógica rígida: estouros, deadlocks e loops infinitos derrubam o sistema", "Uma interface minimalista focada no terminal"] },
        ru: { genre: "Головоломка о программировании", tagline: "Важен каждый такт.",
          about: ["В RE_ALLOC вы не просто пишете код — вы проектируете архитектуру исполнения. Стройте конвейеры взлома на сетке из процессоров, стековой памяти и индексированных узлов памяти.", "Мало, чтобы программа работала. Решение оценивается по числу тактов, задействованных узлов и плотности инструкций, а одно переполнение, взаимная блокировка или бесконечный цикл обрушат систему."],
          features: ["Пишите низкоуровневый ассемблер: регистры, указатели, условные переходы", "Проектируйте собственную аппаратную топологию на сетке", "Оптимизируйте такты, узлы и плотность инструкций", "Строгая логика: переполнения, блокировки и бесконечные циклы обрушивают систему", "Минималистичный интерфейс в духе терминала"] },
        ja: { genre: "プログラミングパズル", tagline: "すべてのサイクルが勝負。",
          about: ["RE_ALLOC では、ただコードを書くのではなく、実行そのものを設計する。CPU、スタック RAM、インデックスメモリのノードが並ぶグリッドで侵入パイプラインを組み上げよう。", "動くだけでは足りない。評価はサイクル数、使用ノード数、命令密度。たった一度のオーバーフロー、デッドロック、無限ループでシステムは落ちる。"],
          features: ["レジスタ、ポインタ、条件ジャンプを駆使した低レベルアセンブリ", "グリッド上に自分だけのハードウェア構成を設計", "サイクル数、ノード数、命令密度を最適化", "厳密なロジック。オーバーフローやデッドロック、無限ループは即クラッシュ", "集中できるミニマルなターミナル風インターフェース"] },
        zh: { genre: "编程解谜", tagline: "每个周期都至关重要。",
          about: ["在 RE_ALLOC 中，你不只是写代码，而是在设计程序执行的架构。在由 CPU、栈内存和索引内存节点组成的网格上搭建入侵流水线。", "能运行还不够。你的方案按周期数、节点用量和指令密度来评判，一次溢出、死锁或无限循环就会让系统崩溃。"],
          features: ["编写底层汇编：寄存器、指针与条件跳转", "在网格上设计你自己的硬件拓扑", "优化周期数、节点数和指令密度", "严格的逻辑：溢出、死锁和无限循环都会导致崩溃", "简洁、专注的终端风格界面"] }
      }
    },
    {
      slug: "chaqs-44", title: "CHAQS 44", appid: 4113220, release: "2026-03-06", accent: "#B57CFF",
      steam: "https://store.steampowered.com/app/4113220/CHAQS_44/",
      youtube: "https://www.youtube.com/@Q0hBUVM",
      trailer: "https://video.akamai.steamstatic.com/store_trailers/4113220/2088965469/f72ab95bb45e2ec0fc8beac292dd2150d852bdea/1771495660/hls_264_master.m3u8?t=1771495972",
      developer: "nomorevalid", publisher: "nomorevalid",
      platforms: ["windows"],
      shots: ["4113220/9fd0c8e08c26600109c8f9d8bc26ceae6ba41913/ss_9fd0c8e08c26600109c8f9d8bc26ceae6ba41913","4113220/8b6f63fa30cc57a54c08fc9d75a060473f4f6a9e/ss_8b6f63fa30cc57a54c08fc9d75a060473f4f6a9e","4113220/d6215d75352d6dc9d170c5b376f7d94d39792b54/ss_d6215d75352d6dc9d170c5b376f7d94d39792b54","4113220/103a4a6146f03bf9d6f982ccc7261a68b854a627/ss_103a4a6146f03bf9d6f982ccc7261a68b854a627","4113220/4a226ee39c920ad0b2d53225c55a1f1a4c5c6e4a/ss_4a226ee39c920ad0b2d53225c55a1f1a4c5c6e4a","4113220/dabb7d8e5de2586ca9f389eab30dbfdc6a18f97b/ss_dabb7d8e5de2586ca9f389eab30dbfdc6a18f97b"],
      sys: {
        windows: {
          min: { os: "Windows 10 (64-bit)", cpu: "Intel Core i3-3220 / AMD Ryzen 3 1200", ram: "4 GB", gpu: "Intel HD 4000 / AMD Radeon R7 240", storage: "1 GB", sound: "DirectX compatible" },
          rec: { os: "Windows 11 (64-bit)", cpu: "Intel Core i5-8400 / AMD Ryzen 5 2600", ram: "8 GB", gpu: "NVIDIA GeForce GTX 1050 / AMD Radeon RX 560", dx: "11", storage: "2 GB", sound: "DirectX compatible" }
        }
      },
      text: {
        en: { genre: "System simulation", tagline: "It doesn't hand you a script. It hands you a system.",
          about: ["CHAQS 44 is a fully equipped, living operating system: a terminal built on real-world logic, a cyber forensics suite and a desktop you can bend to your will.", "Some terminal commands reach beyond the simulation and talk to real networks. Solve cryptographic puzzles, uncover hidden data trails and breach secure networks, with no waypoints and no hand-holding."],
          features: ["A terminal with a huge library of real-world commands", "A complete cyber forensics toolkit", "Challenges with no waypoints, only deduction", "Commands that fetch live data from the real web", "A fully customizable, interactive desktop"] },
        tr: { genre: "Sistem simülasyonu", tagline: "Sana bir senaryo vermez. Bir sistem verir.",
          about: ["CHAQS 44 tam donanımlı, yaşayan bir işletim sistemi: gerçek dünya mantığıyla çalışan bir terminal, bir siber adli bilişim paketi ve istediğin gibi şekillendirebileceğin bir masaüstü.", "Bazı terminal komutları simülasyonun dışına çıkıp gerçek ağlarla konuşur. Kriptografi bulmacalarını çöz, gizli veri izlerini ortaya çıkar ve güvenli ağlara sız. Yol gösteren işaret yok, el tutan yok."],
          features: ["Gerçek dünya komutlarından oluşan dev bir kütüphaneye sahip terminal", "Eksiksiz bir siber adli bilişim araç seti", "İşaret yok, sadece çıkarım isteyen görevler", "Gerçek web'den canlı veri çeken komutlar", "Tamamen özelleştirilebilir, etkileşimli masaüstü"] },
        de: { genre: "Systemsimulation", tagline: "Es gibt dir kein Skript. Es gibt dir ein System.",
          about: ["CHAQS 44 ist ein voll ausgestattetes, lebendiges Betriebssystem: ein Terminal mit echter Logik, eine Suite für Cyber-Forensik und ein Desktop, den du nach deinem Willen formst.", "Manche Terminalbefehle reichen über die Simulation hinaus und sprechen mit echten Netzwerken. Löse kryptografische Rätsel, decke versteckte Datenspuren auf und dringe in gesicherte Netzwerke ein, ganz ohne Wegpunkte und Händchenhalten."],
          features: ["Ein Terminal mit einer riesigen Bibliothek echter Befehle", "Ein komplettes Werkzeugset für Cyber-Forensik", "Herausforderungen ohne Wegpunkte, nur Logik", "Befehle, die Live-Daten aus dem echten Web abrufen", "Ein vollständig anpassbarer, interaktiver Desktop"] },
        fr: { genre: "Simulation de système", tagline: "Pas de scénario. Un système.",
          about: ["CHAQS 44 est un système d'exploitation vivant et complet : un terminal fondé sur une logique réelle, une suite de cyber-criminalistique et un bureau que tu façonnes à ta guise.", "Certaines commandes sortent de la simulation et dialoguent avec de vrais réseaux. Résous des énigmes cryptographiques, remonte des traces de données cachées et infiltre des réseaux sécurisés, sans repères ni assistance."],
          features: ["Un terminal doté d'une immense bibliothèque de commandes réelles", "Une boîte à outils complète de cyber-criminalistique", "Des défis sans repères, seulement de la déduction", "Des commandes qui récupèrent des données en direct sur le Web", "Un bureau interactif entièrement personnalisable"] },
        es: { genre: "Simulación de sistema", tagline: "No te da un guion. Te da un sistema.",
          about: ["CHAQS 44 es un sistema operativo vivo y completo: una terminal basada en lógica real, una suite de ciberforense y un escritorio que moldeas a tu gusto.", "Algunos comandos salen de la simulación y hablan con redes reales. Resuelve puzles criptográficos, descubre rastros de datos ocultos e infiltra redes seguras, sin marcadores ni ayudas."],
          features: ["Una terminal con una enorme biblioteca de comandos reales", "Un kit completo de herramientas de ciberforense", "Desafíos sin marcadores, solo deducción", "Comandos que obtienen datos en vivo de la web real", "Un escritorio interactivo totalmente personalizable"] },
        pt: { genre: "Simulação de sistema", tagline: "Ele não te dá um roteiro. Te dá um sistema.",
          about: ["CHAQS 44 é um sistema operacional vivo e completo: um terminal baseado em lógica real, um pacote de perícia cibernética e uma área de trabalho que você molda como quiser.", "Alguns comandos saem da simulação e conversam com redes reais. Resolva enigmas criptográficos, revele rastros de dados ocultos e invada redes seguras, sem marcadores nem ajuda."],
          features: ["Um terminal com uma enorme biblioteca de comandos reais", "Um kit completo de perícia cibernética", "Desafios sem marcadores, só dedução", "Comandos que buscam dados ao vivo na web real", "Uma área de trabalho interativa e totalmente personalizável"] },
        ru: { genre: "Симулятор системы", tagline: "Здесь нет сценария. Здесь есть система.",
          about: ["CHAQS 44 — полноценная живая операционная система: терминал на реальной логике, набор инструментов киберкриминалистики и рабочий стол, который можно перестроить как угодно.", "Некоторые команды выходят за пределы симуляции и работают с реальными сетями. Решайте криптографические задачи, находите скрытые следы данных и взламывайте защищённые сети — без подсказок и маркеров."],
          features: ["Терминал с огромной библиотекой реальных команд", "Полный набор инструментов киберкриминалистики", "Задания без маркеров — только дедукция", "Команды, получающие живые данные из реального интернета", "Полностью настраиваемый интерактивный рабочий стол"] },
        ja: { genre: "システムシミュレーション", tagline: "渡されるのは台本ではなく、システムそのもの。",
          about: ["CHAQS 44 は、本物のロジックで動くターミナル、サイバーフォレンジックのツール群、自由に作り変えられるデスクトップを備えた、生きたオペレーティングシステム。", "一部のコマンドはシミュレーションの外へ出て、実際のネットワークとやり取りする。暗号パズルを解き、隠されたデータの痕跡をたどり、守られたネットワークに侵入しよう。目印も手助けもない。"],
          features: ["実在のコマンドを大量に備えたターミナル", "充実したサイバーフォレンジックツール", "目印なし、推理だけで挑むチャレンジ", "実際のウェブからライブデータを取得するコマンド", "自由にカスタマイズできるインタラクティブなデスクトップ"] },
        zh: { genre: "系统模拟", tagline: "它不给你剧本，它给你一个系统。",
          about: ["CHAQS 44 是一个功能完备、鲜活运转的操作系统：基于真实逻辑的终端、一整套网络取证工具，以及可以随心改造的桌面。", "部分终端命令会走出模拟，与真实网络通信。破解密码谜题、追查隐藏的数据痕迹、渗透安全网络——没有路标，也没有新手指引。"],
          features: ["拥有海量真实命令库的终端", "完整的网络取证工具集", "没有路标、全凭推理的挑战", "可从真实网络获取实时数据的命令", "可完全自定义的交互式桌面"] }
      }
    },
    {
      slug: "chaqs", title: "CHAQS", appid: 2183200, release: "2022-11-01", accent: "#38D3DC",
      steam: "https://store.steampowered.com/app/2183200/CHAQS/",
      youtube: "https://www.youtube.com/@Q0hBUVM",
      trailer: "https://video.akamai.steamstatic.com/store_trailers/2183200/503858/6b2f6274f620976b3d063a53657ccc642a12daed/1751086689/hls_264_master.m3u8?t=1666106286",
      developer: "nomorevalid", publisher: "nomorevalid",
      platforms: ["windows"],
      shots: ["2183200/ss_bc32a27109f5a7ad146a9ff9f812975b7069fbce","2183200/ss_845c30b3d700317aa63a384437707d82b0a7fe11","2183200/ss_da3504d0c4c6ad9c0d6480ee99dba134ca711928","2183200/ss_dbade97a204da47ef7dd88997b40b1fcc367e2c5","2183200/ss_a0138441d3bd7e215cc0c578f277e5743686df24","2183200/ss_da462cb3c5931e326391cb6cb82384c023c93c51","2183200/ss_56df07fa140b55a79da08d8935761e29120aa9a4"],
      sys: {
        windows: {
          min: { os: "Windows 7", cpu: "2.16 GHz", ram: "4 GB", gpu: "Intel HD Graphics", storage: "750 MB" },
          rec: { os: "Windows 11", cpu: "3.2 GHz", ram: "8 GB", gpu: "Intel UHD Graphics 630", storage: "750 MB" }
        }
      },
      text: {
        en: { genre: "Hacking / CTF", tagline: "Capture the flag inside an operating system.",
          about: ["CHAQS is an instructive capture-the-flag game that recreates the basic functions of an operating system. The graphical interface covers the everyday, but the terminal is where the game really happens.", "Inspired by the Unix shell, the terminal comes with dozens of commands and utilities. Beginner challenges guide you step by step, later ones leave you on your own."],
          features: ["A Unix-inspired terminal with dozens of commands and utilities", "Challenges that unlock one after another", "A runtime compiler that executes C# code files", "A built-in browser based on CEF", "Everyday apps like a video player and a music player"] },
        tr: { genre: "Hacking / CTF", tagline: "Bir işletim sisteminin içinde bayrağı yakala.",
          about: ["CHAQS, bir işletim sisteminin temel işlevlerini canlandıran öğretici bir bayrak yakalama (CTF) oyunu. Grafik arayüz günlük ihtiyaçları karşılar, asıl oyun ise terminalde geçer.", "Unix kabuğundan esinlenen terminal onlarca komut ve araçla gelir. Başlangıç görevleri sana adım adım yol gösterir, sonrakiler seni kendi başına bırakır."],
          features: ["Onlarca komut ve araç içeren, Unix'ten esinlenmiş terminal", "Birbiri ardına açılan görevler", "C# kod dosyalarını çalıştıran çalışma zamanı derleyicisi", "CEF tabanlı yerleşik tarayıcı", "Video ve müzik oynatıcı gibi gündelik uygulamalar"] },
        de: { genre: "Hacking / CTF", tagline: "Capture the Flag in einem Betriebssystem.",
          about: ["CHAQS ist ein lehrreiches Capture-the-Flag-Spiel, das die Grundfunktionen eines Betriebssystems nachbildet. Die grafische Oberfläche deckt den Alltag ab, gespielt wird im Terminal.", "Das von der Unix-Shell inspirierte Terminal bringt Dutzende Befehle und Werkzeuge mit. Einsteiger-Herausforderungen führen dich Schritt für Schritt, spätere lassen dich allein."],
          features: ["Ein Unix-inspiriertes Terminal mit Dutzenden Befehlen und Werkzeugen", "Herausforderungen, die nacheinander freigeschaltet werden", "Ein Laufzeit-Compiler, der C#-Dateien ausführt", "Ein integrierter Browser auf CEF-Basis", "Alltags-Apps wie Video- und Musikplayer"] },
        fr: { genre: "Hacking / CTF", tagline: "Capture le drapeau au cœur d'un système d'exploitation.",
          about: ["CHAQS est un jeu de capture du drapeau éducatif qui reproduit les fonctions de base d'un système d'exploitation. L'interface graphique couvre le quotidien, mais c'est dans le terminal que tout se joue.", "Inspiré du shell Unix, le terminal propose des dizaines de commandes et d'utilitaires. Les premiers défis te guident pas à pas, les suivants te laissent seul."],
          features: ["Un terminal inspiré d'Unix avec des dizaines de commandes et d'utilitaires", "Des défis qui se débloquent les uns après les autres", "Un compilateur à l'exécution pour lancer des fichiers C#", "Un navigateur intégré basé sur CEF", "Des applications du quotidien comme un lecteur vidéo et un lecteur de musique"] },
        es: { genre: "Hacking / CTF", tagline: "Captura la bandera dentro de un sistema operativo.",
          about: ["CHAQS es un juego educativo de captura la bandera que recrea las funciones básicas de un sistema operativo. La interfaz gráfica cubre lo cotidiano, pero el juego de verdad ocurre en la terminal.", "Inspirada en la shell de Unix, la terminal incluye decenas de comandos y utilidades. Los primeros desafíos te guían paso a paso; los siguientes te dejan solo."],
          features: ["Una terminal inspirada en Unix con decenas de comandos y utilidades", "Desafíos que se desbloquean uno tras otro", "Un compilador en tiempo de ejecución que ejecuta archivos de C#", "Un navegador integrado basado en CEF", "Apps cotidianas como reproductor de vídeo y de música"] },
        pt: { genre: "Hacking / CTF", tagline: "Capture a bandeira dentro de um sistema operacional.",
          about: ["CHAQS é um jogo educativo de capture a bandeira que recria as funções básicas de um sistema operacional. A interface gráfica cuida do dia a dia, mas o jogo de verdade acontece no terminal.", "Inspirado no shell do Unix, o terminal traz dezenas de comandos e utilitários. Os primeiros desafios guiam você passo a passo; os seguintes deixam você por conta própria."],
          features: ["Um terminal inspirado no Unix com dezenas de comandos e utilitários", "Desafios que se desbloqueiam um após o outro", "Um compilador em tempo de execução que roda arquivos C#", "Um navegador integrado baseado em CEF", "Apps do dia a dia, como player de vídeo e de música"] },
        ru: { genre: "Хакинг / CTF", tagline: "Захвати флаг внутри операционной системы.",
          about: ["CHAQS — обучающая игра в жанре «захват флага», воссоздающая базовые функции операционной системы. Графический интерфейс отвечает за повседневное, а настоящая игра происходит в терминале.", "Терминал, вдохновлённый оболочкой Unix, содержит десятки команд и утилит. Начальные задания ведут вас шаг за шагом, дальше вы сами по себе."],
          features: ["Терминал в духе Unix с десятками команд и утилит", "Задания, открывающиеся одно за другим", "Компилятор времени выполнения для файлов C#", "Встроенный браузер на базе CEF", "Повседневные приложения: видеоплеер и музыкальный плеер"] },
        ja: { genre: "ハッキング / CTF", tagline: "OSの中で、フラッグをつかめ。",
          about: ["CHAQS は、オペレーティングシステムの基本機能を再現した、学べるキャプチャー・ザ・フラッグ（CTF）ゲーム。日常的な操作はグラフィカルなインターフェースで、本当のゲームはターミナルの中で進む。", "Unix シェルにインスパイアされたターミナルには、数十のコマンドとユーティリティを搭載。序盤のチャレンジは一歩ずつ導いてくれるが、その先は自分の力だけが頼りだ。"],
          features: ["数十のコマンドとユーティリティを備えた Unix 風ターミナル", "次々に解放されるチャレンジ", "C# のコードファイルを実行するランタイムコンパイラ", "CEF ベースの内蔵ブラウザ", "動画プレイヤーや音楽プレイヤーなどの日常アプリ"] },
        zh: { genre: "黑客 / CTF", tagline: "在操作系统里夺旗。",
          about: ["CHAQS 是一款寓教于乐的夺旗（CTF）游戏，重现了操作系统的基本功能。图形界面负责日常操作，真正的游戏发生在终端里。", "终端灵感来自 Unix shell，内置数十个命令和工具。入门挑战会一步步引导你，之后就全靠你自己了。"],
          features: ["受 Unix 启发、内置数十个命令和工具的终端", "逐个解锁的挑战", "可执行 C# 代码文件的运行时编译器", "基于 CEF 的内置浏览器", "视频播放器、音乐播放器等日常应用"] }
      }
    }
  ]
};
