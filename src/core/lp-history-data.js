/**
 * Eras of World History — 20 progressive levels from the Big Bang & Prehistory to the Modern Digital Age.
 * Each level includes:
 * - Era story & key takeaways
 * - Animated SVG scene descriptor (`visualType`)
 * - Curated educational video link/embed (`video`)
 * - Interactive mini-game (`timeline-sort`, `history-decision`, or `match-pairs`)
 * - Knowledge quizzes (`multiple-choice`, `fill-blank`)
 */

import { WORLD_HISTORY_LEVELS_PART2 } from './lp-history-ext.js';

export const WORLD_HISTORY_LEVELS = Object.freeze([
  {
    id: 'level-1',
    levelNumber: 1,
    eraSpan: '13.8 BYA – 10,000 BCE',
    title: 'Dawn of Earth & Early Humans',
    subtitle: 'Fire, stone tools, cave art, and the Great Human Migration.',
    visualType: 'cave-fire',
    video: {
      title: 'Human Prehistory & The Stone Age Explained',
      channel: 'CrashCourse World History #1',
      youtubeId: 'Yocja_N5s1I',
    },
    story:
      'For over 99% of human history, Homo sapiens lived as nomadic hunter-gatherers. Mastering fire provided warmth, protection from predators, and cooked food that fueled brain growth, while stone tools and Lascaux cave paintings marked the birth of human culture.',
    tip: 'Controlled fire (~1 million years ago) and language allowed early humans to migrate out of Africa ~70,000 BCE.',
    vocabulary: [
      { target: 'Paleolithic', translation: 'Old Stone Age of nomadic hunter-gatherers' },
      { target: 'Homo sapiens', translation: 'Anatomically modern humans (~300,000 years ago)' },
      { target: 'Lascaux Caves', translation: 'Famous Upper Paleolithic cave paintings in France' },
      { target: 'Beringia', translation: 'Ice Age land bridge connecting Asia and the Americas' },
    ],
    timelineEvents: [
      { label: 'Control of Fire by early hominids', yearLabel: '~1,000,000 BCE', order: 1 },
      { label: 'Emergence of Homo sapiens in Africa', yearLabel: '~300,000 BCE', order: 2 },
      { label: 'Great Migration out of Africa', yearLabel: '~70,000 BCE', order: 3 },
      { label: 'Lascaux Cave Paintings created', yearLabel: '~17,000 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Paleolithic Clan Elder (~25,000 BCE)',
      situation:
        'Ice sheets are advancing southward and the mammoth herds are moving away from your valley. Winter is days away.',
      options: [
        {
          label: 'Follow the migrating herds toward warmer river valleys and carry embers in horn containers',
          isBest: true,
          feedback:
            'Spot on! Paleolithic bands survived Ice Age shifts through mobility, tracking megafauna, and preserving fire embers on the move.',
        },
        {
          label: 'Plant wheat fields immediately in the frozen tundra',
          isBest: false,
          feedback:
            'Not yet! Systematic agriculture (the Neolithic Revolution) did not emerge until the climate warmed around 10,000 BCE.',
        },
        {
          label: 'Smelt iron weapons to defend the empty valley',
          isBest: false,
          feedback:
            'Iron smelting was still over 23,000 years in the future! Early humans relied on flint, bone, and obsidian tools.',
        },
      ],
    },
    quiz: {
      prompt: 'What breakthrough allowed early Paleolithic humans to unlock more calories from food and survive colder climates?',
      options: [
        'Controlled use of fire and cooking',
        'Bronze plowshares and irrigation canals',
        'Written cuneiform clay tablets',
        'Domestication of horses and chariots',
      ],
      answer: 'Controlled use of fire and cooking',
      explanation: 'Cooking broke down tough fibers and toxins, making nutrients easier to digest and supporting rapid human brain evolution.',
    },
  },
  {
    id: 'level-2',
    levelNumber: 2,
    eraSpan: '10,000 BCE – 4,000 BCE',
    title: 'The Neolithic Agricultural Revolution',
    subtitle: 'Farming in the Fertile Crescent, domesticating animals, and first villages.',
    visualType: 'fertile-crescent',
    video: {
      title: 'The Agricultural Revolution',
      channel: 'CrashCourse World History',
      youtubeId: 'Yocja_N5s1I',
    },
    story:
      'As the last Ice Age ended around 10,000 BCE, communities in the Fertile Crescent began planting wild wheat and barley and domesticating sheep, goats, and cattle. Food surpluses led to permanent settlements like Jericho and Çatalhöyük, population growth, and specialized crafts.',
    tip: 'Food surplus = not everyone has to farm → specialized potters, weavers, builders, and leaders.',
    vocabulary: [
      { target: 'Fertile Crescent', translation: 'Arc of rich soil from the Persian Gulf through Mesopotamia to the Levant' },
      { target: 'Domestication', translation: 'Selective breeding of wild plants and animals for human use' },
      { target: 'Çatalhöyük', translation: 'Early Neolithic proto-city in southern Anatolia (~7100 BCE)' },
      { target: 'Food Surplus', translation: 'Extra harvest stored in granaries enabling job specialization' },
    ],
    timelineEvents: [
      { label: 'End of the Last Glacial Period (Ice Age)', yearLabel: '~10,000 BCE', order: 1 },
      { label: 'Settlement of Jericho with stone walls', yearLabel: '~9,000 BCE', order: 2 },
      { label: 'Founding of Çatalhöyük in Anatolia', yearLabel: '~7,100 BCE', order: 3 },
      { label: 'Invention of the potter’s wheel & copper smelting', yearLabel: '~4,500 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Neolithic Village Planner (~7,500 BCE)',
      situation:
        'Your harvest yielded twice as much grain as your families can eat this season, but rats and damp weather threaten the grain.',
      options: [
        {
          label: 'Bake clay pottery jars and build raised mud-brick granaries to store the surplus',
          isBest: true,
          feedback:
            'Exactly right! Pottery and granaries protected seed and food surpluses, allowing villages to survive droughts and support artisans.',
        },
        {
          label: 'Abandon the village and leave the harvest behind',
          isBest: false,
          feedback:
            'Settled farmers invested heavily in cleared fields and irrigation; abandoning stored harvests meant starvation.',
        },
        {
          label: 'Mint gold coins to sell the grain to Roman merchants',
          isBest: false,
          feedback:
            'Coinage was not invented until ~600 BCE in Lydia — Neolithic trade relied on direct barter.',
        },
      ],
    },
    quiz: {
      prompt: 'What was the single most transformative consequence of generating a reliable agricultural food surplus?',
      options: [
        'Division of labor and permanent settlements',
        'Immediate invention of gunpowder',
        'Abolition of social hierarchies',
        'Transatlantic ocean voyages',
      ],
      answer: 'Division of labor and permanent settlements',
      explanation: 'When one farmer could feed several people, others could become toolmakers, builders, scribes, and administrators.',
    },
  },
  {
    id: 'level-3',
    levelNumber: 3,
    eraSpan: '3500 BCE – 1500 BCE',
    title: 'Mesopotamia & Cradle of Civilization',
    subtitle: 'Sumerian city-states, cuneiform writing, the wheel, and Hammurabi’s Code.',
    visualType: 'ziggurat',
    video: {
      title: 'Mesopotamia: Crash Course World History #3',
      channel: 'CrashCourse',
      youtubeId: 'sohXPx_XZ6Y',
    },
    story:
      'Between the Tigris and Euphrates rivers ("Mesopotamia" means "land between rivers"), the Sumerians built walled city-states like Uruk and Ur. To track grain taxes and trade, scribes pressed wedge-shaped cuneiform marks into wet clay tablets, giving birth to recorded history.',
    tip: 'Writing began not for poetry, but for accounting — tracking barley, sheep, and temple taxes!',
    vocabulary: [
      { target: 'Cuneiform', translation: 'Wedge-shaped writing system pressed into clay tablets by Sumerians' },
      { target: 'Ziggurat', translation: 'Stepped pyramid temple at the center of a Mesopotamian city-state' },
      { target: 'Hammurabi’s Code', translation: 'Babylonian law code (~1750 BCE) carved on a black stone stele' },
      { target: 'Epic of Gilgamesh', translation: 'Oldest surviving great work of world literature' },
    ],
    timelineEvents: [
      { label: 'Rise of Uruk & earliest cuneiform tablets', yearLabel: '~3,200 BCE', order: 1 },
      { label: 'Sargon of Akkad unites Mesopotamia in first empire', yearLabel: '~2,334 BCE', order: 2 },
      { label: 'Great Ziggurat of Ur constructed', yearLabel: '~2,100 BCE', order: 3 },
      { label: 'King Hammurabi issues his Babylonian Law Code', yearLabel: '~1,750 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Scribe of Babylon (~1,750 BCE)',
      situation:
        'Merchants across different cities argue over contract disputes and punishments because every town judge makes up different rules.',
      options: [
        {
          label: 'Carve a unified legal code onto stone steles and place them in public squares',
          isBest: true,
          feedback:
            'Brilliant! Hammurabi’s Code standardized 282 laws publicly so commerce, property, and justice followed clear rules across the empire.',
        },
        {
          label: 'Print paper law books using movable metal type',
          isBest: false,
          feedback:
            'Paper and printing presses were millennia away — Mesopotamians wrote on clay tablets and carved stone monuments.',
        },
        {
          label: 'Ban all trade between cities',
          isBest: false,
          feedback:
            'Mesopotamia lacked timber, stone, and metals of its own, so long-distance trade was vital for survival.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did the Sumerians originally invent the cuneiform writing system around 3200 BCE?',
      options: [
        'To record temple grain harvests, trade contracts, and taxes',
        'To write stage plays for Greek amphitheaters',
        'To navigate across the Pacific Ocean',
        'To translate Latin scrolls into Arabic',
      ],
      answer: 'To record temple harvests, trade contracts, and taxes',
      explanation: 'Note: The exact option is "To record temple grain harvests, trade contracts, and taxes".',
    },
  },
  {
    id: 'level-4',
    levelNumber: 4,
    eraSpan: '3100 BCE – 1070 BCE',
    title: 'Ancient Egypt & Gift of the Nile',
    subtitle: 'Pharaohs, pyramids of Giza, hieroglyphs, and Nile flood cycles.',
    visualType: 'pyramids-nile',
    video: {
      title: 'Ancient Egypt: Crash Course World History #4',
      channel: 'CrashCourse',
      youtubeId: 'Z3Wvw6BivVI',
    },
    story:
      'Unlike Mesopotamia’s violent floods, the Nile River flooded predictably every summer, depositing rich black silt across Egypt. United under King Narmer around 3100 BCE, Egyptian pharaohs mobilized thousands of skilled workers during the flood season to build the Great Pyramids at Giza.',
    tip: 'The Rosetta Stone (196 BCE) had the same decree in Hieroglyphs, Demotic, and Greek — letting Champollion decode hieroglyphs in 1822.',
    vocabulary: [
      { target: 'Hieroglyphs', translation: 'Sacred pictorial writing system of Ancient Egypt' },
      { target: 'Papyrus', translation: 'Early paper-like writing scroll made from Nile river reeds' },
      { target: 'Old Kingdom', translation: 'Age of the Pyramid Builders (~2686–2181 BCE), including Khufu’s Great Pyramid' },
      { target: 'Rosetta Stone', translation: 'Trilingual stele that unlocked the decipherment of Egyptian hieroglyphs' },
    ],
    timelineEvents: [
      { label: 'Narmer unites Upper and Lower Egypt', yearLabel: '~3,100 BCE', order: 1 },
      { label: 'Great Pyramid of Khufu built at Giza', yearLabel: '~2,560 BCE', order: 2 },
      { label: 'Hatshepsut rules as female Pharaoh & expands trade', yearLabel: '~1,478 BCE', order: 3 },
      { label: 'Ramesses II signs world’s first known peace treaty (Kadesh)', yearLabel: '1,259 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Vizier to Pharaoh Khufu (~2,570 BCE)',
      situation:
        'For four months each summer, the Nile floods all farmland. Tens of thousands of farmers cannot work their fields and need food.',
      options: [
        {
          label: 'Employ farmers on state construction projects and pay them in bread, grain, and beer from royal granaries',
          isBest: true,
          feedback:
            'Historically accurate! Archaeological villages at Giza show pyramid builders were well-fed seasonal laborers and skilled artisans, not slaves.',
        },
        {
          label: 'Build a concrete hydroelectric dam at Aswan',
          isBest: false,
          feedback:
            'The modern Aswan High Dam wasn’t completed until 1970 CE!',
        },
        {
          label: 'Import potatoes and corn from South America',
          isBest: false,
          feedback:
            'Potatoes and maize only existed in the Americas until the Columbian Exchange after 1492 CE.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the geography of the Nile River shape Ancient Egyptian civilization compared to Mesopotamia?',
      options: [
        'Predictable annual floods and surrounding deserts created stability and natural defense',
        'Frequent volcanic eruptions buried Egyptian cities every decade',
        'Heavy monsoon jungles prevented any stone construction',
        'The Nile flowedfrozen solid for eight months of the year',
      ],
      answer: 'Predictable annual floods and surrounding deserts created stability and natural defense',
      explanation: 'The predictable inundation left fertile black silt ("Kemet") while the Sahara and Sinai deserts shielded Egypt from frequent invasion.',
    },
  },
  {
    id: 'level-5',
    levelNumber: 5,
    eraSpan: '2600 BCE – 200 BCE',
    title: 'Indus Valley & Ancient China',
    subtitle: 'Mohenjo-daro’s urban grid, Shang bronze & oracle bones, and Qin unification.',
    visualType: 'indus-china',
    video: {
      title: 'Indus Valley Civilization & Ancient China',
      channel: 'CrashCourse World History #2 & #7',
      youtubeId: 'n7ndRwqJYDM',
    },
    story:
      'In the Indus Valley, cities like Harappa and Mohenjo-daro featured standardized baked bricks, grid streets, and indoor plumbing before 2000 BCE. Meanwhile along China’s Yellow River, the Shang Dynasty inscribed oracle bones (direct ancestors of Chinese characters), and Qin Shi Huang unified China in 221 BCE.',
    tip: 'Indus Valley weights and brick ratios (4:2:1) were standardized across hundreds of miles!',
    vocabulary: [
      { target: 'Mohenjo-daro', translation: 'Planned Indus city famous for its Great Bath and covered drainage system' },
      { target: 'Oracle Bones', translation: 'Shang Dynasty ox bones and turtle shells inscribed with earliest Chinese script' },
      { target: 'Mandate of Heaven', translation: 'Zhou Dynasty philosophy that rulers govern only while just and virtuous' },
      { target: 'Qin Shi Huang', translation: 'First Emperor of unified China (221 BCE), patron of the Terracotta Army' },
    ],
    timelineEvents: [
      { label: 'Peak of Mohenjo-daro & Harappa urban plumbing', yearLabel: '~2,500 BCE', order: 1 },
      { label: 'Shang Dynasty oracle bone inscriptions in China', yearLabel: '~1,250 BCE', order: 2 },
      { label: 'Confucius teaches ethics during the Zhou era', yearLabel: '~500 BCE', order: 3 },
      { label: 'Qin Shi Huang unifies China & standardizes writing/weights', yearLabel: '221 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Imperial Advisor to Qin Shi Huang (221 BCE)',
      situation:
        'You have just united seven warring states into one Chinese empire, but each region uses different scripts, coin shapes, and cart axle widths.',
      options: [
        {
          label: 'Standardize written characters, currency, weights, and axle widths across the entire empire',
          isBest: true,
          feedback:
            'Spot on! Standardizing Chinese script allowed officials speaking different dialects to read the same laws from north to south.',
        },
        {
          label: 'Let every province keep incompatible writing systems and currencies',
          isBest: false,
          feedback:
            'Without shared script or measurements, tax collection, trade, and imperial administration would have collapsed.',
        },
        {
          label: 'Replace all roads with steam railways',
          isBest: false,
          feedback:
            'Steam locomotives wouldn’t appear until the 1800s CE — Qin built thousands of miles of rammed-earth highways and canals.',
        },
      ],
    },
    quiz: {
      prompt: 'What engineering feature made Indus Valley cities like Mohenjo-daro (~2500 BCE) remarkably advanced for the ancient world?',
      options: [
        'Grid-planned streets with city-wide covered brick sewage and drainage systems',
        'Steel suspension bridges spanning the Himalayas',
        'Glass skyscrapers lit by electricity',
        'Underground subway tunnels powered by coal',
      ],
      answer: 'Grid-planned streets with city-wide covered brick sewage and drainage systems',
      explanation: 'Nearly every house in Mohenjo-daro had a bathing area connected to covered street drains with inspection holes.',
    },
  },
  {
    id: 'level-6',
    levelNumber: 6,
    eraSpan: '800 BCE – 323 BCE',
    title: 'Classical Greece & Birth of Democracy',
    subtitle: 'Athens vs. Sparta, the Persian Wars, Socrates & Plato, and Alexander the Great.',
    visualType: 'parthenon',
    video: {
      title: 'The Persians & Greeks: Crash Course World History #5',
      channel: 'CrashCourse',
      youtubeId: 'Q-mkVSasZIM',
    },
    story:
      'Greece’s mountainous terrain fostered independent city-states ("poleis"). Athens pioneered direct democracy where citizens voted directly on laws, philosophy flourished under Socrates, Plato, and Aristotle, and Alexander the Great spread Hellenistic culture from Egypt to India.',
    tip: 'Athenian democracy was direct (citizens voted in person at the Pnyx), unlike modern representative democracies.',
    vocabulary: [
      { target: 'Polis', translation: 'Independent Greek city-state (e.g., Athens, Sparta, Corinth)' },
      { target: 'Demokratia', translation: '"Rule by the people" — direct civic assembly introduced in Athens (~508 BCE)' },
      { target: 'Socratic Method', translation: 'Philosophical inquiry through probing questions and critical dialogue' },
      { target: 'Hellenistic Era', translation: 'Blending of Greek, Persian, Egyptian, and Indian cultures after Alexander' },
    ],
    timelineEvents: [
      { label: 'First ancient Olympic Games held at Olympia', yearLabel: '776 BCE', order: 1 },
      { label: 'Cleisthenes establishes democratic reforms in Athens', yearLabel: '508 BCE', order: 2 },
      { label: 'Golden Age of Pericles & building of the Parthenon', yearLabel: '447 BCE', order: 3 },
      { label: 'Alexander the Great creates empire from Greece to India', yearLabel: '323 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Athenian Strategos before the Battle of Salamis (480 BCE)',
      situation:
        'Persian King Xerxes has a much larger fleet than Greece. Fighting in the open sea will allow the Persians to surround your ships.',
      options: [
        {
          label: 'Lure the massive Persian fleet into the narrow Straits of Salamis where their numbers cause gridlock',
          isBest: true,
          feedback:
            'Themistocles’ masterstroke! In the cramped strait, agile Greek triremes outmaneuvered the crowded Persian ships and saved Greek independence.',
        },
        {
          label: 'Sail out into the wide open Mediterranean to fight head-on',
          isBest: false,
          feedback:
            'In open water, the larger Persian fleet would have easily enveloped and crushed the Greek triremes.',
        },
        {
          label: 'Use cannon galleons to bombard the Persian ships from afar',
          isBest: false,
          feedback:
            'Naval cannons did not exist in 480 BCE — Greek triremes fought with bronze prows (rams) and boarding marines.',
        },
      ],
    },
    quiz: {
      prompt: 'What was the cultural outcome of Alexander the Great’s conquests across Egypt, Persia, and Central Asia?',
      options: [
        'The Hellenistic Era, which blended Greek science, art, and philosophy with Eastern traditions',
        'The immediate replacement of Greek with English across Asia',
        'The destruction of all libraries including Alexandria',
        'Complete isolation between Europe and Asia for 1,000 years',
      ],
      answer: 'The Hellenistic Era, which blended Greek science, art, and philosophy with Eastern traditions',
      explanation: 'Cities like Alexandria in Egypt became cosmopolitan hubs where Greek, Egyptian, Persian, and Indian scholars exchanged ideas.',
    },
  },
  {
    id: 'level-7',
    levelNumber: 7,
    eraSpan: '509 BCE – 476 CE',
    title: 'The Roman Republic & Empire',
    subtitle: 'Senate & Roman law, Julius Caesar, Pax Romana, aqueducts, and the Fall of Rome.',
    visualType: 'colosseum-aqueduct',
    video: {
      title: 'The Roman Empire. Or Republic. Or...Which Was It?',
      channel: 'CrashCourse World History #10',
      youtubeId: 'oPf27gAup9U',
    },
    story:
      'Overthrowing its kings in 509 BCE, Rome created a Republic with checks and balances between Consuls, the Senate, and Tribunes. After Julius Caesar’s assassination, Augustus inaugurated 200 years of Pax Romana, binding the Mediterranean with concrete roads, aqueducts, and Roman law.',
    tip: 'Roman volcanic concrete (pozzolana) could set underwater and still supports the Pantheon’s unreinforced dome today!',
    vocabulary: [
      { target: 'Res Publica', translation: '"Public affair" — Roman representative republic with elected magistrates' },
      { target: 'Twelve Tables', translation: 'Foundational written Roman laws guaranteeing legal rights for citizens' },
      { target: 'Pax Romana', translation: '200-year era of relative internal stability and trade (27 BCE – 180 CE)' },
      { target: 'Aqueduct', translation: 'Gravity-fed stone channel carrying fresh mountain water into Roman cities' },
    ],
    timelineEvents: [
      { label: 'Founding of the Roman Republic', yearLabel: '509 BCE', order: 1 },
      { label: 'Assassination of Julius Caesar on the Ides of March', yearLabel: '44 BCE', order: 2 },
      { label: 'Augustus becomes first Emperor, starting Pax Romana', yearLabel: '27 BCE', order: 3 },
      { label: 'Fall of the Western Roman Empire', yearLabel: '476 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Roman Chief Engineer (50 CE)',
      situation:
        'A growing provincial city of 100,000 people is running out of clean drinking water, causing summer epidemics.',
      options: [
        {
          label: 'Survey a gentle downward gradient from mountain springs and build an arched stone aqueduct with public fountains and sewers',
          isBest: true,
          feedback:
            'Classic Roman engineering! Using gravity alone over tens of miles, Roman aqueducts delivered millions of gallons of fresh water daily.',
        },
        {
          label: 'Install electric water pumps along the river',
          isBest: false,
          feedback:
            'Electricity wasn’t harnessed until the 19th century; Roman aqueducts relied on precise gravity gradients (~1 meter drop per kilometer).',
        },
        {
          label: 'Tell citizens to drink stagnant marsh water',
          isBest: false,
          feedback:
            'Even before germ theory, Roman writers like Vitruvius warned that marsh water caused severe illness.',
        },
      ],
    },
    quiz: {
      prompt: 'Which principle from Roman Law (such as the Twelve Tables and Justinian’s Code) influenced modern legal systems?',
      options: [
        'Written laws apply equally to citizens and the accused is innocent until proven guilty',
        'Judges must decide guilt by flipping a bronze coin',
        'Only emperors are allowed to own property',
        'Contracts are only valid if written in hieroglyphs',
      ],
      answer: 'Written laws apply equally to citizens and the accused is innocent until proven guilty',
      explanation: 'Roman jurisprudence established concepts like burden of proof, legal representation, and codified civil law.',
    },
  },
  {
    id: 'level-8',
    levelNumber: 8,
    eraSpan: '130 BCE – 1453 CE',
    title: 'The Silk Road & Asian Empires',
    subtitle: 'Han & Tang China, Maurya/Gupta India, paper, zero, and transcontinental trade.',
    visualType: 'silk-road',
    video: {
      title: 'The Silk Road and Ancient Trade',
      channel: 'CrashCourse World History #9',
      youtubeId: 'vfe-eNq-Qyg',
    },
    story:
      'Opened during China’s Han Dynasty, the Silk Road was a 4,000-mile network of oasis routes linking Chang’an to Persia and the Mediterranean. Caravans carried Chinese silk, porcelain, and paper westward, while Indian mathematicians during the Gupta Golden Age formalized the decimal system and the number zero.',
    tip: 'Goods weren’t the only travellers on the Silk Road — Buddhism, papermaking, and the decimal system spread along its routes.',
    vocabulary: [
      { target: 'Silk Road', translation: 'Network of Eurasian overland and maritime trade routes linking East and West' },
      { target: 'Caravanserai', translation: 'Roadside inn spaced a day’s journey apart where merchants rested and traded' },
      { target: 'Gupta Golden Age', translation: 'Indian era (~320–550 CE) that pioneered zero, decimal numerals, and astronomy' },
      { target: 'Tang & Song Innovations', translation: 'Chinese era that produced woodblock/movable printing, gunpowder, and the compass' },
    ],
    timelineEvents: [
      { label: 'Han envoy Zhang Qian opens the Silk Road to Central Asia', yearLabel: '130 BCE', order: 1 },
      { label: 'Cai Lun perfects papermaking in Han China', yearLabel: '105 CE', order: 2 },
      { label: 'Gupta mathematician Aryabhata advances decimal place-value & zero', yearLabel: '~499 CE', order: 3 },
      { label: 'Tang Dynasty prints the Diamond Sutra (oldest dated printed book)', yearLabel: '868 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Sogdian Silk Road Merchant (750 CE)',
      situation:
        'Leading camels from Samarkand to Chang’an across the Taklamakan Desert is dangerous and exhausting.',
      options: [
        {
          label: 'Travel in relay stages between fortified Caravanserai oasis towns and trade high-value, low-weight goods like silk and spices',
          isBest: true,
          feedback:
            'Spot on! Almost no single merchant walked the whole 4,000 miles; goods were traded in relay chains between oasis Caravanserais.',
        },
        {
          label: 'Haul heavy raw timber and cheap gravel across 3,000 miles of desert on foot',
          isBest: false,
          feedback:
            'Overland camel transport was expensive, so caravans prioritized lightweight luxury goods (silk, spices, gems, glass, paper).',
        },
        {
          label: 'Fly cargo planes over the Pamir Mountains',
          isBest: false,
          feedback:
            'Aviation was still 1,150 years in the future!',
        },
      ],
    },
    quiz: {
      prompt: 'Besides silk and spices, what major intellectual and technological breakthroughs traveled westward from India and China via trade networks?',
      options: [
        'Papermaking, the decimal system with zero, the magnetic compass, and gunpowder',
        'The steam engine and telegraph wires',
        'Feudal knights and Gothic cathedrals',
        'Hieroglyphic papyrus scrolls and chariots',
      ],
      answer: 'Papermaking, the decimal system with zero, the magnetic compass, and gunpowder',
      explanation: 'Indian numerals (0–9) were adopted by Arab scholars (becoming Hindu-Arabic numerals) and Chinese paper/compasses transformed Europe.',
    },
  },
  {
    id: 'level-9',
    levelNumber: 9,
    eraSpan: '622 CE – 1258 CE',
    title: 'Islamic Golden Age & House of Wisdom',
    subtitle: 'Baghdad scholars, Al-Khwarizmi’s algebra, optics, medicine, and astrolabes.',
    visualType: 'astrolabe-baghdad',
    video: {
      title: 'Islam, the Quran, and the Five Pillars All Without a Flamewar',
      channel: 'CrashCourse World History #13',
      youtubeId: 'TpcbfxtdoI8',
    },
    story:
      'During the Abbasid Caliphate, Baghdad’s House of Wisdom ("Bayt al-Hikma") gathered Muslim, Christian, Jewish, and Persian scholars to translate Greek, Sanskrit, and Persian texts into Arabic. Al-Khwarizmi founded Algebra ("al-jabr") and algorithms, Ibn al-Haytham pioneered the scientific method in optics, and Ibn Sina’s Canon of Medicine was used for 600 years.',
    tip: 'The English words "algebra" (al-jabr) and "algorithm" (from Al-Khwarizmi’s name) come directly from 9th-century Baghdad!',
    vocabulary: [
      { target: 'House of Wisdom', translation: 'Grand academy and library in Abbasid Baghdad (~8th–13th century)' },
      { target: 'Al-Khwarizmi', translation: 'Mathematician whose book "Al-Jabr" gave us Algebra and Algorithms' },
      { target: 'Ibn al-Haytham (Alhazen)', translation: 'Physicist who proved vision occurs when light enters the eye & pioneered experimental optics' },
      { target: 'Astrolabe', translation: 'Precision astronomical instrument used for navigation, timekeeping, and star mapping' },
    ],
    timelineEvents: [
      { label: 'Founding of Baghdad as the Abbasid capital', yearLabel: '762 CE', order: 1 },
      { label: 'Al-Khwarizmi publishes treatise on Algebra (Al-Jabr)', yearLabel: '~820 CE', order: 2 },
      { label: 'Ibn al-Haytham writes the Book of Optics using experiments', yearLabel: '1021 CE', order: 3 },
      { label: 'Ibn Sina (Avicenna) completes The Canon of Medicine', yearLabel: '1025 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Director of the House of Wisdom in Baghdad (830 CE)',
      situation:
        'Ancient Greek geometry scrolls, Indian math treatises, and Persian astronomical tables are scattered and fading on fragile parchment.',
      options: [
        {
          label: 'Sponsor multilingual scholars to translate them onto durable paper (learned from China) and test their theories experimentally',
          isBest: true,
          feedback:
            'Historically accurate! Paper mills in Samarkand and Baghdad made books affordable and preserved and expanded classical science.',
        },
        {
          label: 'Lock all foreign scrolls in a vault and forbid reading them',
          isBest: false,
          feedback:
            'The Abbasid translation movement actively sought out texts from Greece, Persia, and India, paying translators in gold.',
        },
        {
          label: 'Scan them onto cloud servers',
          isBest: false,
          feedback:
            'No silicon chips in 830 CE — though Al-Khwarizmi’s name literally gave us the word "algorithm"!',
        },
      ],
    },
    quiz: {
      prompt: 'Which two foundational mathematical terms derive directly from the 9th-century scholar Muhammad ibn Musa al-Khwarizmi?',
      options: [
        'Algebra and Algorithm',
        'Geometry and Calculus',
        'Fraction and Logarithm',
        'Matrix and Vector',
      ],
      answer: 'Algebra and Algorithm',
      explanation: '"Algebra" comes from his book title "Al-Jabr" (completion/balancing), and "Algorithm" comes from the Latinized form of his name, Algoritmi.',
    },
  },
  {
    id: 'level-10',
    levelNumber: 10,
    eraSpan: '793 CE – 1350 CE',
    title: 'The Viking Age & Medieval Europe',
    subtitle: 'Norse longships, Leif Erikson in Vinland, feudalism, Magna Carta, and universities.',
    visualType: 'viking-longship',
    video: {
      title: 'The Vikings! Crash Course World History',
      channel: 'CrashCourse',
      youtubeId: 'Wc5zUK2MKNY',
    },
    story:
      'With clinker-built shallow-draft longships, Norse sailors navigated both open oceans and shallow rivers—settling Iceland and Greenland, reaching North America (L’Anse aux Meadows, ~1000 CE) 500 years before Columbus, and trading down rivers to Constantinople. Meanwhile in medieval Europe, the Magna Carta (1215) established that even the King is subject to the law.',
    tip: 'Viking longships had a draft of only ~1 meter, letting them sail across the Atlantic AND row up shallow rivers like the Seine!',
    vocabulary: [
      { target: 'Longship (Drakkar)', translation: 'Clinker-built Norse vessel with overlapping planks and symmetrical bow/stern' },
      { target: 'L’Anse aux Meadows', translation: 'Proven Norse settlement in Newfoundland, Canada (~1000 CE)' },
      { target: 'Magna Carta (1215)', translation: 'English charter limiting royal power and guaranteeing due process of law' },
      { target: 'Althing', translation: 'Founded in Iceland in 930 CE — one of the world’s oldest surviving parliaments' },
    ],
    timelineEvents: [
      { label: 'Viking raid on Lindisfarne marks start of the Viking Age', yearLabel: '793 CE', order: 1 },
      { label: 'Iceland’s Althing parliament founded at Þingvellir', yearLabel: '930 CE', order: 2 },
      { label: 'Leif Erikson reaches Vinland (Newfoundland, North America)', yearLabel: '~1000 CE', order: 3 },
      { label: 'King John seals the Magna Carta at Runnymede', yearLabel: '1215 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Norse Shipwright in Norway (850 CE)',
      situation:
        'You need a vessel that can flex in rough North Atlantic waves without snapping AND land on beaches with no harbor piers.',
      options: [
        {
          label: 'Build a clinker hull with radially split overlapping oak planks, a shallow keel, and a square wool sail',
          isBest: true,
          feedback:
            'Master shipwright! Overlapping riveted oak planks flexed with ocean swells, and the shallow draft allowed beaching anywhere.',
        },
        {
          label: 'Build a heavy 3-deck ironclad battleship with deep draft',
          isBest: false,
          feedback:
            'Ironclads weren’t built until the 1850s, and a deep hull could never row up European rivers or beach on rocky shores.',
        },
        {
          label: 'Use rigid brittle unreinforced brick hulls',
          isBest: false,
          feedback:
            'Brick does not float well in the North Atlantic!',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the Magna Carta (sealed in England in 1215 CE) considered a milestone in constitutional history?',
      options: [
        'It established that the monarch is not above the law and guaranteed trial by peers',
        'It abolished the monarchy and made England a republic in 1215',
        'It granted universal voting rights to every citizen in Europe',
        'It was the treaty that ended the Hundred Years’ War',
      ],
      answer: 'It established that the monarch is not above the law and guaranteed trial by peers',
      explanation: 'Magna Carta constrained arbitrary royal taxation and arrest, laying groundwork for parliament and constitutional rule of law.',
    },
  },
  {
    id: 'level-11',
    levelNumber: 11,
    eraSpan: '300 CE – 1533 CE',
    title: 'Empires of the Americas & West Africa',
    subtitle: 'Maya astronomy, Aztec Tenochtitlan, Inca road networks, and Mansa Musa’s Mali.',
    visualType: 'americas-mali',
    video: {
      title: 'Mansa Musa and Islam in Africa: Crash Course World History #16',
      channel: 'CrashCourse',
      youtubeId: 'jvnU0v6hcUo',
    },
    story:
      'Great civilizations flourished independently across Africa and the Americas. In West Africa, Mansa Musa’s Mali Empire controlled trans-Saharan gold and salt trade, making Timbuktu a world center of scholarship. In the Americas, the Maya independently invented zero and precise calendars, the Aztecs built Tenochtitlan on a lake with chinampa floating gardens, and the Inca linked 25,000 miles of Andean roads.',
    tip: 'Tenochtitlan (modern Mexico City) had ~200,000 residents in 1500 CE — larger than London or Paris at the time!',
    vocabulary: [
      { target: 'Timbuktu', translation: 'Mali Empire city famed for Sankore University and hundreds of thousands of manuscripts' },
      { target: 'Chinampas', translation: 'Highly productive Aztec artificial agricultural islands in Lake Texcoco' },
      { target: 'Qhapaq Ñan', translation: '25,000-mile Inca royal road and suspension bridge network across the Andes' },
      { target: 'Quipu', translation: 'Inca system of knotted colored cords used to record censuses, taxes, and data' },
    ],
    timelineEvents: [
      { label: 'Classic Maya civilization peaks in astronomy & mathematics', yearLabel: '~600 CE', order: 1 },
      { label: 'Mansa Musa of Mali makes his legendary pilgrimage & funds Timbuktu', yearLabel: '1324 CE', order: 2 },
      { label: 'Aztecs found Tenochtitlan on Lake Texcoco', yearLabel: '1325 CE', order: 3 },
      { label: 'Pachacuti expands the Inca Empire & builds Machu Picchu', yearLabel: '~1450 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Aztec Agricultural Engineer in Tenochtitlan (1440 CE)',
      situation:
        'Your island capital in the middle of Lake Texcoco has a booming population, but very little dry solid land for farming.',
      options: [
        {
          label: 'Dredge nutrient-rich lake mud onto woven reed frames anchored by willow trees to create Chinampa "floating gardens"',
          isBest: true,
          feedback:
            'Ingenious! Chinampas stayed self-irrigated and fertile year-round, yielding up to 4–7 harvests a year to feed 200,000 residents.',
        },
        {
          label: 'Drain the entire valley into the Atlantic Ocean using diesel pumps',
          isBest: false,
          feedback:
            'No diesel engines existed, and the Aztecs instead built a sophisticated dike system (Nezahualcoyotl’s dike) to separate fresh and brackish water.',
        },
        {
          label: 'Import wheat by railroad from Europe',
          isBest: false,
          feedback:
            'The Americas and Afro-Eurasia had no ongoing trade contact in 1440 CE.',
        },
      ],
    },
    quiz: {
      prompt: 'What made Timbuktu in the Mali Empire (14th–16th centuries) famous throughout the medieval world?',
      options: [
        'Its prosperity from gold-salt trade and its universities/libraries housing hundreds of thousands of manuscripts',
        'Its fleet of iron steamships patrolling the Atlantic',
        'Its construction of the Great Wall of Africa',
        'Its discovery of Antarctica',
      ],
      answer: 'Its prosperity from gold-salt trade and its universities/libraries housing hundreds of thousands of manuscripts',
      explanation: 'Under rulers like Mansa Musa, Timbuktu’s Sankore Madrasah attracted astronomers, jurists, and historians from across the Islamic world.',
    },
  },
  {
    id: 'level-12',
    levelNumber: 12,
    eraSpan: '1350 CE – 1600 CE',
    title: 'The Renaissance & Printing Revolution',
    subtitle: 'Florence humanism, Leonardo da Vinci, Gutenberg’s printing press, and global exploration.',
    visualType: 'printing-press',
    video: {
      title: 'The Renaissance: Was it a Thing? Crash Course World History #22',
      channel: 'CrashCourse',
      youtubeId: 'Vufba_ZcoR0',
    },
    story:
      'Beginning in Italian trading republics like Florence and Venice, the Renaissance ("Rebirth") revived classical learning, linear perspective in art, and anatomical science. In 1440, Johannes Gutenberg’s movable metal-type printing press slashed the cost of books, sparking a surge in literacy, scientific sharing, and the Reformation.',
    tip: 'Before Gutenberg (1440), a single hand-copied Bible took a scribe a year; by 1500, over 20 million books had been printed in Europe!',
    vocabulary: [
      { target: 'Humanism', translation: 'Renaissance intellectual movement focusing on human potential, history, and empirical study' },
      { target: 'Movable Type Press', translation: 'Gutenberg’s 1440 mechanical press using reusable cast-metal letter blocks' },
      { target: 'Linear Perspective', translation: 'Mathematical technique using a vanishing point to create 3D depth on a flat canvas' },
      { target: 'Columbian Exchange', translation: 'Global transfer of crops (potatoes, maize, tomatoes, wheat), animals, and diseases after 1492' },
    ],
    timelineEvents: [
      { label: 'Brunelleschi completes the dome of Florence Cathedral', yearLabel: '1436 CE', order: 1 },
      { label: 'Johannes Gutenberg develops the movable-type printing press', yearLabel: '~1440 CE', order: 2 },
      { label: 'Columbus reaches the Caribbean, triggering the Columbian Exchange', yearLabel: '1492 CE', order: 3 },
      { label: 'Leonardo da Vinci paints the Mona Lisa & studies anatomy', yearLabel: '~1503 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Scholar in Mainz, Germany (1450 CE)',
      situation:
        'Universities desperately need accurate copies of astronomy and medical books, but hand-copying on vellum costs as much as a house and introduces scribe typos.',
      options: [
        {
          label: 'Cast durable lead-tin-antimony alloy letter blocks and press oil-based ink onto rag paper with a screw press',
          isBest: true,
          feedback:
            'That is Gutenberg’s exact breakthrough! Reusable metal type, oil ink, and a wine-style screw press sparked the information revolution.',
        },
        {
          label: 'Hire 10,000 monks to chisel books onto marble slabs',
          isBest: false,
          feedback:
            'Marble slabs are neither portable nor affordable!',
        },
        {
          label: 'Email PDF copies over fiber-optic cables',
          isBest: false,
          feedback:
            'The internet was still 540 years away — the printing press was the internet of the 15th century.',
        },
      ],
    },
    quiz: {
      prompt: 'How did Gutenberg’s movable-type printing press (~1440) transform European society?',
      options: [
        'It drastically lowered book prices, accelerated literacy, and allowed scientific and religious ideas to spread rapidly',
        'It caused literacy rates to drop because people stopped writing by hand',
        'It was only used to print paper money for the Roman Empire',
        'It remained a secret inside one monastery for 300 years',
      ],
      answer: 'It drastically lowered book prices, accelerated literacy, and allowed scientific and religious ideas to spread rapidly',
      explanation: 'Within 50 years of Gutenberg’s press, printing shops operated in over 250 European cities.',
    },
  },
  {
    id: 'level-13',
    levelNumber: 13,
    eraSpan: '1543 CE – 1789 CE',
    title: 'Scientific Revolution & Enlightenment',
    subtitle: 'Copernicus, Galileo’s telescope, Newton’s laws, and Enlightenment human rights.',
    visualType: 'telescope-orbit',
    video: {
      title: 'The Scientific Revolution: Crash Course History of Science #12',
      channel: 'CrashCourse',
      youtubeId: 'vzo8vnxSARg',
    },
    story:
      'In 1543, Copernicus proposed that the Earth orbits the Sun (heliocentrism). Galileo confirmed this with his telescope by observing Jupiter’s moons and Venus’s phases, while Isaac Newton unified terrestrial and celestial physics in his Principia (1687). Soon after, Enlightenment thinkers like Locke, Montesquieu, and Voltaire applied reason to governance, championing natural rights and separation of powers.',
    tip: 'Newton’s law of universal gravitation showed that the same force pulling a falling apple holds the Moon in orbit!',
    vocabulary: [
      { target: 'Heliocentrism', translation: 'Astronomical model placing the Sun, not the Earth, at the center of the Solar System' },
      { target: 'Empirical Method', translation: 'Testing hypotheses through observation, measurement, and repeatable experiments' },
      { target: 'Principia Mathematica (1687)', translation: 'Isaac Newton’s landmark work formulating laws of motion and universal gravitation' },
      { target: 'Separation of Powers', translation: 'Montesquieu’s constitutional principle dividing legislative, executive, and judicial authority' },
    ],
    timelineEvents: [
      { label: 'Copernicus publishes On the Revolutions of the Heavenly Spheres', yearLabel: '1543 CE', order: 1 },
      { label: 'Galileo Galilei observes Jupiter’s moons with a telescope', yearLabel: '1610 CE', order: 2 },
      { label: 'Isaac Newton publishes Principia Mathematica', yearLabel: '1687 CE', order: 3 },
      { label: 'John Locke & Montesquieu inspire Enlightenment constitutionalism', yearLabel: '1689–1748 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Galileo Galilei in Padua (1609 CE)',
      situation:
        'Traditional scholars claim that all heavenly bodies are flawless crystal spheres that must orbit the Earth.',
      options: [
        {
          label: 'Grind high-magnification glass lenses, point a telescope at the night sky, and record mountains on the Moon and four moons orbiting Jupiter',
          isBest: true,
          feedback:
            'Direct observation wins! Seeing moons orbit Jupiter proved conclusively that not everything in the cosmos orbits Earth.',
        },
        {
          label: 'Accept ancient assumptions without checking the sky',
          isBest: false,
          feedback:
            'The core of the Scientific Revolution was testing authority against empirical observation and mathematics.',
        },
        {
          label: 'Launch the Hubble Space Telescope on a Space Shuttle',
          isBest: false,
          feedback:
            'Hubble launched in 1990 — Galileo built a 20x refracting telescope by hand in 1609.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Scientific Revolution directly inspire the political philosophy of the Enlightenment?',
      options: [
        'Thinkers reasoned that just as nature follows discoverable rational laws, human society could be improved through reason, individual rights, and constitutional government',
        'Scientists demanded that kings rule with absolute divine power forever',
        'Philosophers banned mathematics from universities',
        'Enlightenment writers argued for a return to feudal serfdom',
      ],
      answer: 'Thinkers reasoned that just as nature follows discoverable rational laws, human society could be improved through reason, individual rights, and constitutional government',
      explanation: 'Locke, Voltaire, Rousseau, and Montesquieu applied rational inquiry to law, liberty, and government legitimacy.',
    },
  },
  {
    id: 'level-14',
    levelNumber: 14,
    eraSpan: '1760 CE – 1848 CE',
    title: 'Age of Revolutions & Steam Power',
    subtitle: 'Watt’s steam engine, the Industrial Revolution, and Democratic Constitutions.',
    visualType: 'steam-locomotive',
    video: {
      title: 'Coal, Steam, and The Industrial Revolution: Crash Course World History #32',
      channel: 'CrashCourse',
      youtubeId: 'zhL5DCizj5c',
    },
    story:
      'Between 1760 and 1840, humanity underwent two twin transformations: political revolutions (the American Declaration of Independence in 1776, the French Revolution in 1789, the Haitian Revolution in 1804, and Norway’s Eidsvoll Constitution in 1814) and the Industrial Revolution, powered by James Watt’s improved steam engine, mechanized textile mills, and railways.',
    tip: 'Before the steam engine, humanity relied almost entirely on muscle, wind, and water power for 10,000 years!',
    vocabulary: [
      { target: 'Watt Steam Engine (1776)', translation: 'Coal-fired engine with a separate condenser that powered factories, mines, and locomotives' },
      { target: 'Mechanization', translation: 'Replacing hand tools with power-driven machinery such as the spinning jenny and power loom' },
      { target: 'Popular Sovereignty', translation: 'Constitutional principle that government legitimacy comes from the consent of the governed' },
      { target: 'Urbanization', translation: 'Rapid movement of populations from rural farms into industrial manufacturing cities' },
    ],
    timelineEvents: [
      { label: 'James Watt commercializes the separate-condenser steam engine', yearLabel: '1776 CE', order: 1 },
      { label: 'French Revolution & Declaration of the Rights of Man', yearLabel: '1789 CE', order: 2 },
      { label: 'Haiti becomes the first republic founded by formerly enslaved people', yearLabel: '1804 CE', order: 3 },
      { label: 'Stephenson’s "Rocket" steam locomotive opens the railway age', yearLabel: '1829 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Textile Mill Engineer in Manchester (1790 CE)',
      situation:
        'Waterwheels only work next to fast mountain streams, which freeze in winter and dry up in summer, halting production.',
      options: [
        {
          label: 'Install a coal-fired Watt rotary steam engine so the factory can run year-round near ports and rail lines',
          isBest: true,
          feedback:
            'Spot on! Steam power freed factories from mountain rivers and launched modern industrial cities and railways.',
        },
        {
          label: 'Connect the looms to a nuclear fusion reactor',
          isBest: false,
          feedback:
            'Even today commercial fusion power isn’t on the grid yet!',
        },
        {
          label: 'Wait only for windy days to spin thread by hand',
          isBest: false,
          feedback:
            'Industrial competition demanded continuous, reliable mechanical power.',
        },
      ],
    },
    quiz: {
      prompt: 'Why was James Watt’s improvement to the steam engine (1776) a turning point in world history?',
      options: [
        'It converted thermal energy from coal into reliable mechanical work, powering factories, steamships, and locomotives',
        'It was the first machine powered by solar panels',
        'It eliminated the need for coal and iron mining',
        'It was used exclusively to pump water into Roman aqueducts',
      ],
      answer: 'It converted thermal energy from coal into reliable mechanical work, powering factories, steamships, and locomotives',
      explanation: 'Adding a separate condenser made steam engines 75% more fuel-efficient and adaptable to rotary factory shafts and trains.',
    },
  },
  {
    id: 'level-15',
    levelNumber: 15,
    eraSpan: '1850 CE – 1913 CE',
    title: 'Second Industrial Revolution & Global Age',
    subtitle: 'Electricity, telegraph & telephone, germ theory, steel, and women’s suffrage movements.',
    visualType: 'lightbulb-telegraph',
    video: {
      title: 'The Industrial Economy: Crash Course',
      channel: 'CrashCourse',
      youtubeId: 'r6tRp-zRUJs',
    },
    story:
      'In the late 19th century, the Bessemer process made steel cheap and abundant, electric grids lit up cities, and undersea telegraph cables shrank global communication from months to seconds. Meanwhile, Louis Pasteur and Robert Koch proved the germ theory of disease, and public schooling and suffrage movements expanded civic participation.',
    tip: 'Before the transatlantic telegraph cable (1866), a message from London to New York took ~10 days by ship; after 1866, it took minutes!',
    vocabulary: [
      { target: 'Bessemer Process', translation: '1856 method for mass-producing inexpensive steel from molten pig iron' },
      { target: 'Germ Theory of Disease', translation: 'Discovery by Pasteur and Koch that specific microorganisms cause infectious diseases' },
      { target: 'Telegraph', translation: 'Electrical communication system sending coded signals instantly along wires and ocean cables' },
      { target: 'Universal Suffrage', translation: 'Movement to extend the right to vote to all adult citizens regardless of gender or wealth' },
    ],
    timelineEvents: [
      { label: 'Bessemer process revolutionizes mass steel production', yearLabel: '1856 CE', order: 1 },
      { label: 'First permanent transatlantic telegraph cable completed', yearLabel: '1866 CE', order: 2 },
      { label: 'Louis Pasteur develops vaccines & proves germ theory', yearLabel: '1880s CE', order: 3 },
      { label: 'New Zealand (1893), Finland (1906) & Norway (1913) enact women’s suffrage', yearLabel: '1893–1913 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Public Health Director in a Growing City (1885 CE)',
      situation:
        'Cholera and typhoid outbreaks repeatedly strike neighborhoods where sewage seeps near drinking wells, and some doctors still blame "bad air" (miasma).',
      options: [
        {
          label: 'Apply Pasteur and Snow’s germ findings: build clean water filtration, separate sewer pipes, and sterilize surgical instruments',
          isBest: true,
          feedback:
            'Life-saving science! Clean water infrastructure, pasteurization, and antiseptic surgery doubled human life expectancy over the next century.',
        },
        {
          label: 'Burn sweet-smelling herbs in the streets to chase away "miasma"',
          isBest: false,
          feedback:
            'The miasma ("bad smell") theory missed the waterborne and microscopic bacteria actually causing cholera and infection.',
        },
        {
          label: 'Close all hospitals and ban soap',
          isBest: false,
          feedback:
            'Ignaz Semmelweis and Joseph Lister proved that handwashing and antiseptics dramatically cut hospital mortality.',
        },
      ],
    },
    quiz: {
      prompt: 'Which combination of breakthroughs defined the "Second Industrial Revolution" (1870–1914)?',
      options: [
        'Mass-produced steel, electrical power grids, telecommunications, chemical synthesis, and internal combustion',
        'Bronze swords, horse chariots, and papyrus scrolls',
        'Stone hand-axes and cave paintings',
        'Quantum computers and Mars rovers',
      ],
      answer: 'Mass-produced steel, electrical power grids, telecommunications, chemical synthesis, and internal combustion',
      explanation: 'Steel, electricity, synthetic chemistry, and telegraph/telephone networks created the modern interconnected industrial world.',
    },
  },
  {
    id: 'level-16',
    levelNumber: 16,
    eraSpan: '1914 CE – 1929 CE',
    title: 'World War I & The Interwar World',
    subtitle: 'Alliance systems, trench warfare, 1918 flu pandemic, and the League of Nations.',
    visualType: 'biplane-poppy',
    video: {
      title: 'How World War I Started: Crash Course World History #36',
      channel: 'CrashCourse',
      youtubeId: '_XPZQ0LAlR4',
    },
    story:
      'In June 1914, the assassination of Archduke Franz Ferdinand in Sarajevo triggered a domino effect of entangled alliances, plunging industrialized empires into World War I. Machine guns, heavy artillery, poison gas, tanks, and aircraft created devastating trench stalemate on the Western Front, Toppling four empires (Russian, Austro-Hungarian, Ottoman, and German) and redrawing the map of Europe and the Middle East.',
    tip: 'WWI was the first conflict where industrial mass production met modern weaponry, making defense (trenches + machine guns) far stronger than cavalry charges.',
    vocabulary: [
      { target: 'Entangled Alliances', translation: 'Mutual defense pacts (Triple Entente vs. Central Powers) that turned a regional crisis into a world war' },
      { target: 'Trench Warfare', translation: 'Fortified frontlines stretching 400+ miles from the Swiss Alps to the North Sea' },
      { target: 'Treaty of Versailles (1919)', translation: 'Peace treaty that ended WWI, redrew borders, and imposed heavy reparations on Germany' },
      { target: 'League of Nations', translation: 'First intergovernmental organization created in 1920 to resolve international disputes peacefully' },
    ],
    timelineEvents: [
      { label: 'Assassination in Sarajevo sparks World War I', yearLabel: 'June 1914', order: 1 },
      { label: 'Battles of Verdun and the Somme on the Western Front', yearLabel: '1916', order: 2 },
      { label: 'Armistice ends World War I fighting on November 11', yearLabel: '1918', order: 3 },
      { label: 'Treaty of Versailles signed & League of Nations founded', yearLabel: '1919–1920', order: 4 },
    ],
    decisionScenario: {
      role: 'Diplomat at the Paris Peace Conference (1919)',
      situation:
        'Four years of total war have devastated Europe. You want to prevent future diplomatic crises from spiraling into automatic mobilization and war.',
      options: [
        {
          label: 'Establish an international forum for collective security and arbitration, while warning that overly punitive economic terms could fuel future resentment',
          isBest: true,
          feedback:
            'Economist John Maynard Keynes made this exact warning in 1919 — severe economic instability in the 1920s–30s helped extremists rise to power.',
        },
        {
          label: 'Sign secret military treaties promising automatic war whenever any border dispute happens',
          isBest: false,
          feedback:
            'Secret rigid alliances and hair-trigger mobilization schedules were the exact trap that caused July 1914 to explode!',
        },
        {
          label: 'Abolish all diplomatic embassies worldwide',
          isBest: false,
          feedback:
            'Without diplomacy and communication channels, misunderstandings escalate even faster.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did fighting on the Western Front in World War I quickly turn into a four-year stalemate of trench warfare?',
      options: [
        'Industrial defensive firepower (machine guns, rapid-fire artillery, barbed wire) outpaced offensive mobility',
        'Soldiers only fought with medieval bows and shields',
        'Neither side had railroads to transport supplies',
        'All battles were fought solely at sea',
      ],
      answer: 'Industrial defensive firepower (machine guns, rapid-fire artillery, barbed wire) outpaced offensive mobility',
      explanation: 'Until combined-arms tactics, radios, and armored tanks matured late in the war, infantry advancing across No Man’s Land faced devastating firepower.',
    },
  },
  {
    id: 'level-17',
    levelNumber: 17,
    eraSpan: '1929 CE – 1945 CE',
    title: 'Great Depression, WWII & The United Nations',
    subtitle: 'Global economic crisis, rise of fascism, Allied victory, Bletchley Park, and founding of the UN.',
    visualType: 'radar-globe',
    video: {
      title: 'World War II: Crash Course World History #38',
      channel: 'CrashCourse',
      youtubeId: 'Q78COTwT7nE',
    },
    story:
      'The 1929 Wall Street Crash triggered the Great Depression, which totalitarian regimes in Germany, Italy, and Japan exploited to pursue aggressive expansion. World War II (1939–1945) became the largest conflict in human history. Allied cooperation, industrial mobilization, radar, penicillin, and Alan Turing’s Enigma codebreaking at Bletchley Park helped defeat the Axis powers, leading to the founding of the United Nations and the Universal Declaration of Human Rights.',
    tip: 'Alan Turing’s electromechanical "Bombe" and Colossus at Bletchley Park shortened WWII by an estimated 2 years and pioneered modern computing!',
    vocabulary: [
      { target: 'Great Depression', translation: 'Severe 1930s global economic downturn marked by bank failures and mass unemployment' },
      { target: 'Bletchley Park', translation: 'Allied codebreaking center where Alan Turing and team decrypted Axis Enigma ciphers' },
      { target: 'United Nations (1945)', translation: 'Global organization founded after WWII to prevent war and uphold international law' },
      { target: 'Universal Declaration of Human Rights (1948)', translation: 'Landmark UN charter affirming fundamental rights and dignity for all human beings' },
    ],
    timelineEvents: [
      { label: 'Wall Street Crash triggers the global Great Depression', yearLabel: '1929', order: 1 },
      { label: 'Invasion of Poland starts World War II in Europe', yearLabel: 'Sept 1939', order: 2 },
      { label: 'Stalingrad, Midway & El Alamein turn the tide of WWII', yearLabel: '1942–1943', order: 3 },
      { label: 'D-Day (1944), Allied victory & founding of the United Nations', yearLabel: '1944–1945', order: 4 },
    ],
    decisionScenario: {
      role: 'Allied Scientific Coordinator (1941)',
      situation:
        'U-boats using Enigma-encrypted radio messages are sinking vital supply ships, while wounded soldiers die from bacterial infections.',
      options: [
        {
          label: 'Scale up automated cryptanalysis at Bletchley Park, equip aircraft with cavity-magnetron radar, and mass-produce penicillin',
          isBest: true,
          feedback:
            'Historians call these the decisive scientific breakthroughs of the Allied war effort, saving millions of lives.',
        },
        {
          label: 'Rely only on carrier pigeons and herbal poultices',
          isBest: false,
          feedback:
            'WWII was a scientific and industrial war where radar, cryptography, and antibiotics proved decisive.',
        },
        {
          label: 'Use GPS satellites to track submarines',
          isBest: false,
          feedback:
            'The first artificial satellite (Sputnik) wasn’t launched until 1957, and GPS came in the 1970s–90s.',
        },
      ],
    },
    quiz: {
      prompt: 'What international institutions were established in 1944–1948 to prevent another global catastrophe like the Great Depression and World War II?',
      options: [
        'The United Nations, the Universal Declaration of Human Rights, and the Bretton Woods economic institutions',
        'The Hanseatic League and the Roman Senate',
        'The East India Company and the Silk Road Guild',
        'The Congress of Vienna and the Holy Alliance',
      ],
      answer: 'The United Nations, the Universal Declaration of Human Rights, and the Bretton Woods economic institutions',
      explanation: 'After 1945, nations built multilateral frameworks for diplomacy (UN), human rights (UDHR), and economic reconstruction (Marshall Plan, IMF, World Bank).',
    },
  },
  {
    id: 'level-18',
    levelNumber: 18,
    eraSpan: '1945 CE – 1975 CE',
    title: 'Decolonization, Cold War & The Space Race',
    subtitle: 'Independence across Asia & Africa, Civil Rights, Sputnik, and Apollo 11 on the Moon.',
    visualType: 'apollo-moon',
    video: {
      title: 'USA vs USSR Fight! The Cold War: Crash Course World History #39',
      channel: 'CrashCourse',
      youtubeId: 'y9HjvHZfCUI',
    },
    story:
      'After 1945, dozens of nations in Asia and Africa won independence from colonial rule, beginning with India in 1947. Meanwhile, the US and USSR locked into the Cold War — competing through proxy conflicts, nuclear deterrence, and the Space Race. From Sputnik (1957) and Yuri Gagarin (1961) to Apollo 11 landing Neil Armstrong and Buzz Aldrin on the Moon in July 1969, humanity stepped beyond Earth for the first time.',
    tip: 'The Apollo Guidance Computer that landed astronauts on the Moon in 1969 had only 4 KB of RAM and 72 KB of ROM — millions of times less than a smartphone!',
    vocabulary: [
      { target: 'Decolonization', translation: 'Post-1945 wave in which over 80 former colonies in Asia and Africa achieved independence' },
      { target: 'Deterrence (MAD)', translation: 'Cold War nuclear balance that prevented direct superpower war through mutual assured destruction' },
      { target: 'Sputnik 1 (1957)', translation: 'First artificial Earth satellite, launched by the Soviet Union in October 1957' },
      { target: 'Apollo 11 (1969)', translation: 'First crewed mission to land humans on the Moon on July 20, 1969' },
    ],
    timelineEvents: [
      { label: 'India gains independence through nonviolent movement', yearLabel: '1947', order: 1 },
      { label: 'Sputnik 1 launches the Space Age', yearLabel: '1957', order: 2 },
      { label: 'Yuri Gagarin becomes the first human in space', yearLabel: '1961', order: 3 },
      { label: 'Apollo 11 lands first humans on the Moon', yearLabel: 'July 1969', order: 4 },
    ],
    decisionScenario: {
      role: 'Flight Software Engineer on the Apollo Program (1968)',
      situation:
        'Just before lunar touchdown, the lander’s radar floods the guidance computer with extra tasks. If the computer crashes and reboots completely, the landing must be aborted.',
      options: [
        {
          label: 'Design priority-scheduled multitasking (like Margaret Hamilton’s team did) so the computer drops low-priority display tasks and keeps critical thruster control running',
          isBest: true,
          feedback:
            'Legendary engineering! When the 1202/1201 alarms triggered during Apollo 11’s descent, Margaret Hamilton’s priority-scheduling software saved the Moon landing.',
        },
        {
          label: 'Remove the guidance computer and eyeball the landing from 50,000 feet',
          isBest: false,
          feedback:
            'Orbital mechanics and lunar descent required real-time radar and inertial guidance calculations.',
        },
        {
          label: 'Use a vacuum-tube computer weighing 30 tons inside the Lunar Module',
          isBest: false,
          feedback:
            'Apollo pioneered silicon integrated circuits (microchips) to keep the computer compact (70 lbs) and low-power.',
        },
      ],
    },
    quiz: {
      prompt: 'Which two global historical processes reshaped the world map most dramatically between 1945 and 1975?',
      options: [
        'Decolonization across Asia and Africa and the US–Soviet Cold War / Space Race',
        'The Crusades and the Mongol conquests',
        'The Peloponnesian War and the Punic Wars',
        'The Bronze Age Collapse and the Ice Age',
      ],
      answer: 'Decolonization across Asia and Africa and the US–Soviet Cold War / Space Race',
      explanation: 'United Nations membership grew from 51 countries in 1945 to over 140 by 1975 as Asian and African nations gained sovereignty.',
    },
  },
  {
    id: 'level-19',
    levelNumber: 19,
    eraSpan: '1970 CE – 2000 CE',
    title: 'End of the Cold War & Birth of the Internet',
    subtitle: 'Microprocessors, personal computers, Fall of the Berlin Wall, and the World Wide Web.',
    visualType: 'berlin-web',
    video: {
      title: 'Globalization I – The Upside: Crash Course World History #41',
      channel: 'CrashCourse',
      youtubeId: '5SnR-e0S6Ic',
    },
    story:
      'The invention of the transistor (1947) and the microprocessor (1971) brought computing from giant rooms onto desks. In 1989—the same year peaceful revolutions toppled the Berlin Wall and ended the Cold War division of Europe—Tim Berners-Lee at CERN invented the World Wide Web (HTML, HTTP, and URLs) and made it royalty-free for everyone.',
    tip: '1989 was a remarkable pivot year: the Berlin Wall fell in November 1989, and Tim Berners-Lee wrote the proposal for the World Wide Web in March 1989!',
    vocabulary: [
      { target: 'Microprocessor (1971)', translation: 'Complete CPU on a single silicon chip (beginning with the Intel 4004)' },
      { target: 'TCP/IP (1983)', translation: 'Foundational communication protocols that united networks into the modern Internet' },
      { target: 'Fall of the Berlin Wall (1989)', translation: 'Peaceful opening of the Cold War border dividing East and West Berlin on Nov 9, 1989' },
      { target: 'World Wide Web (1989–91)', translation: 'System of hypertext documents (HTML/HTTP/URLs) invented by Tim Berners-Lee at CERN' },
    ],
    timelineEvents: [
      { label: 'First commercial single-chip microprocessor (Intel 4004)', yearLabel: '1971', order: 1 },
      { label: 'ARPANET switches to TCP/IP, creating the modern Internet', yearLabel: '1983', order: 2 },
      { label: 'Fall of the Berlin Wall & Tim Berners-Lee proposes the Web', yearLabel: '1989', order: 3 },
      { label: 'CERN releases the World Wide Web into the public domain', yearLabel: '1993', order: 4 },
    ],
    decisionScenario: {
      role: 'Tim Berners-Lee at CERN (1993)',
      situation:
        'You have created HTML, HTTP, and the first web browser/server. Some suggest charging a licensing fee every time someone creates a website or clicks a link.',
      options: [
        {
          label: 'Release the World Wide Web protocols into the public domain royalty-free so anyone can build websites on open standards',
          isBest: true,
          feedback:
            'Because CERN made the Web open and royalty-free in April 1993, the Web exploded from a handful of servers to billions of pages worldwide.',
        },
        {
          label: 'Charge $100 per hyperlink and lock the Web to one proprietary computer brand',
          isBest: false,
          feedback:
            'Proprietary walled networks like Gopher lost out precisely because the Web was open, universal, and free to implement.',
        },
        {
          label: 'Require every webpage to be mailed on floppy disks',
          isBest: false,
          feedback:
            'Hypertext over TCP/IP allowed instant cross-linking across servers worldwide.',
        },
      ],
    },
    quiz: {
      prompt: 'What is the difference between the Internet and the World Wide Web?',
      options: [
        'The Internet is the global network of connected computers (TCP/IP), while the Web is the system of linked webpages (HTML/HTTP) running on top of it',
        'They were both invented in 1850 by Charles Babbage',
        'The Web is made of physical copper cables and the Internet is a single web browser',
        'There is no difference; both were created in 2007',
      ],
      answer: 'The Internet is the global network of connected computers (TCP/IP), while the Web is the system of linked webpages (HTML/HTTP) running on top of it',
      explanation: 'ARPANET and TCP/IP (1969–1983) created the underlying network infrastructure; Tim Berners-Lee created the Web (1989–1991) as an information layer on top.',
    },
  },
  {
    id: 'level-20',
    levelNumber: 20,
    eraSpan: '2000 CE – Present',
    title: 'The 21st Century: Smartphones, AI & Clean Energy',
    subtitle: 'Human Genome Project, mobile computing, CRISPR, renewable transition, and AI.',
    visualType: 'ai-future-earth',
    video: {
      title: 'The 21st Century & Our Connected World',
      channel: 'CrashCourse History of Science',
      youtubeId: 's7EpT4GYX9M',
    },
    story:
      'In the first quarter of the 21st century, humanity sequenced the Human Genome (2003), placed supercomputers in over 6 billion pockets via smartphones, captured the first images of black holes and the early universe with the James Webb Space Telescope, developed mRNA vaccines and CRISPR gene editing, drastically reduced solar and wind energy costs, and entered the era of large-scale Artificial Intelligence.',
    tip: 'Solar photovoltaic power costs have dropped by ~90% since 2010, making renewable energy the fastest-growing power source in history.',
    vocabulary: [
      { target: 'Human Genome Project (2003)', translation: 'International scientific effort that mapped all ~3 billion base pairs of human DNA' },
      { target: 'CRISPR-Cas9', translation: 'Precision gene-editing technology adapted from bacterial immune defenses (Nobel Prize 2020)' },
      { target: 'James Webb Space Telescope', translation: 'Infrared space observatory launched in 2021 studying the earliest galaxies and exoplanets' },
      { target: 'Transformer Neural Networks', translation: 'Deep learning architecture (2017) powering modern generative AI and language models' },
    ],
    timelineEvents: [
      { label: 'Human Genome Project completed', yearLabel: '2003', order: 1 },
      { label: 'Modern touchscreen smartphone era begins', yearLabel: '2007', order: 2 },
      { label: 'Paris Climate Agreement & LIGO detects gravitational waves', yearLabel: '2015', order: 3 },
      { label: 'James Webb Space Telescope & Generative AI breakthroughs', yearLabel: '2021–Present', order: 4 },
    ],
    decisionScenario: {
      role: '21st-Century Global Systems Planner (Today)',
      situation:
        'Global demand for computing, healthcare, and clean electricity is rising while humanity works to reduce carbon emissions and protect biodiversity.',
      options: [
        {
          label: 'Combine renewable energy + grid storage, open scientific collaboration, and ethical AI governance',
          isBest: true,
          feedback:
            'Just like every major leap in history — from agriculture and printing to public health and the open Web — combining clean technology with wise institutions is key.',
        },
        {
          label: 'Shut down all scientific research and international cooperation',
          isBest: false,
          feedback:
            'History shows that global challenges (pandemics, climate, energy) require shared science and cooperation.',
        },
        {
          label: 'Replace all clean water systems with coal furnaces',
          isBest: false,
          feedback:
            'Clean water and clean energy are foundational pillars of modern human wellbeing.',
        },
      ],
    },
    quiz: {
      prompt: 'Which 21st-century breakthrough adapted a bacterial immune defense into a precision tool for editing DNA?',
      options: [
        'CRISPR-Cas9 gene editing',
        'The Bessemer steel process',
        'The astrolabe',
        'The spinning jenny',
      ],
      answer: 'CRISPR-Cas9 gene editing',
      explanation: 'Emmanuelle Charpentier and Jennifer Doudna received the 2020 Nobel Prize in Chemistry for developing CRISPR-Cas9 genome editing.',
    },
  },
  {
    id: 'level-21',
    levelNumber: 21,
    eraSpan: '250 CE – 1532 CE',
    title: 'Civilizations of the Americas: Maya, Aztec & Inca',
    subtitle: 'Maya astronomy and zero, Tenochtitlan’s chinampas, and the 40,000-km Inca road system.',
    visualType: 'americas-pyramid',
    video: {
      title: 'The Maya, Aztec, and Inca Civilizations',
      channel: 'CrashCourse World History',
      youtubeId: 'Q6eBJjdca14',
    },
    story:
      'Long before transatlantic contact, the Americas produced complex urban civilizations. Classic Maya city-states (250–900 CE) independently invented positional zero, a full phonetic-hieroglyphic script, and astronomical calendars of remarkable accuracy. In central Mexico, the Aztecs founded Tenochtitlan (1325) on an island in Lake Texcoco, feeding over 200,000 residents via floating garden plots called chinampas. High in the Andes, the Inca Empire (Tawantinsuyu) linked 4,000 km of mountain terrain with the Qhapaq Ñan road network, suspension bridges, terraced farms, and knotted-cord quipu records.',
    tip: 'Maya mathematicians independently invented the concept of zero centuries before it spread to Europe.',
    vocabulary: [
      { target: 'Maya Zero & Hieroglyphs', translation: 'Independent invention of positional zero and full script in Mesoamerica' },
      { target: 'Tenochtitlan (1325)', translation: 'Aztec island capital on Lake Texcoco with over 200,000 inhabitants' },
      { target: 'Chinampas', translation: 'High-yield artificial agricultural islands built in shallow Mesoamerican lakes' },
      { target: 'Qhapaq Ñan & Quipu', translation: 'Inca 40,000-km Andean royal highway and knotted-cord accounting system' },
    ],
    timelineEvents: [
      { label: 'Classic Maya city-states flourish (Tikal, Palenque, Copán)', yearLabel: '250–900 CE', order: 1 },
      { label: 'Founding of Aztec capital Tenochtitlan on Lake Texcoco', yearLabel: '1325 CE', order: 2 },
      { label: 'Pachacuti expands the Inca Empire (Tawantinsuyu) from Cusco', yearLabel: '1438 CE', order: 3 },
      { label: 'Peak of Inca Qhapaq Ñan road network across the Andes', yearLabel: '1500 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Engineer of Tenochtitlan (c. 1450)',
      situation:
        'Your island capital in Lake Texcoco is growing past 150,000 people. Dry farmland is scarce, and seasonal flooding threatens the city’s food supply.',
      options: [
        {
          label: 'Construct woven-reed chinampa garden islands anchored by willow trees, paired with dikes and freshwater aqueducts',
          isBest: true,
          feedback:
            'Chinampas drew moisture and nutrients directly from the lake, yielding up to seven harvests per year and sustaining one of the largest cities on Earth.',
        },
        {
          label: 'Abandon the lake basin and import all food from 1,000 km away by foot',
          isBest: false,
          feedback:
            'Without draft animals, long-distance bulk grain transport by foot was impractical compared to intensive chinampa agriculture.',
        },
        {
          label: 'Drain the entire lake immediately without irrigation canals',
          isBest: false,
          feedback:
            'The lake system provided both canoe transport and continuous subirrigation for crops.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Inca Empire (Tawantinsuyu) record census data, tribute, and storehouse inventories across the Andes?',
      options: [
        'Using knotted, color-coded cords called quipus carried along the Qhapaq Ñan road system',
        'By printing books on movable iron type',
        'By carving cuneiform onto baked clay cylinders',
        'Using alphabetical scrolls made from Nile papyrus',
      ],
      answer: 'Using knotted, color-coded cords called quipus carried along the Qhapaq Ñan road system',
      explanation: 'Quipu specialists (quipucamayocs) encoded base-10 numerical and administrative data in the type, color, and position of knots.',
    },
  },
  {
    id: 'level-22',
    levelNumber: 22,
    eraSpan: '300 CE – 1600 CE',
    title: 'African Kingdoms, Timbuktu & Indian Ocean Trade',
    subtitle: 'Axum, trans-Saharan gold-salt caravans, Mansa Musa, Timbuktu’s libraries, and Great Zimbabwe.',
    visualType: 'africa-caravan',
    video: {
      title: 'Mansa Musa and Islam in Africa',
      channel: 'CrashCourse World History',
      youtubeId: 'jvnU0v6hcUo',
    },
    story:
      'Africa’s medieval kingdoms sat at the crossroads of global commerce. In the northeast, Axum minted gold coins and linked Roman Red Sea trade to India. Across West Africa’s Sahel, camel caravans exchanged Saharan rock salt for West African gold, powering the empires of Ghana, Mali, and Songhai. Under Mansa Musa (r. 1312–1337), Mali became the world’s largest gold producer and turned Timbuktu into a renowned university and manuscript center. Meanwhile, along the Swahili Coast and inland at Great Zimbabwe, stone cities connected southern African gold with Indian Ocean monsoon merchants.',
    tip: 'Timbuktu’s libraries preserved hundreds of thousands of manuscripts on astronomy, mathematics, law, and medicine.',
    vocabulary: [
      { target: 'Trans-Saharan Gold-Salt Trade', translation: 'Caravan network trading Saharan salt slabs for West African gold' },
      { target: 'Mansa Musa (r. 1312–1337)', translation: 'Ruler of the Mali Empire whose patronage elevated Timbuktu' },
      { target: 'Sankore Madrasa (Timbuktu)', translation: 'Major West African center of Islamic scholarship and manuscript preservation' },
      { target: 'Great Zimbabwe', translation: 'Monumental mortarless granite capital linking southern African gold to the Swahili Coast' },
    ],
    timelineEvents: [
      { label: 'Kingdom of Axum mints gold coins and erects giant stelae', yearLabel: 'c. 300 CE', order: 1 },
      { label: 'Sundiata Keita founds the Mali Empire in West Africa', yearLabel: 'c. 1235 CE', order: 2 },
      { label: 'Great Enclosure constructed at Great Zimbabwe', yearLabel: 'c. 1250–1350 CE', order: 3 },
      { label: 'Mansa Musa’s pilgrimage to Mecca & expansion of Timbuktu', yearLabel: '1324 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Scholar & Governor in Timbuktu (1330)',
      situation:
        'Caravans arrive daily where the Niger River meets the Sahara. Mansa Musa asks how best to invest the empire’s gold revenues to give Timbuktu lasting influence.',
      options: [
        {
          label: 'Endow mosques, universities (like Sankore), and manuscript ateliers to attract scholars and merchants from across the Islamic world',
          isBest: true,
          feedback:
            'Books became one of Timbuktu’s most prized trade goods, turning the city into an enduring beacon of African scholarship.',
        },
        {
          label: 'Close the markets to foreign caravans and ban book copying',
          isBest: false,
          feedback:
            'Timbuktu thrived precisely because it connected trans-Saharan and Niger River trade with open scholarship.',
        },
        {
          label: 'Sink all gold bullion into the desert sand',
          isBest: false,
          feedback:
            'Investing in architecture, education, and trade networks created centuries of prosperity.',
        },
      ],
    },
    quiz: {
      prompt: 'Which two commodities formed the economic backbone of the medieval trans-Saharan caravan routes?',
      options: [
        'Saharan rock salt and West African gold',
        'Baltic amber and Norwegian timber',
        'English wool and New World potatoes',
        'Coal and synthetic rubber',
      ],
      answer: 'Saharan rock salt and West African gold',
      explanation: 'Salt from desert mines like Taghaza was essential for life in the savanna and was traded for gold from West African mines.',
    },
  },
  {
    id: 'level-23',
    levelNumber: 23,
    eraSpan: '618 CE – 1644 CE',
    title: 'East Asian Dynasties: Tang, Song & Ming Innovations',
    subtitle: 'Printing, gunpowder, the magnetic compass, paper money, meritocratic exams, and Zheng He.',
    visualType: 'east-asia-pagoda',
    video: {
      title: '2,000 Years of Chinese History',
      channel: 'CrashCourse World History',
      youtubeId: 'ylWORyToTo4',
    },
    story:
      'During Europe’s Middle Ages, East Asia led the world in urbanization and technology. Tang Dynasty Chang’an was a cosmopolitan metropolis of a million people and produced the world’s earliest dated printed book (the Diamond Sutra, 868 CE). The Song Dynasty (960–1279) pioneered ceramic movable type (Bi Sheng, c. 1040), marine compasses, the first government paper money (Jiaozi), and expanded civil service examinations that selected officials by merit. Later, the Ming Dynasty built the Forbidden City and sent Admiral Zheng He on seven Indian Ocean treasure voyages (1405–1433).',
    tip: 'The Four Great Inventions of ancient and medieval China — papermaking, printing, gunpowder, and the compass — reshaped global history when they spread across Eurasia.',
    vocabulary: [
      { target: 'Four Great Inventions', translation: 'Papermaking, printing, gunpowder, and the magnetic compass' },
      { target: 'Imperial Civil Service Exam', translation: 'Written meritocratic exams selecting state officials on scholarly ability' },
      { target: 'Jiaozi (Song Paper Currency)', translation: 'World’s first state-backed paper money issued during the Song Dynasty' },
      { target: 'Zheng He (1405–1433)', translation: 'Ming admiral who commanded seven diplomatic treasure fleets across the Indian Ocean' },
    ],
    timelineEvents: [
      { label: 'Diamond Sutra printed with woodblocks in Tang China', yearLabel: '868 CE', order: 1 },
      { label: 'Song Dynasty issues world’s first state paper money (Jiaozi)', yearLabel: '1024 CE', order: 2 },
      { label: 'Bi Sheng invents ceramic movable-type printing', yearLabel: 'c. 1040 CE', order: 3 },
      { label: 'Admiral Zheng He launches the first Ming treasure voyage', yearLabel: '1405 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Song Dynasty Finance Minister (1024)',
      situation:
        'Rapidly growing trade in Sichuan and across the Grand Canal requires merchants to haul heavy strings of iron and copper coins over long distances.',
      options: [
        {
          label: 'Issue state-regulated paper notes (Jiaozi) backed by government reserves to make commerce lighter and faster',
          isBest: true,
          feedback:
            'Song China’s Jiaozi became the world’s first government-issued paper currency, fueling an unprecedented commercial boom.',
        },
        {
          label: 'Outlaw all long-distance trade and force merchants to barter only in boulders',
          isBest: false,
          feedback:
            'Heavy coins were already a bottleneck; paper currency solved the weight problem.',
        },
        {
          label: 'Abolish the civil service examination and close all canals',
          isBest: false,
          feedback:
            'The Grand Canal and meritocratic administration were pillars of Song prosperity.',
        },
      ],
    },
    quiz: {
      prompt: 'What was the main purpose of the Imperial Civil Service Examination system expanded under the Tang and Song dynasties?',
      options: [
        'To select government officials based on written academic merit rather than aristocratic birth alone',
        'To train knights for feudal jousting tournaments',
        'To restrict literacy to foreign merchants only',
        'To replace written laws with trial by combat',
      ],
      answer: 'To select government officials based on written academic merit rather than aristocratic birth alone',
      explanation: 'The examination system created a literate scholar-official class (literati) and promoted administrative continuity for over a millennium.',
    },
  },
  {
    id: 'level-24',
    levelNumber: 24,
    eraSpan: '1796 CE – 1980 CE',
    title: 'The Medical Revolution: Vaccines, Germ Theory & Antibiotics',
    subtitle: 'Jenner, John Snow, Pasteur, Lister, Fleming’s penicillin, and doubling human life expectancy.',
    visualType: 'medicine-helix',
    video: {
      title: 'Disease! Crash Course World History',
      channel: 'CrashCourse World History',
      youtubeId: '1PLBmUVYYeg',
    },
    story:
      'For most of human history, infectious diseases killed nearly half of all children before adulthood. That changed with a series of scientific breakthroughs: Edward Jenner’s smallpox vaccine (1796), John Snow’s 1854 cholera map proving waterborne transmission, Louis Pasteur and Robert Koch’s germ theory of disease, Joseph Lister’s antiseptic surgery, and Alexander Fleming’s discovery of penicillin (1928, mass-produced in the 1940s). In 1980, the World Health Organization declared smallpox — a plague that had killed hundreds of millions — 100% eradicated.',
    tip: 'Clean drinking water, sanitation, vaccines, and antibiotics more than doubled global average life expectancy from ~31 years in 1900 to over 72 years today.',
    vocabulary: [
      { target: 'Edward Jenner (1796)', translation: 'Demonstrated the first vaccine using cowpox to prevent smallpox' },
      { target: 'John Snow (1854)', translation: 'Founded modern epidemiology by mapping London’s Broad Street cholera outbreak' },
      { target: 'Germ Theory (Pasteur & Koch)', translation: 'Proof that specific microscopic pathogens cause specific infectious diseases' },
      { target: 'Penicillin (1928 / 1940s)', translation: 'First mass-produced antibiotic, discovered by Fleming and scaled by Florey & Chain' },
    ],
    timelineEvents: [
      { label: 'Edward Jenner develops the first smallpox vaccine', yearLabel: '1796', order: 1 },
      { label: 'John Snow maps the Broad Street cholera outbreak in London', yearLabel: '1854', order: 2 },
      { label: 'Pasteur & Koch establish Germ Theory; Lister introduces antiseptics', yearLabel: '1860s–1880s', order: 3 },
      { label: 'Fleming discovers penicillin (1928) & WHO eradicates smallpox (1980)', yearLabel: '1928–1980', order: 4 },
    ],
    decisionScenario: {
      role: 'Dr. John Snow in Soho, London (September 1854)',
      situation:
        'A deadly cholera outbreak has struck Soho. Most authorities blame "miasma" (foul air), but you suspect contaminated drinking water.',
      options: [
        {
          label: 'Plot every cholera case on a street map, trace the cluster to the Broad Street water pump, and convince officials to remove the pump handle',
          isBest: true,
          feedback:
            'Snow’s voronoi-like dot map proved cholera was waterborne, founding modern epidemiology and inspiring London’s modern sewer system.',
        },
        {
          label: 'Fire cannons in the streets to disperse the "bad air" while leaving the water pump open',
          isBest: false,
          feedback:
            'Miasma theory missed the actual pathogen (Vibrio cholerae) spreading through sewage-contaminated water.',
        },
        {
          label: 'Refuse to collect data or interview surviving households',
          isBest: false,
          feedback:
            'Careful case mapping — including outliers like brewery workers who drank beer instead of pump water — solved the mystery.',
        },
      ],
    },
    quiz: {
      prompt: 'What historic milestone did the World Health Organization certify in 1980 as a result of global vaccination?',
      options: [
        'The complete global eradication of smallpox',
        'The invention of the first X-ray machine',
        'The construction of the first Roman aqueduct',
        'The discovery of the circulation of blood by William Harvey',
      ],
      answer: 'The complete global eradication of smallpox',
      explanation: 'Smallpox remains the first human infectious disease to be completely eradicated worldwide through coordinated vaccination.',
    },
  },
  {
    id: 'level-25',
    levelNumber: 25,
    eraSpan: 'c. 1600 BCE – 100 CE',
    title: 'Ancient Phoenicia, Carthage & Mediterranean Networks',
    subtitle: 'The phonetic alphabet, Tyrian purple dye, maritime colonies, and Hannibal’s Alpine campaign.',
    visualType: 'colombian-ships',
    video: {
      title: 'The Phoenicians & Ancient Mediterranean Trade',
      channel: 'CrashCourse World History',
      youtubeId: 'Z3Wvw6BivVI',
    },
    story:
      'From coastal city-states in modern Lebanon — Tyre, Sidon, and Byblos — Phoenician sailors built the Mediterranean’s first pan-basin trading network. Instead of memorizing thousands of cuneiform or hieroglyphic signs, Phoenician merchants simplified writing into a 22-letter phonetic alphabet (~1050 BCE), the direct ancestor of Greek, Latin, Arabic, Hebrew, and Cyrillic scripts. Their North African colony of Carthage grew into a maritime superpower that dueled Rome in the Punic Wars.',
    tip: 'The English word "Bible" comes from the Phoenician port of Byblos, which exported Egyptian papyrus scrolls across the Greek world.',
    vocabulary: [
      { target: 'Phoenician Alphabet (c. 1050 BCE)', translation: '22-consonant phonetic script that democratized literacy and inspired Greek & Latin letters' },
      { target: 'Tyrian Purple', translation: 'Prized royal dye extracted from thousands of murex sea snails along the Levantine coast' },
      { target: 'Carthage (founded c. 814 BCE)', translation: 'Phoenician colony in modern Tunisia with a famed circular naval harbor (cothon)' },
      { target: 'Hannibal Barca (218 BCE)', translation: 'Carthaginian general who crossed the Alps with war elephants and won at Cannae' },
    ],
    timelineEvents: [
      { label: 'Phoenician city-states standardize the 22-letter phonetic alphabet', yearLabel: 'c. 1050 BCE', order: 1 },
      { label: 'Phoenician settlers from Tyre found Carthage in North Africa', yearLabel: 'c. 814 BCE', order: 2 },
      { label: 'Hannibal crosses the Alps in the Second Punic War (Battle of Cannae)', yearLabel: '218–216 BCE', order: 3 },
      { label: 'Rome defeats Carthage in the Third Punic War and reorganizes the province of Africa', yearLabel: '146 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Merchant Scribe in Byblos (c. 1000 BCE)',
      situation:
        'Your ships trade cedar timber, glass, wine, and silver across dozens of ports from Cyprus to Spain. Traditional cuneiform requires years of palace schooling, slowing down cargo contracts.',
      options: [
        {
          label: 'Use a compact 22-sign phonetic alphabet where each symbol represents a single spoken sound so any sailor or merchant can read and write',
          isBest: true,
          feedback:
            'The Phoenician phonetic alphabet was so fast to learn that Greeks, Etruscans, Romans, and Aramaic scribes adapted it across three continents.',
        },
        {
          label: 'Invent 10,000 new secret pictograms that only one priest can read',
          isBest: false,
          feedback:
            'Overly complex scripts restricted literacy to tiny palace elites and slowed commercial record-keeping.',
        },
        {
          label: 'Refuse to keep any written cargo manifests at all',
          isBest: false,
          feedback:
            'Long-distance maritime credit and partnerships required reliable written contracts.',
        },
      ],
    },
    quiz: {
      prompt: 'What was Ancient Phoenicia’s most enduring contribution to world civilization?',
      options: [
        'A 22-letter phonetic alphabet that became the ancestor of Greek, Latin, Arabic, and modern European alphabets',
        'The invention of the steam locomotive',
        'The construction of the Great Wall of China',
        'The discovery of Antarctica',
      ],
      answer: 'A 22-letter phonetic alphabet that became the ancestor of Greek, Latin, Arabic, and modern European alphabets',
      explanation: 'By mapping symbols to individual phonemes rather than whole words or syllables, the Phoenician script made literacy vastly easier to acquire.',
    },
  },
  {
    id: 'level-26',
    levelNumber: 26,
    eraSpan: '550 BCE – 651 CE',
    title: 'The Persian Empires: Achaemenids, Royal Road & Cyrus Cylinder',
    subtitle: 'Cyrus the Great, Darius I, the 2,700 km postal highway, qanats, and cultural tolerance.',
    visualType: 'africa-caravan',
    video: {
      title: 'The Persians & The Greeks',
      channel: 'CrashCourse World History',
      youtubeId: 'Q-mkVSasZIM',
    },
    story:
      'Founded by Cyrus the Great in 550 BCE, the Achaemenid Persian Empire united the Near East from Egypt and the Aegean to the Indus River. Rather than erasing local customs, Persian kings governed through regional satraps, respected local religions and languages (recorded on the Cyrus Cylinder), built underground qanat aqueducts across arid plateaus, and connected Susa to Sardis with the 2,700 km Royal Road — where mounted couriers could cross the empire in seven days.',
    tip: 'Herodotus praised the Persian Royal Road couriers with the famous line: "Neither snow nor rain nor heat nor gloom of night stays these couriers from the swift completion of their appointed rounds."',
    vocabulary: [
      { target: 'Cyrus Cylinder (539 BCE)', translation: 'Babylonian clay cylinder recording Cyrus the Great’s restoration of temples and displaced peoples' },
      { target: 'Royal Road', translation: '2,700 km highway with 111 relay stations enabling 7-day imperial communication' },
      { target: 'Qanat System', translation: 'Gravity-fed underground channels bringing mountain groundwater to arid plains without evaporation' },
      { target: 'Persepolis', translation: 'Ceremonial capital begun by Darius I (~518 BCE) showcasing reliefs of delegates from 23 subject nations' },
    ],
    timelineEvents: [
      { label: 'Cyrus the Great unites Media and Persia and issues the Cyrus Cylinder in Babylon', yearLabel: '550–539 BCE', order: 1 },
      { label: 'Darius I organizes satrapies, gold Daric coinage, Persepolis, and the Royal Road', yearLabel: '522–486 BCE', order: 2 },
      { label: 'Parthian Empire revives Iranian rule and silk trade with Han China', yearLabel: '247 BCE – 224 CE', order: 3 },
      { label: 'Sasanian Empire flourishes as a center of astronomy, chess (chatrang), and translation at Gundeshapur', yearLabel: '224–651 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Imperial Advisor to Cyrus the Great & Darius I (c. 520 BCE)',
      situation:
        'Your empire spans dozens of languages, religions, and climates from the Nile to the Indus. How do you keep such a diverse realm stable and prosperous?',
      options: [
        {
          label: 'Respect local laws and temples, appoint regional satraps with royal inspectors, standardize coinage, and build the Royal Road relay network',
          isBest: true,
          feedback:
            'Achaemenid administrative tolerance and infrastructure created two centuries of stability across the largest empire the ancient world had seen.',
        },
        {
          label: 'Outlaw every local language and burn all regional farms',
          isBest: false,
          feedback:
            'Harsh cultural suppression in earlier empires (like Assyria) provoked constant rebellions.',
        },
        {
          label: 'Destroy all roads so messengers take six months to walk between provinces',
          isBest: false,
          feedback:
            'Fast communication along the Royal Road was essential for coordinating governance across 5 million square kilometers.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Persian qanat engineering system allow cities and farms to thrive across arid Iranian plateaus?',
      options: [
        'Gently sloping underground tunnels tapped mountain aquifers and carried water for kilometers without evaporating in the desert sun',
        'Giant coal-powered desalination factories pumped seawater uphill',
        'Farmers waited for once-a-decade hurricanes',
        'All water was imported in glass bottles from Rome',
      ],
      answer: 'Gently sloping underground tunnels tapped mountain aquifers and carried water for kilometers without evaporating in the desert sun',
      explanation: 'Persian qanats are a masterpiece of sustainable hydraulic engineering, many of which still carry water today after more than 2,500 years.',
    },
  },
  {
    id: 'level-27',
    levelNumber: 27,
    eraSpan: '2600 BCE – 1600 CE',
    title: 'South Asian Civilizations: Indus, Maurya, Gupta & Mughal',
    subtitle: 'Harappan urban sanitation, Ashoka’s Edicts, the decimal zero, and global textile trade.',
    visualType: 'americas-pyramid',
    video: {
      title: 'Buddha and Ashoka: Ancient India',
      channel: 'CrashCourse World History',
      youtubeId: '8Nn5uqE3C9w',
    },
    story:
      'South Asia’s urban story began in the Indus Valley (Harappa and Mohenjo-daro, c. 2600 BCE), where cities featured grid streets, standardized weights, and covered brick drains in almost every home. In the 3rd century BCE, Emperor Ashoka of the Maurya Empire renounced conquest after the Kalinga war and carved edicts of non-violence (ahimsa), hospitals, and religious tolerance onto stone pillars. Later, Gupta mathematicians formalized the decimal place-value system and the number zero (0), and Aryabhata calculated Earth’s rotation and solar eclipses.',
    tip: 'The numerals 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 are called "Hindu-Arabic numerals" because Indian mathematicians invented the base-10 place-value system with zero before Arab scholars transmitted it to Europe.',
    vocabulary: [
      { target: 'Mohenjo-daro & Harappa', translation: 'Bronze Age Indus Valley cities with covered drainage systems and the Great Bath (c. 2500 BCE)' },
      { target: 'Edicts of Ashoka (c. 250 BCE)', translation: 'Rock and pillar inscriptions promoting moral welfare, medical care, and religious tolerance' },
      { target: 'Shunya (Zero) & Decimal System', translation: 'Indian mathematical breakthrough (Aryabhata & Brahmagupta) enabling modern arithmetic and computing' },
      { target: 'Nalanda University', translation: 'Renowned monastic university in Bihar (5th–12th century CE) attracting scholars from across Asia' },
    ],
    timelineEvents: [
      { label: 'Indus Valley cities (Mohenjo-daro & Harappa) build grid streets and urban sanitation', yearLabel: 'c. 2600–1900 BCE', order: 1 },
      { label: 'Emperor Ashoka of the Maurya Empire erects the Pillar Edicts across South Asia', yearLabel: 'c. 268–232 BCE', order: 2 },
      { label: 'Gupta Era mathematicians (Aryabhata & Brahmagupta) formalize zero and decimal place value', yearLabel: '499–628 CE', order: 3 },
      { label: 'Chola maritime trade & Mughal architectural synthesis (Taj Mahal completed)', yearLabel: '1000–1653 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Mathematician & Astronomer at Nalanda / Ujjain (c. 500 CE)',
      situation:
        'Merchants and astronomers struggle with clumsy numeral systems (like Roman numerals) where multiplying large numbers requires dozens of symbols and no placeholder for "nothing."',
      options: [
        {
          label: 'Use nine digits plus a dedicated symbol for Zero (0) in a base-10 positional system where a digit’s place determines its power of ten',
          isBest: true,
          feedback:
            'The Indian decimal positional system with zero revolutionized mathematics, accounting, astronomy, and eventually binary/digital computing.',
        },
        {
          label: 'Invent a new letter for every number up to one million',
          isBest: false,
          feedback:
            'Non-positional numeral systems make arithmetic and algebra painfully slow.',
        },
        {
          label: 'Ban numbers larger than ten',
          isBest: false,
          feedback:
            'Indian astronomers routinely calculated cosmic cycles and planetary orbits requiring huge numbers.',
        },
      ],
    },
    quiz: {
      prompt: 'Why was the Gupta-era formalization of Zero (0) and the base-10 positional system such a turning point in world history?',
      options: [
        'It allowed any number of any size to be written and calculated efficiently with just ten symbols (0–9)',
        'It replaced the need for alphabets in poetry',
        'It was only usable for counting sheep up to five',
        'It was invented in 1995 for calculators',
      ],
      answer: 'It allowed any number of any size to be written and calculated efficiently with just ten symbols (0–9)',
      explanation: 'Brahmagupta’s rules for arithmetic with zero (628 CE) and Indian positional notation laid the foundation for modern algebra, calculus, and computer science.',
    },
  },
  {
    id: 'level-28',
    levelNumber: 28,
    eraSpan: 'c. 1500 BCE – 1500 CE',
    title: 'Southeast Asia & Polynesian Wayfinding',
    subtitle: 'Angkor Wat’s hydraulic city, Srivijaya’s spice straits, and double-hulled canoe navigation across the Pacific.',
    visualType: 'east-asia-pagoda',
    video: {
      title: 'The Polynesians & Pacific Wayfinding',
      channel: 'TED-Ed History',
      youtubeId: 'm8bDCaPhOek',
    },
    story:
      'While continental empires built roads, Austronesian and Polynesian wayfinders accomplished the greatest oceanic feat in human history: settling the vast Pacific Triangle from Hawaii to Rapa Nui (Easter Island) and Aotearoa (New Zealand) using double-hulled outrigger canoes and star compasses, reading ocean swells, cloud reflections, and bird flight paths without magnetic instruments. Meanwhile in Southeast Asia, the Khmer Empire engineered gigantic water reservoirs (barays) around Angkor, and maritime Srivijaya and Majapahit linked the Indian and Pacific oceans.',
    tip: 'Polynesian voyagers brought sweet potatoes (kumara) from South America back across the Pacific centuries before European ships entered the ocean.',
    vocabulary: [
      { target: 'Polynesian Star Compass', translation: 'Mental horizon map using rising/setting stars, ocean swells, and seabirds to navigate thousands of miles' },
      { target: 'Double-Hulled Voyaging Canoe', translation: 'Catamaran-style vessel capable of carrying families, plants, and water across open ocean' },
      { target: 'Angkor Wat & Barays (Khmer Empire)', translation: 'Vast temple complex and hydraulic reservoir network in Cambodia (9th–15th century CE)' },
      { target: 'Srivijaya Maritime Empire', translation: 'Sumatran thalassocracy controlling the Strait of Malacca between India and China (7th–13th century)' },
    ],
    timelineEvents: [
      { label: 'Lapita / Austronesian voyagers reach Fiji, Tonga, and Samoa', yearLabel: 'c. 1000 BCE', order: 1 },
      { label: 'Srivijaya rises as the maritime crossroads of the Strait of Malacca', yearLabel: 'c. 650 CE', order: 2 },
      { label: 'Khmer Empire constructs Angkor Wat and massive hydraulic reservoirs (barays)', yearLabel: '1113–1150 CE', order: 3 },
      { label: 'Polynesian wayfinders complete settlement of Hawaii, Rapa Nui, and Aotearoa (New Zealand)', yearLabel: 'c. 900–1300 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Master Wayfinder (Tupaia’s Tradition) on a Pacific Voyaging Canoe (c. 1100 CE)',
      situation:
        'You are 1,500 miles from the nearest continent in open ocean. Clouds cover the sun at midday. How do you hold your course toward a distant island group?',
      options: [
        {
          label: 'Feel the angle of prevailing ocean swells against the twin hulls by day, track rising/setting star houses at night, and watch for land-roosting birds and lagoon-tinted clouds',
          isBest: true,
          feedback:
            'Polynesian wayfinding combined astronomy, oceanography, and ecology to locate islands across 10 million square miles of ocean.',
        },
        {
          label: 'Chop off the outrigger hull and drift randomly with your eyes closed',
          isBest: false,
          feedback:
            'Pacific settlement was intentional, repeatable two-way navigation — not accidental drifting.',
        },
        {
          label: 'Wait for a telegraph cable to be laid across the ocean floor',
          isBest: false,
          feedback:
            'Submarine telegraph cables were not laid until the mid-19th century.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Khmer Empire sustain a population of nearly one million people around Angkor in seasonal monsoon climates?',
      options: [
        'By engineering a vast hydraulic network of canals, dikes, and massive reservoirs (barays) to store monsoon water for dry-season rice harvests',
        'By importing all food by airplane',
        'By building cities entirely on floating icebergs',
        'By outlawing agriculture',
      ],
      answer: 'By engineering a vast hydraulic network of canals, dikes, and massive reservoirs (barays) to store monsoon water for dry-season rice harvests',
      explanation: 'Laser scanning (LiDAR) of Angkor revealed one of the largest pre-industrial water-management systems on Earth.',
    },
  },
  {
    id: 'level-29',
    levelNumber: 29,
    eraSpan: '330 – 1453 CE',
    title: 'The Byzantine Empire, Justinian’s Code & Orthodox Crossroads',
    subtitle: 'Constantinople’s triple walls, Corpus Juris Civilis, Hagia Sophia, and the Cyrillic script.',
    visualType: 'renaissance-press',
    video: {
      title: 'The Fall of Rome & The Byzantine Empire',
      channel: 'CrashCourse World History',
      youtubeId: '3PszVWZNWVA',
    },
    story:
      'When Western Rome fragmented in 476 CE, the Eastern Roman (Byzantine) Empire endured for another thousand years from its strategic capital of Constantinople on the Bosporus strait. In the 6th century, Emperor Justinian and Empress Theodora commissioned Hagia Sophia’s soaring pendentive dome and compiled the Corpus Juris Civilis (Code of Justinian), which preserved Roman legal principles that still form the backbone of modern civil law across Europe and Latin America.',
    tip: 'Byzantine scholars fleeing Constantinople in the 1400s brought hundreds of ancient Greek manuscripts to Italy, directly fueling the European Renaissance.',
    vocabulary: [
      { target: 'Corpus Juris Civilis (529–534 CE)', translation: 'Justinian’s systematic codification of Roman law, foundation of modern civil law codes' },
      { target: 'Hagia Sophia (537 CE)', translation: 'Architectural marvel in Constantinople uniting a vast central dome with basilica geometry' },
      { target: 'Theodosian Walls', translation: 'Triple-layered defensive land walls that protected Constantinople for over a millennium' },
      { target: 'Cyril & Methodius (9th Century)', translation: 'Byzantine brothers who devised the Glagolitic/Cyrillic script for Slavic languages' },
    ],
    timelineEvents: [
      { label: 'Constantine dedicates Constantinople ("New Rome") on the Bosporus strait', yearLabel: '330 CE', order: 1 },
      { label: 'Justinian I codifies Roman law (Corpus Juris Civilis) and completes Hagia Sophia', yearLabel: '529–537 CE', order: 2 },
      { label: 'Cyril & Methodius create the Slavic script; Kievan Rus adopts Eastern Orthodoxy', yearLabel: '863–988 CE', order: 3 },
      { label: 'Ottoman Sultan Mehmed II captures Constantinople, transforming it into Istanbul', yearLabel: '1453 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Jurist Tribonian in Constantinople (528 CE)',
      situation:
        'Centuries of Roman emperors have issued thousands of overlapping, contradictory decrees. Judges take years to settle basic property and contract disputes.',
      options: [
        {
          label: 'Distill centuries of Roman statutes and legal commentary into a clear, unified code (Corpus Juris Civilis) plus a student textbook (Institutes)',
          isBest: true,
          feedback:
            'Tribonian’s legal commission completed the Digest and Code in just a few years, creating the foundation of modern continental European and international civil law.',
        },
        {
          label: 'Burn all law books and decide every court case by flipping a coin',
          isBest: false,
          feedback:
            'Predictable, written rule of law was the cornerstone of Roman and Byzantine statecraft.',
        },
        {
          label: 'Keep contradictory laws secret so citizens never know the rules',
          isBest: false,
          feedback:
            'Legal clarity enabled commerce, property rights, and administrative stability across the empire.',
        },
      ],
    },
    quiz: {
      prompt: 'Which Byzantine achievement under Emperor Justinian became the direct foundation for modern civil law systems across Europe and beyond?',
      options: [
        'The Corpus Juris Civilis (Body of Civil Law)',
        'The invention of the compass',
        'The Treaty of Versailles',
        'The Magna Carta of 1215',
      ],
      answer: 'The Corpus Juris Civilis (Body of Civil Law)',
      explanation: 'Rediscovered in 11th-century Bologna, Justinian’s Corpus Juris Civilis shaped legal education and civil codes worldwide.',
    },
  },
  {
    id: 'level-30',
    levelNumber: 30,
    eraSpan: 'c. 790 – 1350 CE',
    title: 'The Viking Age, Norse Navigation & The Northern World',
    subtitle: 'Clinker-built longships, the Icelandic Althing parliament, Kievan river routes, and Leif Erikson in Vinland.',
    visualType: 'colombian-ships',
    video: {
      title: 'The Vikings!',
      channel: 'CrashCourse World History',
      youtubeId: 'Wc5zUK2MKNY',
    },
    story:
      'Between 793 and 1066 CE, Norse sailors from Norway, Denmark, and Sweden engineered shallow-draft, clinker-built longships that could cross stormy oceans yet row up shallow rivers. Far more than raiders, Norse voyagers founded Dublin and trading hubs across Europe, navigated the Dnieper and Volga rivers to Constantinople and Baghdad, established the world’s oldest surviving parliament — the Icelandic Althing — in 930 CE, and reached L’Anse aux Meadows in Newfoundland (Vinland) around 1000 CE, five centuries before Columbus.',
    tip: 'Archaeological excavations at L’Anse aux Meadows in Newfoundland (confirmed by exact tree-ring solar storm dating to 1021 CE) proved Norse presence in North America.',
    vocabulary: [
      { target: 'Clinker-Built Longship', translation: 'Flexible overlapping-plank oak vessel able to sail open oceans and beach on shallow shores' },
      { target: 'Althing (930 CE)', translation: 'Open-air national assembly at Thingvellir in Iceland where laws were recited and disputes judged' },
      { target: 'L’Anse aux Meadows (c. 1000 CE)', translation: 'Norse settlement site in Newfoundland, Canada — first known European crossing to the Americas' },
      { target: 'Runestones & Old Norse Sagas', translation: 'Carved memorial stones and prose narratives preserving Norse voyages, law, and poetry' },
    ],
    timelineEvents: [
      { label: 'Norse longships launch the Viking Age across the North Sea and river networks', yearLabel: '793 CE', order: 1 },
      { label: 'Icelandic settlers establish the Althing assembly at Thingvellir', yearLabel: '930 CE', order: 2 },
      { label: 'Leif Erikson and Norse voyagers build a settlement at L’Anse aux Meadows (Vinland)', yearLabel: 'c. 1000–1021 CE', order: 3 },
      { label: 'Snorri Sturluson and Icelandic scribes record the Eddas and Sagas on parchment', yearLabel: 'c. 1220–1300 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Norse Shipbuilder & Lawspeaker (c. 930 CE)',
      situation:
        'Dozens of independent Norse farming families have settled across Iceland with no king. Feuds over land and livestock threaten to tear the island apart.',
      options: [
        {
          label: 'Establish an annual island-wide assembly (the Althing) where a Lawspeaker recites common laws and chieftains resolve disputes through courts',
          isBest: true,
          feedback:
            'Founded in 930 CE at Thingvellir, the Icelandic Althing became the world’s oldest parliamentary institution.',
        },
        {
          label: 'Encourage every farm to burn its neighbor’s hall every winter',
          isBest: false,
          feedback:
            'Blood feuds were the exact danger the Norse "Thing" assemblies and compensation laws (wergild) were designed to prevent.',
        },
        {
          label: 'Ban all ships so the island can never trade for timber or iron',
          isBest: false,
          feedback:
            'Maritime trade with Norway and Europe was vital for timber, grain, and iron tools.',
        },
      ],
    },
    quiz: {
      prompt: 'What engineering feature made Viking longships uniquely versatile across both the North Atlantic and European rivers?',
      options: [
        'A light, flexible clinker-built hull with a shallow draft that could ride ocean waves, row up rivers, and land directly on beaches without a harbor',
        'A 50-ton cast-iron steam boiler',
        'Underwater submarine ballast tanks',
        'A three-deck cannon battery',
      ],
      answer: 'A light, flexible clinker-built hull with a shallow draft that could ride ocean waves, row up rivers, and land directly on beaches without a harbor',
      explanation: 'Overlapping radially split oak planks riveted with iron nails gave longships extraordinary strength-to-weight ratios and shallow draft.',
    },
  },
  {
    id: 'level-31',
    levelNumber: 31,
    eraSpan: '1206 – 1368 CE',
    title: 'The Mongol Empire, Pax Mongolica & Eurasian Exchange',
    subtitle: 'Genghis Khan, the Yam postal relay, Kublai Khan, and Marco Polo & Ibn Battuta’s silk routes.',
    visualType: 'africa-caravan',
    video: {
      title: 'Wait For It... The Mongols!',
      channel: 'CrashCourse World History',
      youtubeId: 'szxParIoNvE',
    },
    story:
      'In 1206, Temüjin (Genghis Khan) united the nomadic tribes of the Mongolian steppe into a meritocratic, highly mobile confederation. Though their conquests were devastating, the resulting Pax Mongolica (13th–14th centuries) united Eurasia from Korea to Eastern Europe under a single passport and relay system (the Yam). Under this network, Chinese gunpowder, paper money, compasses, and printing traveled west while Persian astronomy, Islamic medicine, and European merchants (like Marco Polo) traveled east.',
    tip: 'Mongol imperial passports (paiza) were inscribed plaques of gold, silver, or wood granting travelers food, fresh horses, and protection across thousands of miles of relay stations.',
    vocabulary: [
      { target: 'Pax Mongolica', translation: 'Era of unified overland trade, diplomatic immunity, and technological exchange across Eurasia (1200s–1300s)' },
      { target: 'Yam Postal Relay', translation: 'Transcontinental chain of horse stations spaced one day’s ride apart with mounted messengers' },
      { target: 'Paiza (Passport Tablet)', translation: 'Metal tablet authorizing envoys and merchants to claim fresh horses and safe passage' },
      { target: 'Ibn Battuta & Marco Polo', translation: 'Famous Moroccan and Venetian travelers who documented 14th-century Afro-Eurasian networks' },
    ],
    timelineEvents: [
      { label: 'Kurultai assembly proclaims Temüjin as Genghis Khan and codifies the Yassa law', yearLabel: '1206 CE', order: 1 },
      { label: 'Yam relay stations and Paiza passports link Karakorum to Persia and Eastern Europe', yearLabel: '1230s–1260s', order: 2 },
      { label: 'Kublai Khan establishes the Yuan Dynasty in Daidu (Beijing); Marco Polo arrives', yearLabel: '1271–1275 CE', order: 3 },
      { label: 'Ibn Battuta travels 117,000 km across Afro-Eurasia from Morocco to China and Mali', yearLabel: '1325–1354 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Director of the Yam Overland Relay Network (c. 1275 CE)',
      situation:
        'Caravans and diplomatic envoys are traveling 6,000 kilometers between Beijing, Samarkand, and Tabriz. Bandits, border tolls, and exhausted horses previously made the journey nearly impossible.',
      options: [
        {
          label: 'Maintain stocked relay stations every 25–30 miles with fresh horses, issue official Paiza passports, and guarantee religious tolerance and low tariffs for merchants',
          isBest: true,
          feedback:
            'The Yam relay and Pax Mongolica created the fastest overland communication and trade network the world had seen before the telegraph.',
        },
        {
          label: 'Rob every merchant caravan at every river crossing',
          isBest: false,
          feedback:
            'The Mongol court actively protected Silk Road merchants because trade taxes and skilled artisans enriched the empire.',
        },
        {
          label: 'Forbid translators and foreign scholars from entering capital cities',
          isBest: false,
          feedback:
            'Mongol rulers employed Persian astronomers, Tibetan scholars, Chinese engineers, and European envoys side by side.',
        },
      ],
    },
    quiz: {
      prompt: 'What was a major long-term historical consequence of the Pax Mongolica across Eurasia?',
      options: [
        'Unprecedented overland exchange of technologies (gunpowder, printing, paper money, compasses), astronomy, and trade between East Asia, the Islamic world, and Europe',
        'The complete end of all Silk Road trade',
        'The discovery of Australia by steamship',
        'The invention of the transistor',
      ],
      answer: 'Unprecedented overland exchange of technologies (gunpowder, printing, paper money, compasses), astronomy, and trade between East Asia, the Islamic world, and Europe',
      explanation: 'By uniting the Silk Road under one security and relay system, the Pax Mongolica accelerated the diffusion of Asian technologies westward.',
    },
  },
  {
    id: 'level-32',
    levelNumber: 32,
    eraSpan: '1300 – 1922 CE',
    title: 'Ottoman, Safavid & Mughal Worlds: Early Modern Synthesis',
    subtitle: 'Istanbul’s Sinan architecture, Isfahan’s Naqsh-e Jahan square, and coffeehouse public spheres.',
    visualType: 'renaissance-press',
    video: {
      title: 'Venice and the Ottoman Empire',
      channel: 'CrashCourse World History',
      youtubeId: 'UN-II_jBzzo',
    },
    story:
      'From the 15th to the 18th centuries, three great early-modern empires — the Ottoman Empire (centered in Istanbul), Safavid Persia (centered in Isfahan), and Mughal India (centered in Agra and Delhi) — governed the heartlands of Afro-Eurasian trade. Chief Ottoman architect Mimar Sinan designed earthquake-resistant mosques, hospital complexes, and aqueducts; Safavid artisans made Isfahan so dazzling locals called it "Half the World"; and Ottoman coffeehouses pioneered a new urban public sphere for news, poetry, and chess.',
    tip: 'Lady Mary Wortley Montagu observed smallpox variolation practiced by Ottoman women in Constantinople in 1717 and introduced the concept to Britain decades before Edward Jenner.',
    vocabulary: [
      { target: 'Suleiman the Magnificent (Kanuni)', translation: '16th-century Ottoman sultan known in Turkish as "The Lawgiver" for reforming civil law' },
      { target: 'Mimar Sinan (1489–1588)', translation: 'Chief Ottoman architect and engineer who designed over 300 domes, bridges, and hospitals' },
      { target: 'Isfahan ("Nisf-e Jahan")', translation: 'Safavid capital redesigned under Shah Abbas I around the grand Naqsh-e Jahan square' },
      { target: 'Coffeehouse Public Sphere', translation: '16th-century Istanbul and Cairo gathering places ("Schools of the Wise") for debate and literature' },
    ],
    timelineEvents: [
      { label: 'Ottoman Empire establishes its capital at Constantinople (Istanbul)', yearLabel: '1453', order: 1 },
      { label: 'Suleiman the Lawgiver reforms Ottoman legal codes; Mimar Sinan builds the Süleymaniye Complex', yearLabel: '1520–1566', order: 2 },
      { label: 'Shah Abbas I transforms Isfahan into a global silk and architectural hub', yearLabel: '1598', order: 3 },
      { label: 'Mughal India produces roughly a quarter of global manufacturing output (cotton textiles & crafts)', yearLabel: 'c. 1650–1700', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Imperial Architect Mimar Sinan in Istanbul (c. 1555)',
      situation:
        'You are commissioned to build the Süleymaniye Külliye (public complex) in an earthquake-prone city with a rapidly growing population.',
      options: [
        {
          label: 'Design a flexible, earthquake-resilient dome with acoustic resonators, surrounded by a medical hospital, medical school, public kitchen (imaret), library, and bathhouse',
          isBest: true,
          feedback:
            'Sinan’s engineering survived major earthquakes for 450+ years, and the surrounding külliye complex provided free healthcare, education, and meals.',
        },
        {
          label: 'Build a tall unreinforced mud tower with no foundation on a fault line',
          isBest: false,
          feedback:
            'Sinan used drained mortar foundations, lead-cushioned joints, and buttressed half-domes specifically to absorb seismic shocks.',
        },
        {
          label: 'Exclude hospitals, libraries, and water supply from urban planning',
          isBest: false,
          feedback:
            'Ottoman civic complexes integrated water engineering, schools, and hospitals into neighborhood centers.',
        },
      ],
    },
    quiz: {
      prompt: 'Why were 16th-century Ottoman coffeehouses in Istanbul and Cairo nicknamed "Schools of the Wise" (Mekteb-i İrfan)?',
      options: [
        'Because citizens from many walks of life gathered there to read books aloud, play chess, discuss politics, and share commercial news',
        'Because only preschool children were allowed inside',
        'Because coffee was used as ink for printing',
        'Because they were built on top of snowy mountain peaks',
      ],
      answer: 'Because citizens from many walks of life gathered there to read books aloud, play chess, discuss politics, and share commercial news',
      explanation: 'Coffeehouses spread from Yemen and Cairo to Istanbul, Venice, London, and Paris as key hubs of early-modern civic and scientific discussion.',
    },
  },
  {
    id: 'level-33',
    levelNumber: 33,
    eraSpan: '1603 – 1912 CE',
    title: 'Tokugawa Peace & Meiji Modernization in Japan',
    subtitle: 'Edo castle towns, terakoya literacy, woodblock prints, and the rapid industrial leap of 1868.',
    visualType: 'east-asia-pagoda',
    video: {
      title: 'Samurai, Daimyo, Matthew Perry, and Nationalism',
      channel: 'CrashCourse World History',
      youtubeId: 'Nosq94oCl_M',
    },
    story:
      'For over 250 years (1603–1867), the Tokugawa Shogunate ended feudal civil wars and gave Japan internal peace (Pax Tokugawa). Edo (modern Tokyo) grew into a metropolis of over one million people with vibrant kabuki theater, Hokusai’s woodblock prints, and neighborhood temple schools (terakoya) that gave Japan one of the highest literacy rates on Earth. When the Meiji Restoration began in 1868, that deep foundation of literacy and administration enabled Japan to build railways, universities, telegraphs, and modern industry in a single generation.',
    tip: 'By 1850, before industrialization, Edo had higher adult literacy and cleaner urban waste-recycling systems than most European capitals.',
    vocabulary: [
      { target: 'Pax Tokugawa (Edo Period)', translation: '265 years of internal peace (1603–1868) marked by urban growth, roads, and high literacy' },
      { target: 'Terakoya Schools', translation: 'Community schools teaching reading, writing, and abacus arithmetic to commoner boys and girls' },
      { target: 'Ukiyo-e Woodblock Prints', translation: 'Mass-printed art style (such as Hokusai’s "Great Wave") that later inspired European Impressionists' },
      { target: 'Meiji Restoration (1868)', translation: 'Political and industrial transformation that modernized Japan’s schools, constitution, and infrastructure' },
    ],
    timelineEvents: [
      { label: 'Tokugawa Ieyasu establishes the Shogunate in Edo (Tokyo), ending the Warring States period', yearLabel: '1603', order: 1 },
      { label: 'Edo surpasses 1 million residents; terakoya schools and woodblock printing flourish', yearLabel: 'c. 1720–1830', order: 2 },
      { label: 'Meiji Restoration abolishes feudal domains and launches universal primary schooling', yearLabel: '1868–1872', order: 3 },
      { label: 'First railway (Tokyo–Yokohama) and Meiji Constitution establish modern institutions', yearLabel: '1872–1889', order: 4 },
    ],
    decisionScenario: {
      role: 'Meiji Education & Infrastructure Reformer (1871)',
      situation:
        'Japan has just opened to global trade and faces industrialized Western powers with steamships and railways. How do you modernize without losing national independence?',
      options: [
        {
          label: 'Send study missions abroad (Iwakura Mission), build on Tokugawa-era literacy with universal public schools, and construct domestic rail and telegraph lines',
          isBest: true,
          feedback:
            'By combining existing high literacy with systematic study of global science and engineering, Japan industrialized faster than any country in the 19th century.',
        },
        {
          label: 'Close all schools and forbid anyone from learning engineering or physics',
          isBest: false,
          feedback:
            'The Charter Oath of 1868 explicitly stated that "knowledge shall be sought throughout the world."',
        },
        {
          label: 'Borrow unlimited foreign loans without building any factories or schools',
          isBest: false,
          feedback:
            'Meiji reformers carefully financed infrastructure domestically to avoid falling into foreign debt traps.',
        },
      ],
    },
    quiz: {
      prompt: 'What Tokugawa-era foundation helped Japan industrialize and modernize so rapidly after the 1868 Meiji Restoration?',
      options: [
        'Widespread literacy from thousands of terakoya schools, an integrated national road network, and experienced civil administrators',
        'Large domestic oil wells discovered in 1650',
        'A fleet of nuclear submarines built in 1700',
        'The absence of cities',
      ],
      answer: 'Widespread literacy from thousands of terakoya schools, an integrated national road network, and experienced civil administrators',
      explanation: 'High pre-existing literacy and commercial networks allowed Meiji reforms in science, education, and industry to take root almost immediately.',
    },
  },
  {
    id: 'level-34',
    levelNumber: 34,
    eraSpan: '1780 – 1930 CE',
    title: 'Abolitionism, Women’s Suffrage & Expanding Human Rights',
    subtitle: 'Olaudah Equiano, Frederick Douglass, New Zealand 1893, Norway 1913, and universal suffrage.',
    visualType: 'enlightenment-quill',
    video: {
      title: 'Women’s Suffrage & Reform Movements',
      channel: 'CrashCourse History',
      youtubeId: 'HGEMscZE5dY',
    },
    story:
      'The Enlightenment proclaimed that all human beings possess natural rights, yet early modern constitutions excluded enslaved people, women, and non-property owners. Across the 19th and early 20th centuries, grassroots reform movements — led by survivors of slavery like Olaudah Equiano, Harriet Tubman, and Frederick Douglass, and suffrage pioneers like Kate Sheppard in New Zealand (1893), Gina Krog and Fredrikke Marie Qvam in Norway (1913), and Emmeline Pankhurst — used petitions, newspapers, boycotts, and courts to abolish legal slavery and win the right to vote.',
    tip: 'New Zealand became the first self-governing country to grant all women the right to vote in parliamentary elections in 1893, followed by Australia (1902), Finland (1906), and Norway (1913).',
    vocabulary: [
      { target: 'Abolitionist Movement', translation: 'Transatlantic campaign of formerly enslaved authors, Quakers, and reformers that ended the slave trade and slavery' },
      { target: 'Seneca Falls Convention (1848)', translation: 'First women’s rights convention in the United States, issuing the Declaration of Sentiments' },
      { target: 'Kate Sheppard & 1893 Petition', translation: 'Leader of New Zealand’s suffrage petition signed by nearly a quarter of all adult women in the country' },
      { target: 'Universal Adult Suffrage', translation: 'Democratic principle that every adult citizen has the right to vote regardless of gender, wealth, or race' },
    ],
    timelineEvents: [
      { label: 'Transatlantic abolitionist campaigns outlaw the British slave trade (1807) and slavery (1833–1888)', yearLabel: '1807–1888', order: 1 },
      { label: 'Seneca Falls Convention issues the Declaration of Sentiments on equal rights', yearLabel: '1848', order: 2 },
      { label: 'New Zealand becomes the first self-governing country to enact women’s suffrage', yearLabel: '1893', order: 3 },
      { label: 'Finland (1906), Norway (1913), and dozens of democracies enact universal suffrage', yearLabel: '1906–1928', order: 4 },
    ],
    decisionScenario: {
      role: 'Suffrage & Civic Rights Organizer (1893 / 1913)',
      situation:
        'Critics in parliament claim that ordinary citizens and women have no interest in public affairs and should not be allowed to vote.',
      options: [
        {
          label: 'Organize nationwide civic associations, publish newspapers, and present massive verified petitions signed by hundreds of thousands of citizens across every town',
          isBest: true,
          feedback:
            'In both New Zealand (1893) and Norway (1905/1913), massive grassroots signature drives proved overwhelming civic engagement and secured the vote.',
        },
        {
          label: 'Give up after the first parliamentary bill fails by two votes',
          isBest: false,
          feedback:
            'Reformers persisted through multiple legislative sessions until parliamentary majorities shifted.',
        },
        {
          label: 'Restrict voting only to dukes and earls',
          isBest: false,
          feedback:
            'Expanding the franchise strengthened public education, labor safety, and public health.',
        },
      ],
    },
    quiz: {
      prompt: 'Which self-governing country became the first in the world to grant all adult women the right to vote in national parliamentary elections in 1893?',
      options: [
        'New Zealand (followed in Europe by Finland in 1906 and Norway in 1913)',
        'Switzerland',
        'The Roman Empire',
        'France in 1789',
      ],
      answer: 'New Zealand (followed in Europe by Finland in 1906 and Norway in 1913)',
      explanation: 'Led by Kate Sheppard and Māori and Pākehā organizers, New Zealand passed the Electoral Act on 19 September 1893.',
    },
  },
  {
    id: 'level-35',
    levelNumber: 35,
    eraSpan: '1837 – 1950 CE',
    title: 'Telecommunications, Cinema, Radio & Mass Media',
    subtitle: 'Morse’s telegraph, transatlantic cables, Bell’s telephone, Marconi’s wireless, and cinema.',
    visualType: 'industrial-steam',
    video: {
      title: 'Telegraph, Telephone & The Communications Revolution',
      channel: 'CrashCourse History of Science',
      youtubeId: 'pk9d2bBbLWM',
    },
    story:
      'For all of human history before the 1840s, a message could travel no faster than a galloping horse or a sailing ship. The electric telegraph (1837–1844) decoupled information from physical transport for the first time: news that once took weeks to cross the Atlantic arrived in minutes after the 1866 transatlantic submarine cable. Within decades, Alexander Graham Bell’s telephone (1876), the Lumière brothers’ cinema (1895), wireless radio (1890s–1920s), and television knit the globe into a shared real-time audience.',
    tip: 'Before the 1858–1866 transatlantic telegraph cables, the Battle of New Orleans (January 1815) was fought two weeks after the peace treaty had already been signed in Europe because the ship carrying the news was still at sea.',
    vocabulary: [
      { target: 'Electric Telegraph & Morse Code', translation: 'First system to transmit text messages almost instantly as electrical pulses over wires' },
      { target: '1866 Transatlantic Cable', translation: 'Undersea copper cable laid by the SS Great Eastern linking Europe and North America in minutes' },
      { target: 'Standard Time Zones (1884)', translation: 'Global 24-hour longitude time system created so railways and telegraphs could synchronize schedules' },
      { target: 'Broadcast Radio (1920s)', translation: 'First mass medium to bring live news, music, and emergency alerts into millions of homes simultaneously' },
    ],
    timelineEvents: [
      { label: 'Cooke, Wheatstone, and Samuel Morse demonstrate commercial electric telegraphs', yearLabel: '1837–1844', order: 1 },
      { label: 'Permanent transatlantic submarine telegraph cable connects Ireland and Newfoundland', yearLabel: '1866', order: 2 },
      { label: 'Bell patents the telephone (1876) & Lumière brothers screen the first public cinema (1895)', yearLabel: '1876–1895', order: 3 },
      { label: 'Public radio broadcasting (1920s) and early television transform global news and culture', yearLabel: '1920–1950', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Engineer on the Transatlantic Cable Expedition (1866)',
      situation:
        'Earlier undersea cables snapped or failed because high-voltage bursts fried the insulation on the ocean floor 3 kilometers down.',
      options: [
        {
          label: 'Use gutta-percha natural latex insulation, armored steel wire strands, and Lord Kelvin’s ultra-sensitive mirror galvanometer to read gentle low-voltage signals',
          isBest: true,
          feedback:
            'William Thomson’s (Lord Kelvin’s) mirror galvanometer and improved cable armor made the 1866 cable a triumph, slashing transatlantic communication from 10 days to minutes.',
        },
        {
          label: 'Pump 100,000 volts into an uninsulated bare iron wire',
          isBest: false,
          feedback:
            'High voltage destroyed the 1858 cable’s insulation in just a few weeks.',
        },
        {
          label: 'Tie paper letters to migrating whales',
          isBest: false,
          feedback:
            'Submarine cables remain the backbone of 99% of intercontinental internet traffic even today.',
        },
      ],
    },
    quiz: {
      prompt: 'What fundamental change did the electric telegraph introduce in the 1840s?',
      options: [
        'For the first time in history, long-distance messages traveled faster than physical human transportation',
        'It allowed steamships to fly through the air',
        'It replaced all printed books with clay tablets',
        'It generated electricity from ocean waves',
      ],
      answer: 'For the first time in history, long-distance messages traveled faster than physical human transportation',
      explanation: 'By converting letters into electrical pulses traveling near the speed of light along wires, the telegraph separated communication from transport.',
    },
  },
  {
    id: 'level-36',
    levelNumber: 36,
    eraSpan: '1900 – 1953 CE',
    title: 'Relativity, Quantum Mechanics & The Atomic Age',
    subtitle: 'Marie Curie, Max Planck, Albert Einstein, Niels Bohr, Lise Meitner, and the structure of matter.',
    visualType: 'medicine-helix',
    video: {
      title: 'Einstein’s Revolution & Quantum Physics',
      channel: 'CrashCourse History of Science',
      youtubeId: 'Uv6q6C1RVW8',
    },
    story:
      'At the dawn of the 20th century, classical physics seemed nearly complete — until experiments on radioactivity, light, and atoms overturned everything. Marie Skłodowska-Curie coined the term "radioactivity" and won two Nobel Prizes; Max Planck and Niels Bohr showed that energy at the atomic scale comes in discrete packets (quanta); Albert Einstein’s 1905 and 1915 theories of relativity revealed that space and time are interwoven and mass holds vast energy (E = mc²); and Lise Meitner and Otto Frisch explained nuclear fission in 1938.',
    tip: 'Your smartphone’s GPS receiver has to apply both Einstein’s Special and General Relativity corrections every second — otherwise satellite clock drift would throw off your map location by ~10 kilometers per day!',
    vocabulary: [
      { target: 'Marie Skłodowska-Curie', translation: 'Pioneer of radioactivity who discovered polonium and radium; first person to win two Nobel Prizes' },
      { target: 'Special & General Relativity (1905/1915)', translation: 'Einstein’s theories uniting space-time, mass-energy equivalence (E = mc²), and gravity as curved spacetime' },
      { target: 'Quantum Mechanics', translation: 'Physics of the subatomic world (Planck, Bohr, Heisenberg, Schrödinger) underlying lasers and semiconductors' },
      { target: 'Rosalind Franklin, Watson & Crick (1953)', translation: 'Used X-ray diffraction (Photo 51) to reveal the double-helix structure of DNA' },
    ],
    timelineEvents: [
      { label: 'Marie & Pierre Curie isolate polonium and radium; Planck introduces energy quanta', yearLabel: '1898–1900', order: 1 },
      { label: 'Albert Einstein publishes Special Relativity (E = mc²) and the photoelectric effect', yearLabel: '1905', order: 2 },
      { label: 'Niels Bohr, Heisenberg, and Schrödinger formulate Quantum Mechanics', yearLabel: '1913–1927', order: 3 },
      { label: 'Lise Meitner explains nuclear fission (1938) & DNA’s double helix is mapped (1953)', yearLabel: '1938–1953', order: 4 },
    ],
    decisionScenario: {
      role: 'Physicist Designing Modern Satellite Navigation (Applying Einstein’s 1915 Theory)',
      situation:
        'Atomic clocks aboard GPS satellites orbit 20,200 km above Earth at 14,000 km/h. Engineers notice the satellite clocks tick 38 microseconds faster per day than clocks on the ground.',
      options: [
        {
          label: 'Apply Einstein’s Special Relativity (moving clocks tick slower) and General Relativity (clocks in weaker gravity tick faster) to keep navigation accurate to within meters',
          isBest: true,
          feedback:
            'Without relativistic clock corrections, GPS positions would drift by ~10 km every single day — a daily real-world proof of Einstein’s equations.',
        },
        {
          label: 'Ignore relativity and let map coordinates drift by 10 kilometers every day',
          isBest: false,
          feedback:
            'High-precision atomic timekeeping requires relativistic corrections.',
        },
        {
          label: 'Replace atomic clocks with hourglasses filled with sand',
          isBest: false,
          feedback:
            'Sand hourglasses cannot measure nanosecond radio signal travel times.',
        },
      ],
    },
    quiz: {
      prompt: 'Which modern everyday technologies depend directly on 20th-century Quantum Mechanics and Relativity?',
      options: [
        'Semiconductor computer chips, lasers, MRI scanners, solar cells, and GPS satellite timing',
        'Horse-drawn plows and waterwheels',
        'Roman concrete arches',
        'Bronze Age chariots',
      ],
      answer: 'Semiconductor computer chips, lasers, MRI scanners, solar cells, and GPS satellite timing',
      explanation: 'Transistors and lasers are direct applications of quantum mechanics, while GPS relies on relativistic time-dilation corrections.',
    },
  },
  {
    id: 'level-37',
    levelNumber: 37,
    eraSpan: '1945 – 1989 CE',
    title: 'Post-WWII Reconstruction, Welfare States & The European Project',
    subtitle: 'Bretton Woods, the Marshall Plan, Universal Declaration of Human Rights, and Nordic social models.',
    visualType: 'radar-globe',
    video: {
      title: 'Post-World War II Recovery & European Integration',
      channel: 'CrashCourse European History',
      youtubeId: 'a6XtBL6L0ms',
    },
    story:
      'Learning from the punitive mistakes that followed 1918, post-1945 leaders chose cooperative reconstruction over vengeance. The Universal Declaration of Human Rights (1948, chaired by Eleanor Roosevelt) established a global baseline of human dignity; the Marshall Plan helped rebuild war-torn cities; Western European rivals pooled coal and steel in 1951 (the seed of the European Union) so war between France and Germany would become "materially impossible"; and Nordic and European democracies built universal healthcare, pensions, and tuition-free education.',
    tip: 'Since the founding of the European Coal and Steel Community in 1951, member states that had fought for centuries have enjoyed the longest period of peace in European history.',
    vocabulary: [
      { target: 'Universal Declaration of Human Rights (1948)', translation: 'UN charter affirming fundamental rights and freedoms for all human beings' },
      { target: 'Marshall Plan (1948–1952)', translation: 'Economic recovery program that rebuilt infrastructure and industry across post-war Europe' },
      { target: 'Schuman Declaration (1950)', translation: 'Proposal to pool French and German coal and steel production, launching European integration' },
      { target: 'Nordic Model / Welfare State', translation: 'Combination of dynamic market economies, collective bargaining, and universal education & healthcare' },
    ],
    timelineEvents: [
      { label: 'United Nations founded (1945) & Universal Declaration of Human Rights adopted (1948)', yearLabel: '1945–1948', order: 1 },
      { label: 'Marshall Plan aids European reconstruction and industrial recovery', yearLabel: '1948–1952', order: 2 },
      { label: 'Six European nations form the Coal and Steel Community & Treaty of Rome (EEC)', yearLabel: '1951–1957', order: 3 },
      { label: 'Fall of the Berlin Wall reunites Europe peacefully', yearLabel: '1989', order: 4 },
    ],
    decisionScenario: {
      role: 'Post-War European Statesperson (May 1950)',
      situation:
        'France and Germany have fought three devastating wars in 75 years (1870, 1914, 1939). How do you prevent a fourth war as Europe rebuilds?',
      options: [
        {
          label: 'Place coal and steel production under a shared democratic authority and open common markets so neighbors prosper together rather than rearming in secret',
          isBest: true,
          feedback:
            'Robert Schuman and Jean Monnet’s 1950 plan transformed former battlegrounds into partners and laid the foundation of the modern European Union.',
        },
        {
          label: 'Impose crushing reparations and block all cross-border trade',
          isBest: false,
          feedback:
            'Harsh economic isolation after 1919 contributed directly to the instability of the 1930s.',
        },
        {
          label: 'Build a wall around every village in Europe',
          isBest: false,
          feedback:
            'Shared infrastructure, student exchanges, and trade created lasting peace.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did six Western European countries create the European Coal and Steel Community in 1951?',
      options: [
        'To bind the industries essential for war under shared democratic oversight so future war between members would be both unthinkable and materially impossible',
        'To ban the use of steel in bridges',
        'To replace trains with sailing ships',
        'To abolish all universities',
      ],
      answer: 'To bind the industries essential for war under shared democratic oversight so future war between members would be both unthinkable and materially impossible',
      explanation: 'The 1951 Treaty of Paris turned the raw materials of war (coal and steel) into instruments of shared peace and economic recovery.',
    },
  },
  {
    id: 'level-38',
    levelNumber: 38,
    eraSpan: '1940 – 1990 CE',
    title: 'The Green Revolution, Ecology & The Montreal Protocol',
    subtitle: 'Norman Borlaug’s high-yield crops, Rachel Carson’s Silent Spring, Svalbard Seed Vault, and healing the ozone layer.',
    visualType: 'neolithic-wheat',
    video: {
      title: 'Humans and the Environment & The Green Revolution',
      channel: 'CrashCourse World History',
      youtubeId: 'Yocja_N5s1I',
    },
    story:
      'In the mid-20th century, agronomist Norman Borlaug bred disease-resistant, dwarf wheat varieties that — combined with irrigation and soil nutrients — doubled and tripled harvests in Mexico, India, and Pakistan, saving an estimated one billion people from famine (the Green Revolution). At the same time, biologist Rachel Carson’s Silent Spring (1962) awakened the modern environmental movement, and in 1987 every nation in the United Nations signed the Montreal Protocol to phase out ozone-depleting CFCs — proving humanity can solve global atmospheric crises.',
    tip: 'The 1987 Montreal Protocol is the first treaty in UN history to achieve universal ratification by all 198 parties — and as a result, Earth’s protective ozone layer is steadily healing!',
    vocabulary: [
      { target: 'Norman Borlaug & Green Revolution', translation: 'Agronomist (1970 Nobel Peace Prize) whose disease-resistant dwarf wheat prevented mass famine' },
      { target: 'Silent Spring (Rachel Carson, 1962)', translation: 'Landmark book documenting how indiscriminate pesticide use harmed ecosystems and birds' },
      { target: 'Montreal Protocol (1987)', translation: 'Universal international treaty that phased out CFC chemicals and saved Earth’s ozone layer' },
      { target: 'Svalbard Global Seed Vault (2008)', translation: 'Permafrost backup facility in Norway safeguarding over 1.2 million crop seed varieties for humanity' },
    ],
    timelineEvents: [
      { label: 'Norman Borlaug develops high-yield, rust-resistant dwarf wheat in Mexico', yearLabel: '1944–1954', order: 1 },
      { label: 'Rachel Carson publishes Silent Spring, catalyzing modern environmental science', yearLabel: '1962', order: 2 },
      { label: 'Green Revolution harvests help India and Pakistan achieve grain self-sufficiency', yearLabel: '1965–1974', order: 3 },
      { label: 'World nations sign the Montreal Protocol to protect and restore the stratospheric ozone layer', yearLabel: '1987', order: 4 },
    ],
    decisionScenario: {
      role: 'Atmospheric Scientist & UN Negotiator in Montreal (1987)',
      situation:
        'Satellite and ground measurements show that chlorofluorocarbons (CFCs) used in aerosols and refrigerators are opening a dangerous hole in the stratospheric ozone layer that shields life from UV radiation.',
      options: [
        {
          label: 'Negotiate a binding global phase-out schedule with a multilateral fund to help developing countries switch to safe refrigerant alternatives',
          isBest: true,
          feedback:
            'The Montreal Protocol phased out ~99% of ozone-depleting substances and prevented millions of skin cancer and cataract cases worldwide.',
        },
        {
          label: 'Ignore the satellite measurements until the entire ozone layer disappears',
          isBest: false,
          feedback:
            'Early action based on peer-reviewed atmospheric chemistry prevented a global catastrophe.',
        },
        {
          label: 'Attempt to launch giant umbrellas into the stratosphere instead of changing refrigerants',
          isBest: false,
          feedback:
            'Replacing CFC chemistry at the source was practical, affordable, and effective.',
        },
      ],
    },
    quiz: {
      prompt: 'Why is the 1987 Montreal Protocol celebrated as one of the most successful international agreements in history?',
      options: [
        'Every UN member nation ratified it, phasing out 99% of ozone-depleting substances and putting Earth’s ozone layer on the path to recovery',
        'It outlawed the planting of wheat',
        'It abolished weather satellites',
        'It moved the North Pole to the equator',
      ],
      answer: 'Every UN member nation ratified it, phasing out 99% of ozone-depleting substances and putting Earth’s ozone layer on the path to recovery',
      explanation: 'Guided by the chemical discoveries of Molina, Rowland, and Crutzen (1995 Nobel Prize), the Montreal Protocol showed that science-led diplomacy works.',
    },
  },
  {
    id: 'level-39',
    levelNumber: 39,
    eraSpan: '1970 – Present',
    title: 'Space Telescopes, Mars Rovers, Fusion & Deep-Earth Science',
    subtitle: 'Voyager Golden Record, Hubble & James Webb, Curiosity & Perseverance, and gravitational waves.',
    visualType: 'cosmic-dawn',
    video: {
      title: 'Exploring the Solar System & Deep Space',
      channel: 'CrashCourse Astronomy',
      youtubeId: 'TKM0P3XlMNA',
    },
    story:
      'Following the Apollo Moon landings, humanity sent robotic ambassadors across the Solar System and beyond. Voyager 1 and 2 (1977) toured the outer giant planets and entered interstellar space carrying the Golden Record of Earth’s music and greetings; the Hubble (1990) and James Webb (2021) space telescopes peered back over 13 billion years to the first galaxies; rovers like Curiosity and Perseverance analyzed ancient lakebeds on Mars; and in 2015 LIGO detected gravitational waves — ripples in spacetime itself — from colliding black holes.',
    tip: 'Voyager 1 is now more than 24 billion kilometers from Earth — radio signals traveling at the speed of light take over 22 hours each way to reach it!',
    vocabulary: [
      { target: 'Voyager Golden Record (1977)', translation: 'Gold-plated copper phonograph disc carrying sounds, images, and greetings in 55 human languages into interstellar space' },
      { target: 'Hubble & James Webb Space Telescopes', translation: 'Space observatories operating above Earth’s atmosphere to image infant galaxies and exoplanet atmospheres' },
      { target: 'LIGO Gravitational Wave Observatory (2015)', translation: 'Laser interferometer that detected spacetime ripples predicted by Einstein 100 years earlier' },
      { target: 'Mars Perseverance & Ingenuity', translation: 'Robotic rover and the first aircraft to achieve powered, controlled flight on another planet (2021)' },
    ],
    timelineEvents: [
      { label: 'Voyager 1 & 2 launch on the Grand Tour of the outer planets carrying the Golden Record', yearLabel: '1977', order: 1 },
      { label: 'Hubble Space Telescope launches (1990) & first exoplanets around sun-like stars confirmed (1995)', yearLabel: '1990–1995', order: 2 },
      { label: 'LIGO detects gravitational waves from merging black holes', yearLabel: '2015', order: 3 },
      { label: 'Ingenuity flies on Mars & James Webb Space Telescope images the early universe', yearLabel: '2021–Present', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Astronomer Designing an Infrared Space Observatory (James Webb Team)',
      situation:
        'Light from the earliest galaxies formed 13.5 billion years ago has been stretched by the expansion of the universe into infrared wavelengths that are blocked by Earth’s warm atmosphere.',
      options: [
        {
          label: 'Launch a segmented gold-coated mirror telescope to the cold Sun-Earth L2 point 1.5 million km away, shielded by a five-layer sunshield',
          isBest: true,
          feedback:
            'Operating at ~40 Kelvin (-233 °C) behind its sunshield at L2, JWST can detect faint infrared heat signatures from the earliest galaxies and exoplanet atmospheres.',
        },
        {
          label: 'Place the infrared telescope next to a hot volcano at sea level',
          isBest: false,
          feedback:
            'Atmospheric water vapor and heat glow brightly in infrared, blinding ground-based far-infrared observations.',
        },
        {
          label: 'Paint the telescope mirror with black coal tar',
          isBest: false,
          feedback:
            'Microscopic gold plating reflects infrared light with ~98% efficiency.',
        },
      ],
    },
    quiz: {
      prompt: 'What historic first did the Ingenuity helicopter achieve in Jezero Crater on Mars in April 2021?',
      options: [
        'The first powered, controlled aerodynamic flight on another planet',
        'The first steam locomotive journey on Venus',
        'The first submarine dive on Mercury',
        'The discovery of dinosaur fossils on the Moon',
      ],
      answer: 'The first powered, controlled aerodynamic flight on another planet',
      explanation: 'Spinning counter-rotating carbon-fiber blades at ~2,500 rpm in Mars’s thin 1% atmosphere, Ingenuity completed 72 flights.',
    },
  },
  {
    id: 'level-40',
    levelNumber: 40,
    eraSpan: '4.5 Billion BCE – Future',
    title: 'Grand Synthesis: Collective Learning & Planetary Stewardship',
    subtitle: 'Connecting all 40 levels of world history — writing, science, human rights, and our shared future.',
    visualType: 'ai-future-earth',
    video: {
      title: 'Globalization & The Future of History',
      channel: 'CrashCourse World History',
      youtubeId: 's_iwrt7D5OA',
    },
    story:
      'Stepping back across all 40 levels reveals the unifying engine of human history: Collective Learning. Every time humanity invented a more inclusive way to preserve, test, and exchange ideas — Sumerian cuneiform, the Phoenician alphabet, Indian zero and Chinese paper, Timbuktu and Baghdad libraries, Gutenberg’s press, the scientific method, universal education, the open World Wide Web, and modern AI — human problem-solving accelerated. Today, safeguarding clean energy, biodiversity, and peace is our generation’s chapter in that 5,000-year story.',
    tip: 'Congratulations! You have completed all 40 levels of Eras of World History — from the formation of Earth and the first cities to deep-space telescopes and planetary stewardship.',
    vocabulary: [
      { target: 'Collective Learning', translation: 'Humanity’s unique capacity to accumulate, test, and share knowledge across generations and cultures' },
      { target: 'Afro-Eurasian & Global Webs', translation: 'The gradual linking of regional societies into a single planetary network of ideas and trade' },
      { target: 'Scientific & Civic Institutions', translation: 'Peer review, constitutional law, and universal human rights that turn knowledge into shared wellbeing' },
      { target: 'Planetary Stewardship', translation: 'Using science, ethics, and international cooperation to sustain civilization and Earth’s biosphere' },
    ],
    timelineEvents: [
      { label: 'First cities and writing systems (Sumer, Egypt, Indus, China, Mesoamerica)', yearLabel: 'c. 3500–1200 BCE', order: 1 },
      { label: 'Phonetic alphabets, zero, paper, Silk Roads, and oceanic wayfinding link regions', yearLabel: '1050 BCE – 1450 CE', order: 2 },
      { label: 'Printing, Scientific, Industrial, Medical, and Suffrage revolutions transform society', yearLabel: '1450–1950 CE', order: 3 },
      { label: 'United Nations, Internet, Ozone Recovery, Space Telescopes, Clean Energy & AI', yearLabel: '1945–Present', order: 4 },
    ],
    decisionScenario: {
      role: 'Historian & Global Council Advisor (Level 40 Capstone)',
      situation:
        'Looking across all 40 eras of world history, future generations ask what principle best explains why civilizations flourish and overcome crises.',
      options: [
        {
          label: 'Protect open knowledge networks, universal education, accountable institutions, and cross-border scientific cooperation',
          isBest: true,
          feedback:
            'Across 5,000 years, every lasting renaissance — from Alexandria, Baghdad, Song China, and Timbuktu to the Royal Society, the Montreal Protocol, and the open Web — thrived on openness, evidence, and cooperation.',
        },
        {
          label: 'Destroy libraries and sever communication between nations',
          isBest: false,
          feedback:
            'Destroying knowledge networks repeatedly led to stagnation and avoidable conflict.',
        },
        {
          label: 'Assume history is over and nothing can ever be improved',
          isBest: false,
          feedback:
            'History is an ongoing human endeavor shaped by informed choices.',
        },
      ],
    },
    quiz: {
      prompt: 'Looking back across all 40 levels of World History, what recurring catalyst has most consistently accelerated human progress?',
      options: [
        'New ways to store, share, and test knowledge — from writing, alphabets, zero, and paper to printing, the scientific method, universal schooling, and the open Web',
        'Isolating societies from all trade and outside ideas',
        'Preventing people from learning to read or experiment',
        'Relying on a single unchanged technology forever',
      ],
      answer: 'New ways to store, share, and test knowledge — from writing, alphabets, zero, and paper to printing, the scientific method, universal schooling, and the open Web',
      explanation: 'Collective learning — humanity’s ability to preserve, test, and build upon knowledge across generations and cultures — is the central thread of world history.',
    },
  },
  ...WORLD_HISTORY_LEVELS_PART2,
]);

/**
 * Builds an interactive 4-step lesson for a World History level:
 * Step 1: Interactive Era Explorer + Mini-Game (`history-decision` roleplay simulation)
 * Step 2: Interactive Timeline Sort Mini-Game (`timeline-sort` ordering the era’s 4 milestones)
 * Step 3: Concept & Artifact Match (`match-pairs`)
 * Step 4: Era Mastery Quiz (`multiple-choice`)
 */
export function buildWorldHistoryLesson(levelDef) {
  const quizAnswer =
    levelDef.id === 'level-3'
      ? 'To record temple grain harvests, trade contracts, and taxes'
      : levelDef.quiz.answer;

  return {
    id: levelDef.id,
    modeId: 'world-history',
    levelNumber: levelDef.levelNumber,
    unitId: `era-${Math.ceil(levelDef.levelNumber / 5)}`,
    unitNumber: Math.ceil(levelDef.levelNumber / 5),
    eraSpan: levelDef.eraSpan,
    title: `Level ${levelDef.levelNumber} · ${levelDef.title}`,
    shortTitle: levelDef.title,
    targetTitle: levelDef.eraSpan,
    subtitle: levelDef.subtitle,
    xpReward: 30,
    tip: levelDef.tip,
    story: levelDef.story,
    visualType: levelDef.visualType,
    video: levelDef.video,
    vocabulary: levelDef.vocabulary,
    exercises: [
      {
        type: 'history-decision',
        prompt: `Historical Roleplay Mini-Game · ${levelDef.decisionScenario.role}`,
        eraSpan: levelDef.eraSpan,
        story: levelDef.story,
        visualType: levelDef.visualType,
        video: levelDef.video,
        role: levelDef.decisionScenario.role,
        situation: levelDef.decisionScenario.situation,
        options: levelDef.decisionScenario.options,
        explanation: levelDef.tip,
      },
      {
        type: 'timeline-sort',
        prompt: `Timeline Sort Mini-Game · Place these ${levelDef.title} events in chronological order (earliest to latest)`,
        eraSpan: levelDef.eraSpan,
        events: levelDef.timelineEvents,
        explanation: `Chronological order: ${levelDef.timelineEvents.map((e) => `${e.yearLabel} (${e.label})`).join(' → ')}`,
      },
      {
        type: 'match-pairs',
        prompt: `Artifact & Concept Match · Connect each historical term from ${levelDef.title} to its meaning`,
        pairs: levelDef.vocabulary.map((v) => ({
          left: v.target,
          right: v.translation,
        })),
        explanation: `${levelDef.title} (${levelDef.eraSpan})`,
      },
      {
        type: 'multiple-choice',
        prompt: levelDef.quiz.prompt,
        sourcePhrase: `${levelDef.eraSpan} · ${levelDef.title}`,
        options: levelDef.quiz.options,
        answer: quizAnswer,
        explanation: levelDef.quiz.explanation,
      },
    ],
  };
}
