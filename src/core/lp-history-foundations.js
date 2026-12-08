/**
 * Eras of World History — FOUNDATIONS (levels that come BEFORE the legacy 80-level bank).
 *
 * AUDIENCE: someone who has never studied history. Nothing may be assumed: teach what history is, how we know
 * about the past (evidence), how years/BCE/CE/centuries work, and a one-screen map of the big eras BEFORE
 * any era-specific level.
 *
 * EXPORTS (consumed by `lp-curriculum.js`, do not rename):
 *  - HISTORY_FOUNDATIONS     array of foundation specs (4-6), taught in this order, before legacy level 1
 *  - HISTORY_LEVEL_ORDER     legacy level numbers (1-80) in the order they should be taught AFTER the foundations
 *                            (chronological by the level's start year; broad capstones last)
 *  - HISTORY_DROPPED_LEVELS  { [legacyLevelNumber]: 'duplicate of legacy level N …' } — only true near-duplicates
 *    (HISTORY_LEVEL_ORDER + HISTORY_DROPPED_LEVELS must cover every number 1-80 exactly once)
 *
 * FOUNDATION SPEC:
 * {
 *   key: 'what-is-history',                 // unique kebab-case id
 *   title: 'What is history?',
 *   eraSpan: 'Foundations',                 // short label shown where an era span normally appears
 *   visualType: 'iron-script',              // MUST be an existing key of HISTORY_ERA_PALETTES in src/ui/views.js
 *   subtitle: 'One line shown under the title',
 *   tip: 'One memorable takeaway sentence',
 *   xpReward: 20,                           // optional (default 20)
 *   teach: [                                // 2-4 cards shown BEFORE any question
 *     { icon: '📜', title: 'Card title', body: 'Plain language, \n separates paragraphs',
 *       bullets: ['optional'], terms: [{ term: 'Primary source', meaning: 'A record made at the time' }],
 *       note: 'optional small italic note' },
 *   ],
 *   vocabulary: [{ target: 'BCE', translation: 'Before the Common Era — years counted backwards' }, ...],   // 3-5
 *   quiz: [ exercise, ... ],                // 2-4 practice exercises
 * }
 *
 * SUPPORTED QUIZ EXERCISES (copy the exact shapes from `lp-history-data.js` / `buildWorldHistoryLesson`):
 *  - 'multiple-choice'  { type, prompt, sourcePhrase?, options:[3-4 unique], answer, explanation }
 *  - 'timeline-sort'    { type, prompt, events:[exactly 4 x { label, yearLabel }] listed EARLIEST FIRST (the UI shuffles them), explanation }
 *  - 'match-pairs'      { type, prompt, pairs:[{left,right}] (3+, unique), explanation? }
 * The builder appends a vocabulary match-pairs step automatically — do NOT add one to `quiz`.
 *
 * visualType keys that exist today (pick the closest fit; the key only selects the colours/emoji of the era scene):
 *   cave-fire, fertile-crescent, neolithic-wheat, neolithic-hearth, ziggurat, ziggurat-nile, river-civilizations,
 *   pyramids-nile, indus-china, indus-bronze, iron-script, parthenon, athens-parthenon, ancient-greece,
 *   colosseum-aqueduct, roman-aqueduct, pax-romana, persian-crossroads, silk-road, silk-road-caravan,
 *   astrolabe-baghdad, islamic-golden-age, viking-longship, viking-castle, americas-mali, americas-pyramid,
 *   americas-precolumbian, africa-caravan, east-asia-pagoda, east-asian-print, indian-ocean-monsoon,
 *   printing-press, gutenberg-press, renaissance-press, renaissance-Dome, colombian-ships, caravel-compass,
 *   telescope-orbit, newton-prism, scientific-observatory, enlightenment-quill, enlightenment-salon,
 *   enlightenment-liberty, steam-locomotive, industrial-steam, lightbulb-telegraph, biplane-poppy,
 *   trench-biplane, trench-warfare, radar-globe, radar-un, united-nations-hall, apollo-moon, space-apollo,
 *   berlin-web, digital-web, medicine-helix, pasteur-lab, cosmic-dawn, ai-future-earth
 */

