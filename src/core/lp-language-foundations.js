/**
 * Language Learning — FOUNDATIONS (levels that come BEFORE the legacy 80-level bank).
 *
 * AUDIENCE: someone who knows ZERO words of the target language. The legacy level 1 already uses phrases such
 * as "Hello, good morning", so these levels teach single words and tiny two-word phrases first.
 * Every level has 4-6 concepts, each translated into ALL 12 languages (the learner picks any language as the
 * language they speak and any other as the language they learn, so every combination must work).
 *
 * EXPORT (consumed by `lp-curriculum.js`, do not rename):
 *  - LANGUAGE_FOUNDATIONS  array of 10-12 foundation specs, taught in this order, before legacy level 1
 *
 * FOUNDATION SPEC:
 * {
 *   key: 'hello-goodbye',                   // unique kebab-case id
 *   xpReward: 20,                           // optional (default 20)
 *   titles: { en: 'Hello & goodbye', no: '…', fr: '…', es: '…', de: '…', it: '…', pt: '…', sv: '…', da: '…', nl: '…', pl: '…', ar: '…' },
 *   concepts: [                             // 4-6 entries
 *     { icon: '👋', en: 'Hello', no: 'Hei', fr: 'Bonjour', es: 'Hola', de: 'Hallo', it: 'Ciao', pt: 'Olá',
 *       sv: 'Hej', da: 'Hej', nl: 'Hallo', pl: 'Cześć', ar: 'مرحباً' },
 *   ],
 * }
 * RULES: `icon` is an optional emoji that helps picture the word. Within ONE level, no two concepts may share the
 * same word in the same language (the quiz would show duplicate options) — avoid synonyms in the same level.
 * Use the same register/spelling conventions as the existing levels in `learning-path-data.js`
 * (Norwegian = Bokmål, Arabic = Modern Standard Arabic, Portuguese = European Portuguese).
 */

