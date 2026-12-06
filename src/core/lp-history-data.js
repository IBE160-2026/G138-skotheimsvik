/**
 * Eras of World History — 20 progressive levels from the Big Bang & Prehistory to the Modern Digital Age.
 * Each level includes:
 * - Era story & key takeaways
 * - Animated SVG scene descriptor (`visualType`)
 * - Curated educational video link/embed (`video`)
 * - Interactive mini-game (`timeline-sort`, `history-decision`, or `match-pairs`)
 * - Knowledge quizzes (`multiple-choice`, `fill-blank`)
 */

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
    eraSpan: '3000 BCE – Future',
    title: 'Grand Synthesis: Collective Learning & Planetary Stewardship',
    subtitle: 'Connecting the 5,000-year arc of writing, science, institutions, and humanity’s shared future.',
    visualType: 'ai-future-earth',
    video: {
      title: 'Globalization & The Future of History',
      channel: 'CrashCourse World History',
      youtubeId: 's_iwrt7D5OA',
    },
    story:
      'Stepping back across all 25 levels reveals the deep pattern of human history: Collective Learning. Every time humanity invented a more powerful way to preserve and exchange ideas — cuneiform and alphabets, paper and movable type, the scientific method, telegraph and radio, the open World Wide Web, and modern AI — the pace of innovation accelerated. At the same time, rising interdependence means that energy, climate, pandemics, and peace are now planetary-scale challenges requiring global cooperation.',
    tip: 'You have reached the capstone of the World History Learning Path! Notice how every era builds on tools and ideas inherited from multiple continents.',
    vocabulary: [
      { target: 'Collective Learning', translation: 'Humanity’s unique ability to accumulate, preserve, and share knowledge across generations' },
      { target: 'Columbian & Global Exchanges', translation: 'The weaving together of once-separate hemispheric ecosystems and trade networks' },
      { target: 'Paris Climate Agreement (2015)', translation: 'Global accord uniting 196 parties to limit planetary warming and transition to clean energy' },
      { target: 'Planetary Stewardship', translation: 'Coordinating science, ethics, and institutions to sustain civilization and Earth’s biosphere' },
    ],
    timelineEvents: [
      { label: 'First writing systems (Sumerian cuneiform & Egyptian hieroglyphs)', yearLabel: 'c. 3200 BCE', order: 1 },
      { label: 'Paper, movable type & global maritime networks connect the hemispheres', yearLabel: '105–1500 CE', order: 2 },
      { label: 'Scientific, Industrial & Medical revolutions transform life expectancy', yearLabel: '1600–1950 CE', order: 3 },
      { label: 'Internet, Human Genome, Renewable Energy & AI era', yearLabel: '1969–Present', order: 4 },
    ],
    decisionScenario: {
      role: 'Historian & Global Council Advisor (21st Century)',
      situation:
        'Leaders ask what lesson from 5,000 years of world history is most vital for navigating the next century of technological and environmental change.',
      options: [
        {
          label: 'Protect open knowledge networks, strengthen accountable institutions, and cooperate across borders on shared planetary risks',
          isBest: true,
          feedback:
            'From the Library of Alexandria and Timbuktu to the Royal Society and the open Web, societies flourish when curiosity, evidence, and cooperation reinforce one another.',
        },
        {
          label: 'Destroy all libraries and sever diplomatic communication between nations',
          isBest: false,
          feedback:
            'History repeatedly shows that destroying knowledge networks leads to stagnation and preventable conflict.',
        },
        {
          label: 'Assume history is finished and nothing new will ever happen',
          isBest: false,
          feedback:
            'History is an ongoing human project shaped by the choices each generation makes.',
        },
      ],
    },
    quiz: {
      prompt: 'Looking back across all 25 levels of World History, what recurring catalyst has most consistently accelerated human progress?',
      options: [
        'New ways to store, share, and test knowledge — from writing and paper to printing, the scientific method, and the open Web',
        'Isolating societies from all trade and outside ideas',
        'Preventing people from learning to read or experiment',
        'Relying on a single unchanged technology forever',
      ],
      answer: 'New ways to store, share, and test knowledge — from writing and paper to printing, the scientific method, and the open Web',
      explanation: 'Collective learning — humanity’s ability to preserve and build upon knowledge across generations and cultures — is the central thread of world history.',
    },
  },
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