export const HISTORY_FOUNDATIONS = Object.freeze([
  {
    key: 'what-is-history',
    title: 'What is history?',
    eraSpan: 'Foundations',
    visualType: 'cave-fire',
    subtitle: 'The past, the stories we tell about it, and why they matter.',
    tip: 'History is not a pile of old dates — it is the story of why things happened and how they shaped the world you live in.',
    teach: [
      {
        icon: '🧩',
        title: 'The past is not the same as history',
        body:
          'The past is everything that has already happened. Your breakfast this morning is now part of the past. So is the first campfire an early human ever lit.\nHistory is the study of the past and the story we tell about it. Most of what happened left no trace, so history is like a jigsaw puzzle with many pieces missing. People who study history are called historians. They collect the pieces that survive and fit them together as carefully as they can.',
        terms: [
          { term: 'The past', meaning: 'Everything that has already happened' },
          { term: 'History', meaning: 'The study of the past and the story we tell about it' },
        ],
      },
      {
        icon: '🔗',
        title: 'Cause and effect: why things happen',
        body:
          'Historians do not only ask what happened. They also ask why it happened and what it led to.\nThink of a row of dominoes. The first push is the cause. The domino that falls because of it is the effect. In history, one event often causes the next, like a chain.',
        bullets: [
          'Cause: farmers grew more food than they needed.',
          'Effect: some people no longer had to farm, so they became builders, potters and traders.',
          'Later effect: villages grew into towns and cities.',
        ],
        note: 'Real history is messier than dominoes. Most events have several causes at once.',
      },
      {
        icon: '👀',
        title: 'Many viewpoints',
        body:
          'A viewpoint is the way a person sees something, based on who they are and what has happened to them.\nImagine a football match that ends 1–0. The winning fans say, “What a brilliant game!” The losing fans say, “The referee was unfair!” They watched the very same match, but they tell different stories.\nHistory works the same way. People who conquer and people who are conquered often describe the same war very differently. Good historians listen to many viewpoints before they decide what really happened.',
      },
      {
        icon: '🔥',
        title: 'Prehistory: the time before writing',
        body:
          'Writing was invented a little over 5,000 years ago. Before that, nobody could leave written words behind. Historians call the huge stretch of time before writing prehistory, which means “before history”.\nPrehistory is not empty. Humans like us have lived on Earth for about 300,000 years. Early humans made stone tools, used fire and painted animals on cave walls. We learn about these people from the things they left behind, not from their words.',
        note: 'Writing did not appear everywhere at once, so prehistory ended at different times in different places.',
      },
    ],
    vocabulary: [
      { target: 'History', translation: 'The study of the past and the story we tell about it' },
      { target: 'Cause and effect', translation: 'One event makes another event happen' },
      { target: 'Viewpoint', translation: 'The way a person sees an event, shaped by who they are' },
      { target: 'Prehistory', translation: 'The long time before people invented writing' },
      { target: 'Historian', translation: 'A person who studies the past and explains what happened and why' },
    ],
    quiz: [
      {
        type: 'multiple-choice',
        prompt: 'Which sentence describes history best?',
        options: [
          'Everything that has ever happened, whether or not anyone knows about it',
          'A list of dates that you must memorise',
          'The study of the past and the story we tell about it',
          'Only the stories that kings and queens wrote down',
        ],
        answer: 'The study of the past and the story we tell about it',
        explanation:
          'The past is everything that happened. History is our careful study of it: the pieces that survive, fitted together into a story.',
      },
      {
        type: 'multiple-choice',
        prompt: 'Farmers grew extra food, so some people could become potters and builders. Which part is the effect?',
        options: [
          'Farmers grew extra food',
          'Some people could become potters and builders',
          'Historians wrote about it later',
        ],
        answer: 'Some people could become potters and builders',
        explanation:
          'The cause is what makes something happen (extra food). The effect is what happens because of it (new jobs).',
      },
      {
        type: 'match-pairs',
        prompt: 'Match each situation with the idea it shows.',
        pairs: [
          { left: 'Everything that has already happened, even your breakfast', right: 'The past' },
          { left: 'Fans of two teams tell different stories about one match', right: 'Viewpoint' },
          { left: 'One domino falls and knocks over the next', right: 'Cause and effect' },
          { left: 'Cave paintings made long before anyone could write', right: 'Prehistory' },
        ],
        explanation:
          'The past is what happened. Viewpoints, causes and effects, and the time before writing are three big ideas that help us study it.',
      },
    ],
  },
  {
    key: 'sources-and-evidence',
    title: 'How do we know? Sources and evidence',
    eraSpan: 'Foundations',
    visualType: 'iron-script',
    subtitle: 'How historians use clues to work out what happened long ago.',
    tip: 'Always ask: who made this, when, and why? The answers tell you how far to trust it.',
    teach: [
      {
        icon: '🔎',
        title: 'Historians are detectives',
        body:
          'Nobody alive today watched the pyramids being built. So how do we know about them? Historians work like detectives: they hunt for clues.\nA clue about the past is called a source. A source is anything that gives information about what happened. When a source helps us show that something really happened, we call it evidence. One clue is rarely enough, so historians compare many sources before they decide what probably happened.',
        terms: [
          { term: 'Source', meaning: 'Anything that gives information about the past' },
          { term: 'Evidence', meaning: 'Information from sources that helps show what really happened' },
        ],
      },
      {
        icon: '📖',
        title: 'Primary and secondary sources',
        body:
          'A primary source comes from the time you are studying. It was made by someone who was there, or who lived then. A diary, a letter, a photograph, a coin and a law carved in stone are all primary sources.\nA secondary source comes later. It is made by someone who studied the primary sources and explains them. A school textbook and a museum guidebook are secondary sources.',
        terms: [
          { term: 'Primary source', meaning: 'Made at the time, by someone who was there' },
          { term: 'Secondary source', meaning: 'Made later, by someone who studied the past' },
        ],
        note: 'Your own diary is a primary source about your life. A book about you, written fifty years from now, would be a secondary source.',
      },
      {
        icon: '🏺',
        title: 'Four kinds of evidence',
        body: 'Evidence comes in many shapes. Here are four important kinds.',
        terms: [
          { term: 'Artefact', meaning: 'An object made or used by people long ago, such as a tool, a pot or a coin' },
          { term: 'Archaeology', meaning: 'Learning about the past by carefully digging up and studying objects, buildings and bones' },
          { term: 'Written record', meaning: 'Words that someone wrote down, such as laws, letters, tax lists and stories' },
          { term: 'Oral tradition', meaning: 'Stories, songs and knowledge passed down by speaking, from one generation to the next' },
        ],
        note: 'For prehistory, archaeology is the main way we learn about people. Many cultures also keep their history alive through oral tradition.',
      },
      {
        icon: '🕵️',
        title: 'Can we trust a source? Think about bias',
        body:
          'Every source was made by a person, and people have opinions. Bias means leaning towards one side and leaving out or twisting facts that do not fit.\nFor example, a king might carve on a monument that he never lost a battle. He wanted people to admire him, so he may have left out his defeats. The monument is still useful evidence, because it shows what the king wanted people to believe.\nSo historians ask questions about every source:',
        bullets: [
          'Who made this?',
          'When was it made?',
          'Why was it made, and for whom?',
          'Do other sources agree with it?',
        ],
      },
    ],
    vocabulary: [
      { target: 'Primary source', translation: 'A record made at the time by someone who was there' },
      { target: 'Secondary source', translation: 'A later account by someone who studied the evidence' },
      { target: 'Artefact', translation: 'An object that people made or used in the past' },
      { target: 'Oral tradition', translation: 'History and stories passed down by speaking, not writing' },
      { target: 'Bias', translation: 'Leaning towards one side and leaving out facts that do not fit' },
    ],
    quiz: [
      {
        type: 'multiple-choice',
        prompt: 'A school textbook written last year explains how the Egyptian pyramids were built. What kind of source is it?',
        options: ['A primary source', 'An artefact', 'A secondary source', 'An oral tradition'],
        answer: 'A secondary source',
        explanation:
          'The textbook was made long after the pyramids were built, by someone who studied the evidence. That makes it a secondary source.',
      },
      {
        type: 'multiple-choice',
        prompt: 'A king orders a monument that says he never lost a single battle. What should a careful historian do?',
        options: [
          'Believe every word, because it was carved in stone',
          'Compare it with other sources, because the king may have wanted to look strong',
          'Throw it away, because a biased source is useless',
        ],
        answer: 'Compare it with other sources, because the king may have wanted to look strong',
        explanation:
          'The monument is a real primary source, but it may be biased. It shows what the king wanted people to believe, and other sources help us find out more.',
      },
      {
        type: 'match-pairs',
        prompt: 'Match each clue with the best name for it.',
        pairs: [
          { left: 'A bronze coin dug up from a ruined city', right: 'Artefact' },
          { left: 'A letter in which a soldier describes a battle to his family', right: 'Written record' },
          { left: 'A story told round the fire and passed down for generations', right: 'Oral tradition' },
          { left: 'A museum guidebook about life in ancient Egypt', right: 'Secondary source' },
        ],
        explanation:
          'Objects, written words, spoken stories and later explanations are different kinds of clues. Historians use all of them.',
      },
    ],
  },
  {
    key: 'measuring-time',
    title: 'Measuring time: years, centuries and BCE/CE',
    eraSpan: 'Foundations',
    visualType: 'scientific-observatory',
    subtitle: 'Decades, centuries, and how to count years backwards before year 1.',
    tip: 'For BCE dates, bigger numbers are older — the years count down towards year 1.',
    teach: [
      {
        icon: '📏',
        title: 'Big units of time',
        body:
          'Minutes and days are too small to measure history, which covers thousands of years. Historians use bigger units, like using kilometres instead of centimetres to measure a long road.',
        bullets: [
          'A decade is 10 years.',
          'A century is 100 years.',
          'A millennium is 1,000 years — that is ten centuries.',
        ],
        note: 'The word century comes from the Latin word for one hundred.',
      },
      {
        icon: '🔢',
        title: 'Which century is a year in?',
        body:
          'Centuries are numbered in order. The 1st century covers the years 1 to 100. The 2nd century covers the years 101 to 200, and so on.\nHere is a quick trick. By the year 1850, eighteen centuries are finished and the nineteenth is under way. So 1850 is in the 19th century, which covers the years 1801 to 1900. In short: take the first two digits (18) and add one. The year 2025 starts with 20, so it is in the 21st century.',
        note: 'One exception: a year that ends in 00, such as 1900, is the last year of its century. So 1900 still belongs to the 19th century.',
      },
      {
        icon: '⏪',
        title: 'Counting backwards: BCE and CE',
        body:
          'Our calendar counts from a starting point called year 1. Years after it are CE, short for Common Era. Years before it are BCE, short for Before the Common Era. You may also see BC and AD, which are older names for the same years.\nBCE years count down, like a countdown before a rocket launch: 3, 2, 1, lift-off. So the bigger the BCE number, the longer ago it was. The year 2500 BCE is older than 500 BCE.\nThere is no year 0. The year after 1 BCE is 1 CE.',
        bullets: [
          'The Great Pyramid of Giza was built about 2560 BCE.',
          'Julius Caesar was killed in 44 BCE.',
          'People first walked on the Moon in 1969 CE.',
        ],
      },
      {
        icon: '🧭',
        title: 'Timelines and the names of big eras',
        body:
          'A timeline is a line that puts events in order. The oldest event goes on the left and newer events go to the right, just like the words in a sentence.\nHistorians also use labels for long stretches of time. Prehistory is the time before writing. Ancient history covers the first civilisations, up to about 500 CE. The medieval period, or Middle Ages, runs from about 500 CE to about 1500 CE. The modern period runs from about 1500 CE to today.',
        note: 'These labels began in Europe, and the dates are only rough. Different parts of the world changed at different times.',
      },
    ],
    vocabulary: [
      { target: 'Century', translation: 'A period of 100 years' },
      { target: 'Millennium', translation: 'A period of 1,000 years' },
      { target: 'BCE', translation: 'Before the Common Era: years counted backwards towards year 1' },
      { target: 'CE', translation: 'Common Era: years counted forwards from year 1' },
      { target: 'Timeline', translation: 'A line that puts events in order from oldest to newest' },
    ],
    quiz: [
      {
        type: 'multiple-choice',
        prompt: 'The year 1850 belongs to which century?',
        options: ['The 18th century', 'The 20th century', 'The 19th century', 'The 17th century'],
        answer: 'The 19th century',
        explanation:
          'By 1850, eighteen centuries are finished and the nineteenth is under way. The 19th century covers the years 1801 to 1900.',
      },
      {
        type: 'multiple-choice',
        prompt: 'Which of these dates is the oldest?',
        options: ['100 CE', '100 BCE', '500 BCE', '2000 BCE'],
        answer: '2000 BCE',
        explanation:
          'BCE years count down towards year 1, so a bigger BCE number is further in the past. 2000 BCE is older than 500 BCE, and every BCE year is older than every CE year.',
      },
      {
        type: 'timeline-sort',
        prompt: 'Put these four events in order, from the oldest to the most recent.',
        events: [
          { label: 'The Great Pyramid of Giza is built (about 2560 BCE)', yearLabel: 'About 2560 BCE' },
          { label: 'Alexander the Great dies (323 BCE)', yearLabel: '323 BCE' },
          { label: 'Julius Caesar is assassinated (44 BCE)', yearLabel: '44 BCE' },
          { label: 'Humans first walk on the Moon (1969 CE)', yearLabel: '1969 CE' },
        ],
        explanation:
          'BCE years count down, so 2560 BCE comes first, then 323 BCE, then 44 BCE. Every CE year comes after every BCE year, so 1969 CE is last.',
      },
      {
        type: 'match-pairs',
        prompt: 'Match each label with the time it usually covers.',
        pairs: [
          { left: 'Prehistory', right: 'Before writing was invented' },
          { left: 'Ancient', right: 'The first civilisations, up to about 500 CE' },
          { left: 'Medieval', right: 'About 500 CE to about 1500 CE' },
          { left: 'Modern', right: 'About 1500 CE to today' },
        ],
        explanation: 'These labels are only rough guides, but they give long stretches of history useful names.',
      },
    ],
  },
  {
    key: 'big-picture-of-eras',
    title: 'The big picture: a map of the eras',
    eraSpan: 'Foundations',
    visualType: 'cosmic-dawn',
    subtitle: 'A one-page tour of human history, from the first people to the digital age.',
    tip: 'Each chapter of history is shorter than the one before it — change keeps speeding up.',
    teach: [
      {
        icon: '🌍',
        title: 'The long beginning: first humans and first farmers',
        body:
          'Earth is about 4.5 billion years old. Our own species, Homo sapiens, appeared in Africa about 300,000 years ago. For most of that time people were hunter-gatherers: they moved around, hunting animals and collecting plants.\nHistorians split the long story into eras, which are big stretches of time that share main features. Then, from about 10,000 BCE, some people began to farm. They planted seeds, kept animals and built the first villages. Farming was one of the biggest turning points in all of history.',
        terms: [
          { term: 'First humans', meaning: 'About 300,000 years ago: stone tools, fire and cave art' },
          { term: 'Farming', meaning: 'From about 10,000 BCE: crops, animals and the first villages' },
        ],
      },
      {
        icon: '🏛️',
        title: 'Cities, writing and the great empires',
        body:
          'Farming made extra food, and extra food made cities possible. From about 3500 BCE the first cities and the first writing appeared in places such as Mesopotamia (the land around today’s Iraq) and Egypt, and later in the Indus Valley in South Asia and in China.\nThen came big empires. An empire is a large state that rules many lands and peoples. Between about 800 BCE and 500 CE, powerful states such as Persia, Greece, Rome and Han China shaped huge areas. They are often called the classical empires.',
        terms: [
          { term: 'First cities and writing', meaning: 'From about 3500 BCE: cities, pyramids, clay tablets and early laws' },
          { term: 'Classical empires', meaning: 'About 800 BCE to 500 CE: Persia, Greece, Rome and Han China' },
        ],
      },
      {
        icon: '🏰',
        title: 'The medieval world and early modern times',
        body:
          'After about 500 CE came the medieval period, also called the Middle Ages. In Europe it was the age of castles and cathedrals. Elsewhere, the Islamic world became a centre of science and learning, the Mongols built the largest connected land empire in history, and great kingdoms grew in Africa. In the Americas, the Maya, Aztec and Inca built remarkable cities.\nFrom about 1450 the printing press spread ideas quickly, sailors crossed the oceans and new scientific ideas appeared. Historians call this early modern times.',
        terms: [
          { term: 'Medieval world', meaning: 'About 500 to 1500 CE: kingdoms, trade, new faiths and learning' },
          { term: 'Early modern times', meaning: 'About 1500 to 1750: printing, ocean voyages and the scientific revolution' },
        ],
      },
      {
        icon: '🏭',
        title: 'Revolutions, world wars and the digital age',
        body:
          'From about 1750, steam power and factories began the Industrial Revolution. A revolution is a big, fast change in how people live, think or are governed. Railways, electricity and new ideas about freedom and rights changed daily life.\nIn the 1900s, two terrible world wars reshaped the world. Since 1945 people have walked on the Moon (1969) and built computers, satellites and the internet. Today we live in the digital world, and the story is still going.',
        terms: [
          { term: 'Revolutions and industry', meaning: 'About 1750 to 1914: steam power, factories, railways and electricity' },
          { term: 'World wars', meaning: '1914 to 1945: two huge wars that reshaped the world' },
          { term: 'Modern digital world', meaning: '1945 to today: the Cold War, the Moon landing, computers and the internet' },
        ],
        note: 'Notice how the chapters get shorter. The first lasted hundreds of thousands of years, but the latest is only a few generations old.',
      },
    ],
    vocabulary: [
      { target: 'Era', translation: 'A long stretch of history with its own main features' },
      { target: 'Empire', translation: 'A large state that rules many lands and peoples' },
      { target: 'Medieval', translation: 'The Middle Ages: about 500 to 1500 CE' },
      { target: 'Industrial Revolution', translation: 'The change to machines and factories that began in Britain in the 1700s' },
      { target: 'Revolution', translation: 'A big, fast change in how people live, think or are governed' },
    ],
    quiz: [
      {
        type: 'timeline-sort',
        prompt: 'Put these four milestones in order, from the oldest to the most recent.',
        events: [
          { label: 'People begin farming and building the first villages', yearLabel: 'About 10,000 BCE' },
          { label: 'The Roman Empire reaches its greatest size', yearLabel: '117 CE' },
          { label: 'Steam power and factories start the Industrial Revolution in Britain', yearLabel: 'About 1760' },
          { label: 'Humans walk on the Moon', yearLabel: '1969' },
        ],
        explanation:
          'Farming came first, then the classical empires such as Rome. Steam-powered factories followed from about 1750, and the Moon landing came in 1969.',
      },
      {
        type: 'multiple-choice',
        prompt: 'Persia, Greece and Rome all belong to which chapter of the map?',
        options: ['The medieval world', 'The classical empires', 'The Industrial Revolution', 'The digital world'],
        answer: 'The classical empires',
        explanation: 'These powers flourished between about 800 BCE and 500 CE, so they are classical empires.',
      },
      {
        type: 'match-pairs',
        prompt: 'Match each chapter of history with something that belongs to it.',
        pairs: [
          { left: 'Farming', right: 'The first villages and wheat fields' },
          { left: 'First cities and writing', right: 'Pyramids and clay tablets' },
          { left: 'Classical empires', right: 'Roman roads and Greek philosophers' },
          { left: 'Revolutions and industry', right: 'Steam engines and factories' },
        ],
        explanation: 'Each chapter has its own signature inventions, buildings and ideas.',
      },
    ],
  },
  {
    key: 'civilisations-trade-change',
    title: 'Civilisations, trade and change',
    eraSpan: 'Foundations',
    visualType: 'silk-road',
    subtitle: 'What makes a civilisation, and why history keeps changing.',
    tip: 'Change rarely has just one cause — inventions, trade, conflict and ideas usually work together.',
    teach: [
      {
        icon: '🏙️',
        title: 'What is a civilisation?',
        body:
          'A civilisation is a large, organised society. When farmers grow a surplus, which means more food than they need, not everyone has to farm. Some people can spend their time on other jobs. Over time, historians notice a few signs that a society has grown into a civilisation:',
        bullets: [
          'Cities, where many people live together',
          'A food surplus, so that not everyone has to farm',
          'Specialised jobs, such as builders, potters, priests and soldiers',
          'A government and laws',
          'Writing, to keep records',
        ],
        note: 'Civilisation is a label for how a society is organised. It does not mean that people who lived in other ways were less clever or less important.',
      },
      {
        icon: '🌊',
        title: 'Rivers, land and sea: why geography matters',
        body:
          'Geography means the shape of the land and water around people: mountains, rivers, deserts, coasts and seas. Geography helps decide where people settle.\nMany of the first civilisations grew beside great rivers: the Tigris and Euphrates in Mesopotamia, the Nile in Egypt, the Indus in South Asia and the Yellow River in China. Floods left behind silt, a rich mud that made the farmland very fertile. Rivers also gave water for crops and an easy way to travel.',
      },
      {
        icon: '🐪',
        title: 'Trade: how goods and ideas travel',
        body:
          'Trade means buying, selling or swapping goods. No place has everything, so people trade: one place has salt, another has silk or metal.\nTraders carry more than goods. They also carry ideas, inventions and beliefs. The Silk Road was a web of routes across Asia. Caravans of camels carried silk, spices and paper along it between China and the Mediterranean Sea, and religions and new technologies travelled with them. Towns at crossroads and ports often grew rich and powerful.',
      },
      {
        icon: '⚙️',
        title: 'Why does history change?',
        body: 'History is full of change. Four engines drive much of it.',
        terms: [
          { term: 'Invention', meaning: 'New tools and technology, such as the plough, the printing press or the steam engine' },
          { term: 'Trade', meaning: 'Goods, ideas and people moving between places' },
          { term: 'Conflict', meaning: 'Wars, conquests and struggles for power or freedom' },
          { term: 'Ideas', meaning: 'New beliefs, laws and ways of thinking, such as the idea that all people have rights' },
        ],
        note: 'Real events usually have several causes at once. When you meet a new era, ask: what changed, and what pushed it?',
      },
    ],
    vocabulary: [
      { target: 'Civilisation', translation: 'A large, organised society with cities, government, jobs and writing' },
      { target: 'Surplus', translation: 'More of something, such as food, than people need' },
      { target: 'Trade', translation: 'Buying, selling or swapping goods between people or places' },
      { target: 'Geography', translation: 'The shape of the land and water: mountains, rivers and coasts' },
      { target: 'Invention', translation: 'A new tool or technology created for the first time' },
    ],
    quiz: [
      {
        type: 'multiple-choice',
        prompt: 'Why did many early civilisations begin beside big rivers?',
        options: [
          'Rivers kept every enemy away for ever',
          'Farming was impossible anywhere else on Earth',
          'Rivers gave water, fertile farmland and an easy way to travel',
        ],
        answer: 'Rivers gave water, fertile farmland and an easy way to travel',
        explanation: 'Floods left rich silt, crops had water, and boats made travel and trade easy.',
      },
      {
        type: 'multiple-choice',
        prompt: 'A farming village grows a surplus of food. What does the surplus make possible?',
        options: [
          'Some people can spend their time on other jobs, such as building, pottery or trade',
          'Everyone in the village must become a farmer',
          'Cities can never grow',
        ],
        answer: 'Some people can spend their time on other jobs, such as building, pottery or trade',
        explanation: 'With extra food, not everyone has to farm. Specialised workers, markets and cities can develop.',
      },
      {
        type: 'match-pairs',
        prompt: 'Match each example with the engine of change it shows.',
        pairs: [
          { left: 'The printing press', right: 'Invention' },
          { left: 'Caravans carrying silk and spices', right: 'Trade' },
          { left: 'An army conquers its neighbour', right: 'Conflict' },
          { left: 'A new belief that all people have rights', right: 'Ideas' },
        ],
        explanation: 'Inventions, trade, conflict and ideas are four of the main engines that push history forward.',
      },
    ],
  },
]);