// Each level only combines words that stay distinct in ALL 12 languages (quiz options must never repeat), so some
// pairs are deliberately not taught together: "Hello" + "Good morning" (French "Bonjour" is both), "she" + "they"
// (German "sie", Dutch "zij"), "Good evening" + "Good night" (Spanish/Portuguese "Buenas noches"/"Boa noite").
// Pro-drop languages (es, it, pt, pl, ar) write first-person verbs without the pronoun, as native speakers do.
// Gender: where a language marks the speaker's or listener's gender, the usual dictionary form is used, or a
// gender-neutral wording when a natural one exists (e.g. French "Pardon", Arabic "ليلة سعيدة").
export const LANGUAGE_FOUNDATIONS = Object.freeze([
  {
    key: 'hello-goodbye',
    xpReward: 20,
    titles: {
      en: 'Hello & goodbye', no: 'Hei og ha det bra', fr: 'Bonjour et au revoir', es: 'Hola y adiós',
      de: 'Hallo & Auf Wiedersehen', it: 'Ciao e arrivederci', pt: 'Olá e adeus', sv: 'Hej och hej då',
      da: 'Hej og farvel', nl: 'Hallo & tot ziens', pl: 'Cześć i do widzenia', ar: 'مرحباً ومع السلامة',
    },
    concepts: [
      { icon: '👋', en: 'Hello', no: 'Hei', fr: 'Bonjour', es: 'Hola', de: 'Hallo', it: 'Ciao', pt: 'Olá',
        sv: 'Hej', da: 'Hej', nl: 'Hallo', pl: 'Cześć', ar: 'مرحباً' },
      { icon: '🛫', en: 'Goodbye', no: 'Ha det bra', fr: 'Au revoir', es: 'Adiós', de: 'Auf Wiedersehen', it: 'Arrivederci', pt: 'Adeus',
        sv: 'Hej då', da: 'Farvel', nl: 'Tot ziens', pl: 'Do widzenia', ar: 'مع السلامة' },
      { icon: '🤗', en: 'Welcome', no: 'Velkommen', fr: 'Bienvenue', es: 'Bienvenido', de: 'Willkommen', it: 'Benvenuto', pt: 'Bem-vindo',
        sv: 'Välkommen', da: 'Velkommen', nl: 'Welkom', pl: 'Witaj', ar: 'أهلاً وسهلاً' },
      { icon: '🌙', en: 'Good night', no: 'God natt', fr: 'Bonne nuit', es: 'Buenas noches', de: 'Gute Nacht', it: 'Buonanotte', pt: 'Boa noite',
        sv: 'God natt', da: 'Godnat', nl: 'Goedenacht', pl: 'Dobranoc', ar: 'ليلة سعيدة' },
      { icon: '🍀', en: 'Good luck', no: 'Lykke til', fr: 'Bonne chance', es: 'Buena suerte', de: 'Viel Glück', it: 'Buona fortuna', pt: 'Boa sorte',
        sv: 'Lycka till', da: 'Lykke til', nl: 'Veel succes', pl: 'Powodzenia', ar: 'بالتوفيق' },
    ],
  },
  {
    key: 'yes-no-please',
    xpReward: 20,
    titles: {
      en: 'Yes, no & polite words', no: 'Ja, nei og høflige ord', fr: 'Oui, non et mots de politesse',
      es: 'Sí, no y palabras de cortesía', de: 'Ja, nein & höfliche Wörter', it: 'Sì, no e parole di cortesia',
      pt: 'Sim, não e palavras de cortesia', sv: 'Ja, nej och artiga ord', da: 'Ja, nej og høflige ord',
      nl: 'Ja, nee & beleefde woorden', pl: 'Tak, nie i grzeczne słowa', ar: 'نعم ولا والكلمات المهذبة',
    },
    concepts: [
      { icon: '✅', en: 'Yes', no: 'Ja', fr: 'Oui', es: 'Sí', de: 'Ja', it: 'Sì', pt: 'Sim',
        sv: 'Ja', da: 'Ja', nl: 'Ja', pl: 'Tak', ar: 'نعم' },
      { icon: '❌', en: 'No', no: 'Nei', fr: 'Non', es: 'No', de: 'Nein', it: 'No', pt: 'Não',
        sv: 'Nej', da: 'Nej', nl: 'Nee', pl: 'Nie', ar: 'لا' },
      { icon: '🙏', en: 'Please', no: 'Vær så snill', fr: 'S’il vous plaît', es: 'Por favor', de: 'Bitte', it: 'Per favore', pt: 'Por favor',
        sv: 'Snälla', da: 'Vær så venlig', nl: 'Alsjeblieft', pl: 'Proszę', ar: 'من فضلك' },
      { icon: '😊', en: 'Thank you', no: 'Takk', fr: 'Merci', es: 'Gracias', de: 'Danke', it: 'Grazie', pt: 'Obrigado',
        sv: 'Tack', da: 'Tak', nl: 'Bedankt', pl: 'Dziękuję', ar: 'شكراً' },
      { icon: '😔', en: 'Sorry', no: 'Unnskyld', fr: 'Pardon', es: 'Perdón', de: 'Entschuldigung', it: 'Scusa', pt: 'Desculpe',
        sv: 'Förlåt', da: 'Undskyld', nl: 'Sorry', pl: 'Przepraszam', ar: 'عذراً' },
    ],
  },
  {
    key: 'i-you-we',
    xpReward: 20,
    titles: {
      en: 'I, you, he, she & we', no: 'Jeg, du, han, hun og vi', fr: 'Je, tu, il, elle et nous',
      es: 'Yo, tú, él, ella y nosotros', de: 'Ich, du, er, sie & wir', it: 'Io, tu, lui, lei e noi',
      pt: 'Eu, tu, ele, ela e nós', sv: 'Jag, du, han, hon och vi', da: 'Jeg, du, han, hun og vi',
      nl: 'Ik, jij, hij, zij & wij', pl: 'Ja, ty, on, ona i my', ar: 'أنا وأنت وهو وهي ونحن',
    },
    concepts: [
      { icon: '🙋', en: 'I', no: 'jeg', fr: 'je', es: 'yo', de: 'ich', it: 'io', pt: 'eu',
        sv: 'jag', da: 'jeg', nl: 'ik', pl: 'ja', ar: 'أنا' },
      { icon: '👉', en: 'you', no: 'du', fr: 'tu', es: 'tú', de: 'du', it: 'tu', pt: 'tu',
        sv: 'du', da: 'du', nl: 'jij', pl: 'ty', ar: 'أنت' },
      { icon: '👨', en: 'he', no: 'han', fr: 'il', es: 'él', de: 'er', it: 'lui', pt: 'ele',
        sv: 'han', da: 'han', nl: 'hij', pl: 'on', ar: 'هو' },
      { icon: '👩', en: 'she', no: 'hun', fr: 'elle', es: 'ella', de: 'sie', it: 'lei', pt: 'ela',
        sv: 'hon', da: 'hun', nl: 'zij', pl: 'ona', ar: 'هي' },
      { icon: '👫', en: 'we', no: 'vi', fr: 'nous', es: 'nosotros', de: 'wir', it: 'noi', pt: 'nós',
        sv: 'vi', da: 'vi', nl: 'wij', pl: 'my', ar: 'نحن' },
    ],
  },
  {
    key: 'numbers-one-five',
    xpReward: 20,
    titles: {
      en: 'Numbers one to five', no: 'Tall fra én til fem', fr: 'Nombres de un à cinq', es: 'Números del uno al cinco',
      de: 'Zahlen von eins bis fünf', it: 'Numeri da uno a cinque', pt: 'Números de um a cinco',
      sv: 'Tal från ett till fem', da: 'Tal fra en til fem', nl: 'Getallen van één tot vijf',
      pl: 'Liczby od jednego do pięciu', ar: 'الأرقام من واحد إلى خمسة',
    },
    concepts: [
      { icon: '1️⃣', en: 'one', no: 'en', fr: 'un', es: 'uno', de: 'eins', it: 'uno', pt: 'um',
        sv: 'ett', da: 'en', nl: 'een', pl: 'jeden', ar: 'واحد' },
      { icon: '2️⃣', en: 'two', no: 'to', fr: 'deux', es: 'dos', de: 'zwei', it: 'due', pt: 'dois',
        sv: 'två', da: 'to', nl: 'twee', pl: 'dwa', ar: 'اثنان' },
      { icon: '3️⃣', en: 'three', no: 'tre', fr: 'trois', es: 'tres', de: 'drei', it: 'tre', pt: 'três',
        sv: 'tre', da: 'tre', nl: 'drie', pl: 'trzy', ar: 'ثلاثة' },
      { icon: '4️⃣', en: 'four', no: 'fire', fr: 'quatre', es: 'cuatro', de: 'vier', it: 'quattro', pt: 'quatro',
        sv: 'fyra', da: 'fire', nl: 'vier', pl: 'cztery', ar: 'أربعة' },
      { icon: '5️⃣', en: 'five', no: 'fem', fr: 'cinq', es: 'cinco', de: 'fünf', it: 'cinque', pt: 'cinco',
        sv: 'fem', da: 'fem', nl: 'vijf', pl: 'pięć', ar: 'خمسة' },
    ],
  },
  {
    key: 'numbers-six-ten',
    xpReward: 20,
    titles: {
      en: 'Numbers six to ten', no: 'Tall fra seks til ti', fr: 'Nombres de six à dix', es: 'Números del seis al diez',
      de: 'Zahlen von sechs bis zehn', it: 'Numeri da sei a dieci', pt: 'Números de seis a dez',
      sv: 'Tal från sex till tio', da: 'Tal fra seks til ti', nl: 'Getallen van zes tot tien',
      pl: 'Liczby od sześciu do dziesięciu', ar: 'الأرقام من ستة إلى عشرة',
    },
    concepts: [
      { icon: '6️⃣', en: 'six', no: 'seks', fr: 'six', es: 'seis', de: 'sechs', it: 'sei', pt: 'seis',
        sv: 'sex', da: 'seks', nl: 'zes', pl: 'sześć', ar: 'ستة' },
      { icon: '7️⃣', en: 'seven', no: 'sju', fr: 'sept', es: 'siete', de: 'sieben', it: 'sette', pt: 'sete',
        sv: 'sju', da: 'syv', nl: 'zeven', pl: 'siedem', ar: 'سبعة' },
      { icon: '8️⃣', en: 'eight', no: 'åtte', fr: 'huit', es: 'ocho', de: 'acht', it: 'otto', pt: 'oito',
        sv: 'åtta', da: 'otte', nl: 'acht', pl: 'osiem', ar: 'ثمانية' },
      { icon: '9️⃣', en: 'nine', no: 'ni', fr: 'neuf', es: 'nueve', de: 'neun', it: 'nove', pt: 'nove',
        sv: 'nio', da: 'ni', nl: 'negen', pl: 'dziewięć', ar: 'تسعة' },
      { icon: '🔟', en: 'ten', no: 'ti', fr: 'dix', es: 'diez', de: 'zehn', it: 'dieci', pt: 'dez',
        sv: 'tio', da: 'ti', nl: 'tien', pl: 'dziesięć', ar: 'عشرة' },
    ],
  },
  {
    key: 'colors',
    xpReward: 20,
    titles: {
      en: 'Colors', no: 'Farger', fr: 'Couleurs', es: 'Colores', de: 'Farben', it: 'Colori', pt: 'Cores',
      sv: 'Färger', da: 'Farver', nl: 'Kleuren', pl: 'Kolory', ar: 'الألوان',
    },
    concepts: [
      { icon: '🔴', en: 'red', no: 'rød', fr: 'rouge', es: 'rojo', de: 'rot', it: 'rosso', pt: 'vermelho',
        sv: 'röd', da: 'rød', nl: 'rood', pl: 'czerwony', ar: 'أحمر' },
      { icon: '🔵', en: 'blue', no: 'blå', fr: 'bleu', es: 'azul', de: 'blau', it: 'blu', pt: 'azul',
        sv: 'blå', da: 'blå', nl: 'blauw', pl: 'niebieski', ar: 'أزرق' },
      { icon: '🟢', en: 'green', no: 'grønn', fr: 'vert', es: 'verde', de: 'grün', it: 'verde', pt: 'verde',
        sv: 'grön', da: 'grøn', nl: 'groen', pl: 'zielony', ar: 'أخضر' },
      { icon: '🟡', en: 'yellow', no: 'gul', fr: 'jaune', es: 'amarillo', de: 'gelb', it: 'giallo', pt: 'amarelo',
        sv: 'gul', da: 'gul', nl: 'geel', pl: 'żółty', ar: 'أصفر' },
      { icon: '⚫', en: 'black', no: 'svart', fr: 'noir', es: 'negro', de: 'schwarz', it: 'nero', pt: 'preto',
        sv: 'svart', da: 'sort', nl: 'zwart', pl: 'czarny', ar: 'أسود' },
      { icon: '⚪', en: 'white', no: 'hvit', fr: 'blanc', es: 'blanco', de: 'weiß', it: 'bianco', pt: 'branco',
        sv: 'vit', da: 'hvid', nl: 'wit', pl: 'biały', ar: 'أبيض' },
    ],
  },
  {
    key: 'people-family',
    xpReward: 20,
    titles: {
      en: 'People & family', no: 'Mennesker og familie', fr: 'Personnes et famille', es: 'Personas y familia',
      de: 'Menschen & Familie', it: 'Persone e famiglia', pt: 'Pessoas e família', sv: 'Människor och familj',
      da: 'Mennesker og familie', nl: 'Mensen & familie', pl: 'Ludzie i rodzina', ar: 'الناس والعائلة',
    },
    concepts: [
      { icon: '👨', en: 'man', no: 'mann', fr: 'homme', es: 'hombre', de: 'Mann', it: 'uomo', pt: 'homem',
        sv: 'man', da: 'mand', nl: 'man', pl: 'mężczyzna', ar: 'رجل' },
      { icon: '👩', en: 'woman', no: 'kvinne', fr: 'femme', es: 'mujer', de: 'Frau', it: 'donna', pt: 'mulher',
        sv: 'kvinna', da: 'kvinde', nl: 'vrouw', pl: 'kobieta', ar: 'امرأة' },
      { icon: '🧒', en: 'child', no: 'barn', fr: 'enfant', es: 'niño', de: 'Kind', it: 'bambino', pt: 'criança',
        sv: 'barn', da: 'barn', nl: 'kind', pl: 'dziecko', ar: 'طفل' },
      { icon: '👩‍👧', en: 'mother', no: 'mor', fr: 'mère', es: 'madre', de: 'Mutter', it: 'madre', pt: 'mãe',
        sv: 'mor', da: 'mor', nl: 'moeder', pl: 'matka', ar: 'أم' },
      { icon: '👨‍👦', en: 'father', no: 'far', fr: 'père', es: 'padre', de: 'Vater', it: 'padre', pt: 'pai',
        sv: 'far', da: 'far', nl: 'vader', pl: 'ojciec', ar: 'أب' },
      { icon: '🤝', en: 'friend', no: 'venn', fr: 'ami', es: 'amigo', de: 'Freund', it: 'amico', pt: 'amigo',
        sv: 'vän', da: 'ven', nl: 'vriend', pl: 'przyjaciel', ar: 'صديق' },
    ],
  },
  {
    key: 'food-drink',
    xpReward: 20,
    titles: {
      en: 'Food & drink', no: 'Mat og drikke', fr: 'Nourriture et boissons', es: 'Comida y bebida',
      de: 'Essen & Trinken', it: 'Cibo e bevande', pt: 'Comida e bebida', sv: 'Mat och dryck',
      da: 'Mad og drikke', nl: 'Eten & drinken', pl: 'Jedzenie i napoje', ar: 'الطعام والشراب',
    },
    concepts: [
      { icon: '💧', en: 'water', no: 'vann', fr: 'eau', es: 'agua', de: 'Wasser', it: 'acqua', pt: 'água',
        sv: 'vatten', da: 'vand', nl: 'water', pl: 'woda', ar: 'ماء' },
      { icon: '🍞', en: 'bread', no: 'brød', fr: 'pain', es: 'pan', de: 'Brot', it: 'pane', pt: 'pão',
        sv: 'bröd', da: 'brød', nl: 'brood', pl: 'chleb', ar: 'خبز' },
      { icon: '🥛', en: 'milk', no: 'melk', fr: 'lait', es: 'leche', de: 'Milch', it: 'latte', pt: 'leite',
        sv: 'mjölk', da: 'mælk', nl: 'melk', pl: 'mleko', ar: 'حليب' },
      { icon: '🍎', en: 'apple', no: 'eple', fr: 'pomme', es: 'manzana', de: 'Apfel', it: 'mela', pt: 'maçã',
        sv: 'äpple', da: 'æble', nl: 'appel', pl: 'jabłko', ar: 'تفاحة' },
      { icon: '☕', en: 'coffee', no: 'kaffe', fr: 'café', es: 'café', de: 'Kaffee', it: 'caffè', pt: 'café',
        sv: 'kaffe', da: 'kaffe', nl: 'koffie', pl: 'kawa', ar: 'قهوة' },
      { icon: '🍚', en: 'rice', no: 'ris', fr: 'riz', es: 'arroz', de: 'Reis', it: 'riso', pt: 'arroz',
        sv: 'ris', da: 'ris', nl: 'rijst', pl: 'ryż', ar: 'أرز' },
    ],
  },
  {
    key: 'animals',
    xpReward: 20,
    titles: {
      en: 'Animals', no: 'Dyr', fr: 'Animaux', es: 'Animales', de: 'Tiere', it: 'Animali', pt: 'Animais',
      sv: 'Djur', da: 'Dyr', nl: 'Dieren', pl: 'Zwierzęta', ar: 'الحيوانات',
    },
    concepts: [
      { icon: '🐶', en: 'dog', no: 'hund', fr: 'chien', es: 'perro', de: 'Hund', it: 'cane', pt: 'cão',
        sv: 'hund', da: 'hund', nl: 'hond', pl: 'pies', ar: 'كلب' },
      { icon: '🐱', en: 'cat', no: 'katt', fr: 'chat', es: 'gato', de: 'Katze', it: 'gatto', pt: 'gato',
        sv: 'katt', da: 'kat', nl: 'kat', pl: 'kot', ar: 'قطة' },
      { icon: '🐦', en: 'bird', no: 'fugl', fr: 'oiseau', es: 'pájaro', de: 'Vogel', it: 'uccello', pt: 'pássaro',
        sv: 'fågel', da: 'fugl', nl: 'vogel', pl: 'ptak', ar: 'طائر' },
      { icon: '🐟', en: 'fish', no: 'fisk', fr: 'poisson', es: 'pez', de: 'Fisch', it: 'pesce', pt: 'peixe',
        sv: 'fisk', da: 'fisk', nl: 'vis', pl: 'ryba', ar: 'سمكة' },
      { icon: '🐴', en: 'horse', no: 'hest', fr: 'cheval', es: 'caballo', de: 'Pferd', it: 'cavallo', pt: 'cavalo',
        sv: 'häst', da: 'hest', nl: 'paard', pl: 'koń', ar: 'حصان' },
      { icon: '🐮', en: 'cow', no: 'ku', fr: 'vache', es: 'vaca', de: 'Kuh', it: 'mucca', pt: 'vaca',
        sv: 'ko', da: 'ko', nl: 'koe', pl: 'krowa', ar: 'بقرة' },
    ],
  },
  {
    key: 'home-things',
    xpReward: 20,
    titles: {
      en: 'Home & everyday things', no: 'Hjem og hverdagsting', fr: 'Maison et objets du quotidien',
      es: 'Casa y cosas de cada día', de: 'Zuhause & Dinge des Alltags', it: 'Casa e cose di tutti i giorni',
      pt: 'Casa e coisas do dia a dia', sv: 'Hem och vardagsting', da: 'Hjem og hverdagsting',
      nl: 'Thuis & dagelijkse dingen', pl: 'Dom i rzeczy codzienne', ar: 'المنزل والأشياء اليومية',
    },
    concepts: [
      { icon: '🏠', en: 'house', no: 'hus', fr: 'maison', es: 'casa', de: 'Haus', it: 'casa', pt: 'casa',
        sv: 'hus', da: 'hus', nl: 'huis', pl: 'dom', ar: 'بيت' },
      { icon: '🚪', en: 'door', no: 'dør', fr: 'porte', es: 'puerta', de: 'Tür', it: 'porta', pt: 'porta',
        sv: 'dörr', da: 'dør', nl: 'deur', pl: 'drzwi', ar: 'باب' },
      { en: 'table', no: 'bord', fr: 'table', es: 'mesa', de: 'Tisch', it: 'tavolo', pt: 'mesa',
        sv: 'bord', da: 'bord', nl: 'tafel', pl: 'stół', ar: 'طاولة' },
      { icon: '📖', en: 'book', no: 'bok', fr: 'livre', es: 'libro', de: 'Buch', it: 'libro', pt: 'livro',
        sv: 'bok', da: 'bog', nl: 'boek', pl: 'książka', ar: 'كتاب' },
      { icon: '🚗', en: 'car', no: 'bil', fr: 'voiture', es: 'coche', de: 'Auto', it: 'macchina', pt: 'carro',
        sv: 'bil', da: 'bil', nl: 'auto', pl: 'samochód', ar: 'سيارة' },
      { icon: '📱', en: 'phone', no: 'telefon', fr: 'téléphone', es: 'teléfono', de: 'Telefon', it: 'telefono', pt: 'telefone',
        sv: 'telefon', da: 'telefon', nl: 'telefoon', pl: 'telefon', ar: 'هاتف' },
    ],
  },
  {
    key: 'what-i-do',
    xpReward: 20,
    titles: {
      en: 'What I do', no: 'Hva jeg gjør', fr: 'Ce que je fais', es: 'Lo que hago', de: 'Was ich tue',
      it: 'Cosa faccio', pt: 'O que faço', sv: 'Vad jag gör', da: 'Hvad jeg gør', nl: 'Wat ik doe',
      pl: 'Co robię', ar: 'ما أفعله',
    },
    concepts: [
      { icon: '🍽️', en: 'I eat', no: 'Jeg spiser', fr: 'Je mange', es: 'Como', de: 'Ich esse', it: 'Mangio', pt: 'Como',
        sv: 'Jag äter', da: 'Jeg spiser', nl: 'Ik eet', pl: 'Jem', ar: 'آكل' },
      { icon: '🥤', en: 'I drink', no: 'Jeg drikker', fr: 'Je bois', es: 'Bebo', de: 'Ich trinke', it: 'Bevo', pt: 'Bebo',
        sv: 'Jag dricker', da: 'Jeg drikker', nl: 'Ik drink', pl: 'Piję', ar: 'أشرب' },
      { icon: '💭', en: 'I want', no: 'Jeg vil ha', fr: 'Je veux', es: 'Quiero', de: 'Ich will', it: 'Voglio', pt: 'Quero',
        sv: 'Jag vill ha', da: 'Jeg vil have', nl: 'Ik wil', pl: 'Chcę', ar: 'أريد' },
      { icon: '🤲', en: 'I have', no: 'Jeg har', fr: 'J’ai', es: 'Tengo', de: 'Ich habe', it: 'Ho', pt: 'Tenho',
        sv: 'Jag har', da: 'Jeg har', nl: 'Ik heb', pl: 'Mam', ar: 'لدي' },
      { icon: '👀', en: 'I see', no: 'Jeg ser', fr: 'Je vois', es: 'Veo', de: 'Ich sehe', it: 'Vedo', pt: 'Vejo',
        sv: 'Jag ser', da: 'Jeg ser', nl: 'Ik zie', pl: 'Widzę', ar: 'أرى' },
      { icon: '🚶', en: 'I go', no: 'Jeg går', fr: 'Je vais', es: 'Voy', de: 'Ich gehe', it: 'Vado', pt: 'Vou',
        sv: 'Jag går', da: 'Jeg går', nl: 'Ik ga', pl: 'Idę', ar: 'أذهب' },
    ],
  },
  {
    key: 'first-sentences',
    xpReward: 20,
    titles: {
      en: 'First sentences', no: 'Første setninger', fr: 'Premières phrases', es: 'Primeras frases',
      de: 'Erste Sätze', it: 'Prime frasi', pt: 'Primeiras frases', sv: 'Första meningar',
      da: 'Første sætninger', nl: 'Eerste zinnen', pl: 'Pierwsze zdania', ar: 'الجمل الأولى',
    },
    concepts: [
      { icon: '💡', en: 'I understand', no: 'Jeg forstår', fr: 'Je comprends', es: 'Entiendo', de: 'Ich verstehe', it: 'Capisco', pt: 'Entendo',
        sv: 'Jag förstår', da: 'Jeg forstår', nl: 'Ik begrijp het', pl: 'Rozumiem', ar: 'أفهم' },
      { icon: '🤷', en: 'I do not know', no: 'Jeg vet ikke', fr: 'Je ne sais pas', es: 'No sé', de: 'Ich weiß nicht', it: 'Non so', pt: 'Não sei',
        sv: 'Jag vet inte', da: 'Jeg ved det ikke', nl: 'Ik weet het niet', pl: 'Nie wiem', ar: 'لا أعرف' },
      { icon: '👍', en: 'I am fine', no: 'Jeg har det bra', fr: 'Je vais bien', es: 'Estoy bien',       de: 'Mir geht es gut', it: 'Sto bene', pt: 'Estou bem',
              sv: 'Jag mår bra', da: 'Jeg har det godt', nl: 'Met mij gaat het goed', pl: 'Mam się dobrze', ar: 'أنا بخير' },
            { icon: '🚰', en: 'I am thirsty', no: 'Jeg er tørst', fr: 'J’ai soif', es: 'Tengo sed', de: 'Ich habe Durst', it: 'Ho sete', pt: 'Tenho sede',
        sv: 'Jag är törstig', da: 'Jeg er tørstig', nl: 'Ik heb dorst', pl: 'Chce mi się pić', ar: 'أشعر بالعطش' },
      { icon: '❤️', en: 'I love you', no: 'Jeg elsker deg', fr: 'Je t’aime', es: 'Te quiero', de: 'Ich liebe dich', it: 'Ti amo', pt: 'Amo-te',
        sv: 'Jag älskar dig', da: 'Jeg elsker dig', nl: 'Ik hou van je', pl: 'Kocham cię', ar: 'أحبك' },
    ],
  },
]);