export const HISTORY_LEVEL_ORDER = Object.freeze([
  // Deep time and the first humans
  1,
  // The farming revolution
  2,
  // First cities and river civilisations (about 3500-2600 BCE)
  3, 4, 41, 5, 27,
  // Bronze Age networks and early empires (about 1600-1200 BCE)
  25, 28, 42,
  // Classical age: Greece, Kush, Persia, Rome, the Silk Road (800 BCE-100 CE)
  6, 43, 26, 7, 44, 45, 8, 47, 48, 46,
  // Late antiquity (about 250-650 CE)
  21, 22, 29, 23, 9, 49,
  // The medieval world (700-1350 CE)
  51, 10, 50, 52, 53, 54, 31,
  // Renaissance and the early modern world (1350-1750)
  12, 55, 56, 13, 57, 33, 58, 59,
  // Revolutions, industry and science (1760-1914)
  14, 34, 24, 60, 63, 35, 15, 61, 62, 66, 65, 36, 69,
  // World wars and the Depression (1914-1945)
  16, 17, 67, 38, 71,
  // The Cold War and the post-war world (1945-1969)
  18, 37, 73, 70, 68, 75, 74, 72,
  // The late 20th and early 21st century (1970 onwards)
  19, 39, 76, 78, 77, 20, 79,
  // Synthesis: the grand capstones come last
  40, 80,
]);

export const HISTORY_DROPPED_LEVELS = Object.freeze({
  11: 'duplicate of legacy level 21 because its Americas half repeats the Maya, Aztec and Inca story (same chinampas scenario and vocabulary) and its Mali and Timbuktu half is taught in legacy level 22',
  30: 'duplicate of legacy level 10 because both teach the Viking Age (longships, the Althing, Leif Erikson and L’Anse aux Meadows) with the same vocabulary and timeline',
  32: 'duplicate of legacy level 56 because both are the same Ottoman, Safavid and Mughal synthesis (Sinan, Isfahan, 1453, Akbar and the Taj Mahal)',
  64: 'duplicate of legacy level 36 because both tell the Planck, Einstein, Bohr and Meitner quantum and relativity story with the same GPS scenario',
});
