/**
 * Eras of World History — Extended Curriculum Levels 41–80.
 */

export const WORLD_HISTORY_LEVELS_PART2 = Object.freeze([
  {
    id: 'level-41',
    levelNumber: 41,
    eraSpan: 'c. 3000 BCE – 1100 BCE',
    title: 'Minoan Crete & Mycenaean Bronze Age Aegean',
    subtitle: 'Palace economies of Knossos, Linear A & Linear B tablets, and the maritime networks of the eastern Mediterranean.',
    visualType: 'ancient-greece',
    video: {
      title: 'The Minoans & Early Aegean Civilization',
      channel: 'CrashCourse World History',
      youtubeId: 'N2LV83UC13Q',
    },
    story:
      'Long before Classical Athens, the island of Crete gave rise to the Minoan civilization (c. 3000–1450 BCE). Centered on multi-story palace complexes such as Knossos — complete with frescoes of leaping dolphins, indoor plumbing, and giant clay storage jars (pithoi) — Minoan sailors linked Egypt, Cyprus, the Levant, and Anatolia. On the Greek mainland, fortified Mycenaean citadels like Mycenae and Pylos adapted Minoan syllabic writing into Linear B, deciphered in 1952 by Michael Ventris as the earliest written form of Greek.',
    tip: 'Remember: Linear A (Minoan, still undeciphered) and Linear B (Mycenaean Greek, deciphered in 1952) were administrative scripts pressed into clay tablets that survived only because palace fires accidentally baked them hard!',
    vocabulary: [
      { target: 'Knossos', translation: 'Monumental Minoan palace complex on Crete serving as a religious, redistributive, and administrative hub' },
      { target: 'Linear B', translation: 'Syllabic clay-tablet script used by Mycenaean scribes; the earliest attested form of the Greek language' },
      { target: 'Thalassocracy', translation: 'A maritime realm whose influence rests on sea trade and naval reach rather than land borders' },
      { target: 'Uluburun Shipwreck', translation: 'A c. 1300 BCE Bronze Age cargo vessel carrying copper, tin, glass, and ebony from seven cultures' },
    ],
    timelineEvents: [
      { label: 'Early Minoan palace complexes rise at Knossos and Phaistos on Crete', yearLabel: 'c. 1900 BCE', order: 1 },
      { label: 'Thera (Santorini) volcanic eruption reshapes Aegean trade routes', yearLabel: 'c. 1600 BCE', order: 2 },
      { label: 'Mycenaean citadels record palace inventories in Linear B Greek', yearLabel: 'c. 1400–1200 BCE', order: 3 },
      { label: 'Michael Ventris and John Chadwick decipher Linear B as early Greek', yearLabel: '1952 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Palace Steward at Knossos (c. 1650 BCE)',
      situation:
        'Dozens of Cretan villages deliver olive oil, saffron, bronze ingots, and wool to the palace storerooms, while Egyptian and Cypriot ships wait in the harbor.',
      options: [
        {
          label: 'Catalog every incoming jar and workshop ration on clay tablets and standardize weights for overseas trade',
          isBest: true,
          feedback:
            'Exact historical practice! Minoan and Mycenaean palaces functioned as redistributive hubs tracked by clay-tablet archives.',
        },
        {
          label: 'Burn all boats and forbid trade beyond Cretan mountain valleys',
          isBest: false,
          feedback:
            'Crete lacked tin and depended on maritime networks across the eastern Mediterranean.',
        },
        {
          label: 'Rely on memory alone for thousands of jars of olive oil and bronze',
          isBest: false,
          feedback:
            'Large palace economies required written accounting scripts like Linear A and Linear B.',
        },
      ],
    },
    quiz: {
      prompt: 'What language did architect Michael Ventris prove was written on Mycenaean Linear B clay tablets in 1952?',
      options: [
        'An early dialect of Greek',
        'Classical Latin',
        'Old Norse',
        'Modern Mandarin',
      ],
      answer: 'An early dialect of Greek',
      explanation: 'Ventris showed that Linear B recorded Mycenaean Greek ~500 years before Homer’s Iliad and Odyssey were written down.',
    },
  },
  {
    id: 'level-42',
    levelNumber: 42,
    eraSpan: 'c. 1200 BCE – 400 BCE',
    title: 'Olmec Colossal Heads & Chavín of the Andes',
    subtitle: 'Foundational horizons of Mesoamerica and the Andes: San Lorenzo, La Venta, and Chavín de Huántar.',
    visualType: 'americas-precolumbian',
    video: {
      title: 'The Olmecs, Chavín & Early Americas',
      channel: 'CrashCourse World History',
      youtubeId: 'N35I2v0968c',
    },
    story:
      'Along the tropical Gulf Coast of Mexico (Veracruz and Tabasco), the Olmec civilization (c. 1200–400 BCE) built ceremonial centers at San Lorenzo and La Venta, carving 20-ton basalt colossal heads transported over 80 kilometers by river raft and wooden rollers. They pioneered the Mesoamerican ballgame, jade carving, and early calendar counts. Simultaneously in the high Peruvian Andes, Chavín de Huántar (c. 900–200 BCE) united coastal, highland, and Amazonian trade networks around subterranean stone galleries, llama caravans, and metallurgy.',
    tip: 'Historians often compare the Olmec in Mesoamerica and Chavín in the Andes as foundational cultural horizons that established artistic, religious, and engineering traditions inherited by the Maya, Zapotec, Moche, and Inca.',
    vocabulary: [
      { target: 'San Lorenzo & La Venta', translation: 'Major Olmec ceremonial centers along Mexico’s Gulf Coast featuring earthen pyramids and basalt monuments' },
      { target: 'Colossal Basalt Heads', translation: 'Seventeen monumental Olmec stone portraits of rulers weighing up to 40 tons each' },
      { target: 'Mesoamerican Ballgame', translation: 'Ritual and athletic court game played with solid natural vulcanized rubber balls' },
      { target: 'Chavín de Huántar', translation: 'Highland Andean ceremonial center at 3,180 meters linking Pacific coast and Amazonian exchange' },
    ],
    timelineEvents: [
      { label: 'San Lorenzo flourishes as the first major Olmec center on the Gulf Coast', yearLabel: 'c. 1200–900 BCE', order: 1 },
      { label: 'Chavín de Huántar temple complex rises at an Andean mountain pass in Peru', yearLabel: 'c. 900 BCE', order: 2 },
      { label: 'La Venta builds its 30-meter fluted earthen pyramid and jade offerings', yearLabel: 'c. 800–400 BCE', order: 3 },
      { label: 'Tres Zapotes stela records one of the earliest Mesoamerican Long Count dates', yearLabel: '32 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Olmec Master Engineer at San Lorenzo (c. 1050 BCE)',
      situation:
        'Your ruler commissions a 24-ton basalt portrait head from the Tuxtla Mountains 80 km away, across swamps and rivers, with no draft horses or iron wheels.',
      options: [
        {
          label: 'quarry the boulder in the dry season, haul it on wooden sledges to navigable rivers, and float it on lashed balsa rafts',
          isBest: true,
          feedback:
            'Brilliant logistics! Archaeological experiments confirm Olmec crews combined overland sledges with riverine raft transport during seasonal high water.',
        },
        {
          label: 'Use teams of horses and steel railway cars',
          isBest: false,
          feedback:
            'Horses and steel railways did not exist in Pre-Columbian Mesoamerica.',
        },
        {
          label: 'Make the monument out of unfired mud that washes away in the first tropical rain',
          isBest: false,
          feedback:
            'Volcanic basalt was specifically chosen so the rulers’ portraits would endure for millennia.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Olmec produce elastic balls for the Mesoamerican ballgame more than 3,000 years ago?',
      options: [
        'By mixing latex sap from Castilla elastica rubber trees with juice from morning-glory vines (natural vulcanization)',
        'By importing synthetic petroleum plastic from Europe',
        'By carving solid granite spheres',
        'By inflating glass globes',
      ],
      answer: 'By mixing latex sap from Castilla elastica rubber trees with juice from morning-glory vines (natural vulcanization)',
      explanation: 'Olmec chemists discovered that sulfur-rich morning-glory vine juice cross-linked latex polymers into durable,bouncy rubber 3,400 years before Charles Goodyear.',
    },
  },
  {
    id: 'level-43',
    levelNumber: 43,
    eraSpan: 'c. 800 BCE – 350 CE',
    title: 'The Kingdom of Kush: Napata, Meroë & Nile Iron',
    subtitle: 'Black Pharaohs of the 25th Dynasty, Meroitic script, steep-sided pyramids, and African ironworking.',
    visualType: 'river-civilizations',
    video: {
      title: 'The Kingdom of Kush & Ancient Nubia',
      channel: 'TED-Ed',
      youtubeId: 'ylWORyToTo4',
    },
    story:
      'South of Egypt’s First Cataract along the Nile in modern Sudan flourished the Kingdom of Kush. In the 8th century BCE, Kushite monarchs from Napata — including Piye and Taharqa — unified the entire Nile Valley from Nubia to the Mediterranean as Egypt’s 25th Dynasty. Later, moving their capital south to Meroë between the Nile and Atbara rivers, Kushite queens (Kandakes) and kings developed their own alphabetic Meroitic script, built over 200 steep-sided stone pyramids, and turned Meroë into a powerhouse of iron smelting and Red Sea trade.',
    tip: 'Sudan actually has more standing pyramids (~250 at El-Kurru, Nuri, and Meroë) than all of Egypt!',
    vocabulary: [
      { target: 'Kingdom of Kush', translation: 'Ancient Nubian empire centered first at Kerma and Napata, and later at Meroë in modern Sudan' },
      { target: 'Taharqa', translation: 'Celebrated Kushite Pharaoh of the 25th Dynasty who restored temples at Karnak and Jebel Barkal' },
      { target: 'Kandake (Candace)', translation: 'Title of powerful ruling queens and queen mothers of Meroë, such as Amanirenas' },
      { target: 'Meroitic Script', translation: 'Indigenous 23-sign alphabetic writing system created in Kush around 300 BCE' },
    ],
    timelineEvents: [
      { label: 'King Piye of Kush unifies Nubia and Egypt, founding the 25th Dynasty', yearLabel: 'c. 744 BCE', order: 1 },
      { label: 'Pharaoh Taharqa builds monumental columns at Karnak and Jebel Barkal', yearLabel: '690–664 BCE', order: 2 },
      { label: 'Royal capital shifts south to Meroë, rich in iron ore and acacia timber', yearLabel: 'c. 590 BCE', order: 3 },
      { label: 'Kandake Amanirenas negotiates a favorable peace treaty with Augustus Caesar’s Rome', yearLabel: '21 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Royal Counselor at Meroë (c. 300 BCE)',
      situation:
        'Your kingdom lies south of the Nile cataracts, surrounded by rich deposits of iron ore and savanna grazing lands, with caravan routes reaching the Red Sea.',
      options: [
        {
          label: 'Expand iron smelting furnaces for tools and weapons, build rainwater reservoirs (hafirs), and trade gold, iron, and ivory via Red Sea ports',
          isBest: true,
          feedback:
            'Historically spot-on! Meroë’s ironworks, large circular water reservoirs (hafirs), and Red Sea trade sustained Kushite prosperity for centuries.',
        },
        {
          label: 'Abandon ironworking and import all farming tools from distant Britain',
          isBest: false,
          feedback:
            'Meroë possessed abundant local iron ore and skilled metallurgists.',
        },
        {
          label: 'Forbid women from holding royal or diplomatic authority',
          isBest: false,
          feedback:
            'Kushite Kandakes (queens) such as Amanirenas and Amanishakheto were renowned rulers and commanders.',
        },
      ],
    },
    quiz: {
      prompt: 'Which modern country contains more than 200 ancient steep-sided pyramids built by the rulers of Napata and Meroë?',
      options: [
        'Sudan',
        'Spain',
        'Norway',
        'Japan',
      ],
      answer: 'Sudan',
      explanation: 'The royal cemeteries of El-Kurru, Nuri, Jebel Barkal, and Meroë in Sudan preserve over 200 Kushite pyramids.',
    },
  },
  {
    id: 'level-44',
    levelNumber: 44,
    eraSpan: '509 BCE – 27 BCE',
    title: 'The Roman Republic: Senate, Law & Mediterranean Expansion',
    subtitle: 'Checks and balances, the Twelve Tables, the Punic Wars against Carthage, and the crisis of the late Republic.',
    visualType: 'pax-romana',
    video: {
      title: 'The Roman Republic & Senate',
      channel: 'CrashCourse World History',
      youtubeId: 'oPf27gAup9U',
    },
    story:
      'In 509 BCE, Romans overthrew their last Etruscan king and established a Republic (res publica, "public affair") designed to prevent any one person from seizing absolute power. Two annually elected Consuls commanded the army, the Senate advised on finances and foreign policy, and Plebeian Tribunes held veto power to protect common citizens. In 450 BCE, the Law of the Twelve Tables placed written law in the Roman Forum for all to read. Yet rapid expansion after defeating Hannibal’s Carthage in the Punic Wars flooded Italy with wealth and enslaved labor, sparking civil wars under Marius, Sulla, and Julius Caesar.',
    tip: 'The Latin word "veto" ("I forbid") comes directly from the power of the Roman Tribunes of the Plebs to halt senate legislation that harmed ordinary citizens.',
    vocabulary: [
      { target: 'Res Publica', translation: '"Public affair" — the Roman republican principle that governance belongs to the citizenry rather than a king' },
      { target: 'Twelve Tables (450 BCE)', translation: 'Rome’s first public code of written laws inscribed on bronze tablets in the Forum' },
      { target: 'Tribune of the Plebs', translation: 'Elected representative of common citizens empowered to veto unjust actions by magistrates' },
      { target: 'Punic Wars (264–146 BCE)', translation: 'Three monumental wars between Rome and the maritime republic of Carthage for Mediterranean hegemony' },
    ],
    timelineEvents: [
      { label: 'Rome establishes the Republic with two annually elected Consuls', yearLabel: '509 BCE', order: 1 },
      { label: 'Law of the Twelve Tables is publicly displayed in the Roman Forum', yearLabel: '450 BCE', order: 2 },
      { label: 'Hannibal crosses the Alps; Scipio later defeats Carthage in the Second Punic War', yearLabel: '218–201 BCE', order: 3 },
      { label: 'Julius Caesar crosses the Rubicon, triggering the final crisis of the Republic', yearLabel: '49 BCE', order: 4 },
    ],
    decisionScenario: {
      role: 'Mediator During the Conflict of the Orders in Rome (450 BCE)',
      situation:
        'Plebeian citizens—who form the backbone of the Roman infantry—threaten to secede from the city because patrician judges interpret unwritten laws in secret.',
      options: [
        {
          label: 'Engrave the laws on Twelve Bronze Tables in the public Forum and recognize Tribunes with veto power',
          isBest: true,
          feedback:
            'Well judged! Publicly written law and Plebeian Tribunes stabilized the Republic and kept Rome united for centuries.',
        },
        {
          label: 'Keep all laws secret and ban plebeians from serving in the legions',
          isBest: false,
          feedback:
            'Without plebeian citizen-soldiers, Rome could not defend itself.',
        },
        {
          label: 'Crown a hereditary pharaoh immediately',
          isBest: false,
          feedback:
            'Republican Rome fiercely rejected kingship (regnum).',
        },
      ],
    },
    quiz: {
      prompt: 'Why did the Roman Republic elect TWO Consuls for only a single one-year term?',
      options: [
        'So each Consul could check the other’s power and neither could become a permanent tyrant',
        'Because Rome had two separate moons',
        'Because Consuls were only allowed to speak Greek',
        'To avoid building any roads or aqueducts',
      ],
      answer: 'So each Consul could check the other’s power and neither could become a permanent tyrant',
      explanation: 'Collegiality (shared office) and annual rotation were foundational checks and balances of the Roman constitution.',
    },
  },
  {
    id: 'level-45',
    levelNumber: 45,
    eraSpan: '247 BCE – 651 CE',
    title: 'Parthian & Sasanian Persia: Crossroads of Eurasia',
    subtitle: 'Ctesiphon’s Taq Kasra arch, Silk Road brokerage, academies of Gondeshapur, and rivalry with Rome.',
    visualType: 'persian-crossroads',
    video: {
      title: 'The Parthian & Sasanian Persian Empires',
      channel: 'CrashCourse World History',
      youtubeId: 'Q-mkVSasZIM',
    },
    story:
      'After Alexander’s successors faded in Iran, two great Persian dynasties — the Parthians (247 BCE–224 CE) and the Sasanians (224–651 CE) — ruled the heartland between the Euphrates and the Indus. From their winter capital at Ctesiphon near modern Baghdad, where the brick vault of Taq Kasra still stands as the largest single-span unreinforced brick arch in the world, Persian merchants connected Han/Tang China with the Roman and Byzantine worlds. At the Sasanian Academy of Gondeshapur, Syrian Christian, Persian, Greek, and Indian scholars translated medical, astronomical, and philosophical texts — laying direct foundations for the later Abbasid House of Wisdom.',
    tip: 'Sasanian Persia introduced the game of chatrang (from Indian chaturanga, ancestor of chess) to the Middle East and preserved Greek philosophy when Athens’s Academy closed in 529 CE.',
    vocabulary: [
      { target: 'Ctesiphon & Taq Kasra', translation: 'Imperial capital on the Tigris featuring the monumental Sasanian brick palace arch' },
      { target: 'Academy of Gondeshapur', translation: 'Cosmopolitan Sasanian intellectual center for medicine, astronomy, and Greek-Sanskrit-Persian translation' },
      { target: 'Cataphract & Horse Archer', translation: 'Heavy armored cavalry and mobile archers who defeated Roman legions at Carrhae (53 BCE)' },
      { target: 'Shahanshah', translation: '"King of Kings" — traditional imperial title of Sasanian monarchs such as Khosrow I Anushirvan' },
    ],
    timelineEvents: [
      { label: 'Arsaces I founds the Parthian Empire in northeastern Iran', yearLabel: '247 BCE', order: 1 },
      { label: 'Ardashir I establishes the Sasanian Empire, reviving Persian imperial traditions', yearLabel: '224 CE', order: 2 },
      { label: 'Khosrow I welcomes Greek philosophers and expands the Academy of Gondeshapur', yearLabel: '531–579 CE', order: 3 },
      { label: 'Exhausting Byzantine-Sasanian War leaves both empires vulnerable', yearLabel: '602–628 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Grand Vizier Bozorgmehr under Shah Khosrow I (c. 550 CE)',
      situation:
        'Greek philosophers fleeing Justinian’s closure of the Academy of Athens arrive at the Persian court alongside Indian physicians and Syriac translators.',
      options: [
        {
          label: 'Sponsor them at the Academy of Gondeshapur to translate Greek, Sanskrit, and Syriac medical and astronomical works into Middle Persian',
          isBest: true,
          feedback:
            'Historically accurate! Gondeshapur became the premier medical and scientific teaching hospital of Late Antiquity.',
        },
        {
          label: 'Close the Silk Road and expel all foreign scholars',
          isBest: false,
          feedback:
            'Sasanian wealth and prestige came from sitting at the crossroads of Eurasian trade and scholarship.',
        },
        {
          label: 'Ban mathematics and hospital training across the empire',
          isBest: false,
          feedback:
            'Khosrow I ("the Immortal Soul") was famous as a patron of science, tax reform, and literature.',
        },
      ],
    },
    quiz: {
      prompt: 'Which Sasanian Persian city housed a famous teaching hospital and academy that blended Greek, Indian, and Persian medical knowledge?',
      options: [
        'Gondeshapur',
        'Reykjavik',
        'Dublin',
        'Machu Picchu',
      ],
      answer: 'Gondeshapur',
      explanation: 'Physicians trained at Gondeshapur later directed the first hospitals and translation programs in Abbasid Baghdad.',
    },
  },
  {
    id: 'level-46',
    levelNumber: 46,
    eraSpan: 'c. 100 CE – 940 CE',
    title: 'The Kingdom of Aksum & the Red Sea Trade',
    subtitle: 'Monumental granite stelae, gold and silver coinage, Ge’ez script, and maritime links between Rome and India.',
    visualType: 'silk-road-caravan',
    video: {
      title: 'The Aksumite Empire of East Africa',
      channel: 'CrashCourse World History',
      youtubeId: 'Yocja_N5s1I',
    },
    story:
      'In the highlands of northern Ethiopia and Eritrea, the Kingdom of Aksum (c. 100–940 CE) rose as one of the four great powers of the 3rd-century world alongside Rome, Persia, and China (as described by the Persian prophet Mani). Through its Red Sea port of Adulis, Aksum exported ivory, frankincense, gold, and emeralds while importing Indian textiles and Roman glass. Aksumite engineers carved 30-meter single-block granite obelisks (stelae), minted gold, silver, and bronze coins bearing Greek and Ge’ez inscriptions, and under King Ezana in the 330s CE became one of the world’s earliest states to adopt Christianity — and later in 615 CE offered sanctuary to the Prophet Muhammad’s earliest companions.',
    tip: 'Aksum was the first sub-Saharan African state to mint its own gold, silver, and bronze coinage, inscribed in both Ge’ez and Greek for international Red Sea merchants.',
    vocabulary: [
      { target: 'Adulis', translation: 'Aksum’s thriving Red Sea port connecting the Ethiopian highlands to Roman Egypt, Arabia, and India' },
      { target: 'King Ezana', translation: '4th-century Aksumite monarch whose trilingual inscriptions in Ge’ez, Sabaean, and Greek chronicle his reign' },
      { target: 'Ge’ez Script', translation: 'Ancient South Semitic alphasyllabary (abugida) still used liturgically in Ethiopia and Eritrea today' },
      { target: 'Aksumite Stelae', translation: 'Towering monolithic granite obelisks carved to resemble multi-story buildings over royal tombs' },
    ],
    timelineEvents: [
      { label: 'Periplus of the Erythraean Sea describes Adulis and Aksum as a major Red Sea trade hub', yearLabel: 'c. 50–100 CE', order: 1 },
      { label: 'Aksum begins minting gold, silver, and bronze coins for international trade', yearLabel: 'c. 270 CE', order: 2 },
      { label: 'King Ezana erects trilingual stone inscriptions and adopts Christianity', yearLabel: 'c. 330 CE', order: 3 },
      { label: 'King Ashama ibn Abjar of Aksum grants asylum to early Muslim refugees from Mecca (First Hijrah)', yearLabel: '615 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Minister of Trade at Adulis & Aksum (c. 320 CE)',
      situation:
        'Merchant ships from Roman Egypt, South Arabia, and western India crowd your Red Sea harbor of Adulis, speaking Greek, Ge’ez, and Prakrit.',
      options: [
        {
          label: 'Mint standardized gold and silver coins with Greek and Ge’ez legends and maintain safe mountain roads from Aksum to Adulis',
          isBest: true,
          feedback:
            'Spot on! Aksumite coinage and bilingual inscriptions made Adulis one of the most trusted ports of the Indian Ocean monsoon network.',
        },
        {
          label: 'Close the port of Adulis and refuse all monsoon shipping',
          isBest: false,
          feedback:
            'Maritime trade between the Mediterranean and India was the lifeblood of Aksum’s prosperity.',
        },
        {
          label: 'Use heavy uncarved boulders as everyday pocket change',
          isBest: false,
          feedback:
            'Portable gold, silver, and bronze coins were essential for high-value Red Sea commerce.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did many Aksumite coins feature inscriptions in Greek alongside indigenous Ge’ez?',
      options: [
        'Because Greek was the common trade language (lingua franca) of Red Sea and eastern Mediterranean merchants',
        'Because Aksum was located on an island in the Baltic Sea',
        'Because Ge’ez had no vowels or consonants',
        'Because Roman emperors forbade the use of gold',
      ],
      answer: 'Because Greek was the common trade language (lingua franca) of Red Sea and eastern Mediterranean merchants',
      explanation: 'Minting coins with Greek inscriptions allowed Aksumite currency to circulate seamlessly among Mediterranean, Arabian, and Indian Ocean traders.',
    },
  },
  {
    id: 'level-47',
    levelNumber: 47,
    eraSpan: 'c. 100 BCE – 750 CE',
    title: 'Teotihuacan & the Classic Zapotec of Monte Albán',
    subtitle: 'The Avenue of the Dead, Pyramid of the Sun, obsidian workshops, and multi-ethnic neighborhoods.',
    visualType: 'americas-precolumbian',
    video: {
      title: 'Teotihuacan: City of the Gods',
      channel: 'CrashCourse World History',
      youtubeId: 'RV03bf86898',
    },
    story:
      'In the central highlands of Mexico, Teotihuacan (c. 100 BCE–650 CE) grew into a planned grid metropolis of 125,000+ residents — one of the six largest cities on Earth at its peak in 450 CE. Along the 2.5-kilometer Avenue of the Dead stood the Pyramid of the Sun, the Pyramid of the Moon, and the Temple of the Feathered Serpent. Remarkably, Teotihuacan built over 2,000 multi-family stone apartment compounds decorated with vibrant murals, hosted diplomatic barrios of Zapotec merchants from Monte Albán (Oaxaca) and Maya envoys from Tikal, and exported green Pachuca obsidian blades across Mesoamerica.',
    tip: 'Unlike most ancient cities where commoners lived in small huts, the majority of Teotihuacan’s citizens lived in spacious, plastered stone apartment compounds with central courtyards and drainage!',
    vocabulary: [
      { target: 'Teotihuacan', translation: 'Planned highland Mexican metropolis laid out on a precise astronomical grid around 100 BCE' },
      { target: 'Avenue of the Dead', translation: 'Monumental north-south civic axis linking the Pyramid of the Moon, Pyramid of the Sun, and Ciudadela' },
      { target: 'Talud-Tablero', translation: 'Signature Teotihuacan architectural style alternating a sloping base (talud) with a vertical panel (tablero)' },
      { target: 'Monte Albán', translation: 'Hilltop Zapotec capital in Oaxaca with astronomical observatories and diplomatic ties to Teotihuacan' },
    ],
    timelineEvents: [
      { label: 'Zapotecs level a mountain ridge in Oaxaca to found Monte Albán', yearLabel: 'c. 500 BCE', order: 1 },
      { label: 'Teotihuacan lays out the Avenue of the Dead and builds the Pyramid of the Sun', yearLabel: 'c. 100–200 CE', order: 2 },
      { label: 'Teotihuacan reaches ~125,000 inhabitants with Zapotec and Maya neighborhoods', yearLabel: 'c. 400–500 CE', order: 3 },
      { label: 'Civic core of Teotihuacan is ritually burned and gradually abandoned, though remembered by the Aztecs', yearLabel: 'c. 600–650 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Urban Planner of Teotihuacan (c. 300 CE)',
      situation:
        'Tens of thousands of obsidian artisans, farmers, and foreign merchants from Oaxaca and the Maya lowlands are moving into your rapidly growing valley city.',
      options: [
        {
          label: 'Align the city grid to the San Juan River, build multi-family stone apartment compounds with drains, and establish dedicated foreign merchant barrios',
          isBest: true,
          feedback:
            'Exactly what Teotihuacan’s planners did! Archaeological excavations of the Oaxaca Barrio and Merchants’ Barrio confirm thriving multi-ethnic neighborhoods.',
        },
        {
          label: 'Refuse to build drainage or housing and ban obsidian trade',
          isBest: false,
          feedback:
            'Pachuca green obsidian and organized urban housing were pillars of Teotihuacan’s success.',
        },
        {
          label: 'Build only a single hut and forbid markets',
          isBest: false,
          feedback:
            'Teotihuacan’s Great Compound functioned as a vast metropolitan marketplace.',
        },
      ],
    },
    quiz: {
      prompt: 'What housing feature made Teotihuacan unique among cities of the ancient world around 400 CE?',
      options: [
        'Over 2,000 stone multi-family apartment compounds with central courtyards, frescoes, and underfloor drainage',
        'Steel skyscrapers with electric elevators',
        'Floating igloos made of Arctic sea ice',
        'Underground bronze submarines',
      ],
      answer: 'Over 2,000 stone multi-family apartment compounds with central courtyards, frescoes, and underfloor drainage',
      explanation: 'Teotihuacan’s standardized apartment compounds provided unusually high-quality urban housing for artisans and families.',
    },
  },
  {
    id: 'level-48',
    levelNumber: 48,
    eraSpan: 'c. 57 BCE – 935 CE',
    title: 'Three Kingdoms Korea & Early Classical Japan',
    subtitle: 'Goguryeo, Baekje, Silla’s Cheomseongdae Observatory, woodblock printing, and Nara/Heian cultural synthesis.',
    visualType: 'east-asian-print',
    video: {
      title: 'Early Korea & Heian Japan',
      channel: 'CrashCourse World History',
      youtubeId: 'ZnZEoOJ-cxE',
    },
    story:
      'Across the Korean Peninsula, the Three Kingdoms of Goguryeo, Baekje, and Silla (c. 57 BCE–668 CE) forged a vibrant synthesis of metallurgy, astronomy, Buddhism, and statecraft. Under Queen Seondeok of Silla (r. 632–647), royal astronomers built the stone Cheomseongdae Observatory in Gyeongju — the oldest surviving astronomical observatory in East Asia — and Korean monks printed the Mugujeonggwang Great Dharani Sutra (before 751 CE), the world’s oldest surviving woodblock print. Craftsmen, scholars, and Buddhist teachers from Baekje and Goguryeo also crossed the sea to Asuka and Nara Japan, helping inspire the Todai-ji temple, kana syllabaries, and Murasaki Shikibu’s *The Tale of Genji* (c. 1008 CE).',
    tip: 'Written around 1008 CE by court lady Murasaki Shikibu in Heian-kyo (Kyoto), *The Tale of Genji* is widely recognized as the world’s first psychological novel.',
    vocabulary: [
      { target: 'Cheomseongdae (c. 634 CE)', translation: 'Bottle-shaped granite astronomical tower in Gyeongju built under Queen Seondeok of Silla' },
      { target: 'Baekje & Silla', translation: 'Korean kingdoms famous for gilt-bronze metalwork, maritime diplomacy, and Buddhist scholarship' },
      { target: 'Kana Syllabaries', translation: 'Phonetic Japanese scripts (Hiragana and Katakana) developed during the Heian period' },
      { target: 'The Tale of Genji', translation: 'Masterpiece of Heian Japanese literature authored by Murasaki Shikibu around 1008 CE' },
    ],
    timelineEvents: [
      { label: 'Goguryeo, Baekje, and Silla consolidate the Three Kingdoms period in Korea', yearLabel: 'c. 300–600 CE', order: 1 },
      { label: 'Queen Seondeok of Silla constructs the Cheomseongdae astronomical observatory', yearLabel: 'c. 634 CE', order: 2 },
      { label: 'Dharani Sutra woodblock scroll is sealed inside Bulguksa’s Seokgatap pagoda in Gyeongju', yearLabel: '751 CE', order: 3 },
      { label: 'Murasaki Shikibu writes The Tale of Genji at the imperial court of Heian-kyo (Kyoto)', yearLabel: 'c. 1008 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Royal Astronomer under Queen Seondeok at Gyeongju (634 CE)',
      situation:
        'Farmers across Silla need accurate seasonal calendars for rice planting, and the court wants a permanent observatory to track solar solstices and eclipses.',
      options: [
        {
          label: 'Construct the 362-stone Cheomseongdae tower aligned to the solstices with 27 courses of granite',
          isBest: true,
          feedback:
            'Magnificent! Cheomseongdae’s 362 stones represent the days of the lunar year, and the tower still stands in Gyeongju more than 1,390 years later.',
        },
        {
          label: 'Guess the planting season by flipping a coin',
          isBest: false,
          feedback:
            'Rice agriculture depended on accurate solar and lunar calendars.',
        },
        {
          label: 'Outlaw astronomy and close all workshops',
          isBest: false,
          feedback:
            'Queen Seondeok actively patronized astronomy, architecture, and scholarship.',
        },
      ],
    },
    quiz: {
      prompt: 'What is the Cheomseongdae structure built in Gyeongju during the reign of Queen Seondeok of Silla (c. 634 CE)?',
      options: [
        'The oldest surviving astronomical observatory in East Asia',
        'A 19th-century steam railway station',
        'An underground Roman amphitheater',
        'A medieval windmill in Holland',
      ],
      answer: 'The oldest surviving astronomical observatory in East Asia',
      explanation: 'Built of 362 granite blocks in Silla’s capital of Gyeongju, Cheomseongdae tracked stars, equinoxes, and agricultural seasons.',
    },
  },
  {
    id: 'level-49',
    levelNumber: 49,
    eraSpan: 'c. 650 CE – 1500 CE',
    title: 'Srivijaya, Majapahit & the Maritime Spice Crossroads',
    subtitle: 'The Strait of Malacca, Borobudur, Angkor Wat’s hydraulic city, and Southeast Asian monsoon trade.',
    visualType: 'indian-ocean-monsoon',
    video: {
      title: 'Indian Ocean Trade & Southeast Asia',
      channel: 'CrashCourse World History',
      youtubeId: 'a6XtBLDmPA0',
    },
    story:
      'Every ship sailing between the Indian Ocean and the South China Sea had to pass through the Strait of Malacca or the Sunda Strait, where seasonal monsoon winds reversed twice a year. Mastering these waters, the Buddhist maritime empire of Srivijaya (c. 650–1200s CE, based at Palembang on Sumatra) and later the Javanese empire of Majapahit (1293–c. 1500) turned Indonesia into a global hub for cloves, nutmeg, camphor, Chinese porcelain, and Indian cotton. On Java, the Sailendra dynasty erected Borobudur (c. 800 CE) with 2,672 relief panels, while on the mainland the Khmer Empire engineered Angkor’s vast reservoirs (barays) and Angkor Wat.',
    tip: 'Cloves and nutmeg originally grew nowhere else on Earth except the volcanic Maluku ("Spice") Islands of eastern Indonesia — meaning every clove in medieval Cairo, Venice, or Beijing started its journey in Indonesian waters!',
    vocabulary: [
      { target: 'Strait of Malacca', translation: 'Strategic maritime funnel between Sumatra and the Malay Peninsula linking the Indian and Pacific oceans' },
      { target: 'Srivijaya', translation: 'Sumatran thalassocracy that regulated Malacca Strait shipping and hosted Buddhist scholars like Yijing' },
      { target: 'Borobudur (c. 800 CE)', translation: 'Monumental nine-tiered Buddhist mandala temple in central Java built from two million volcanic stone blocks' },
      { target: 'Angkor & Barays', translation: 'Khmer capital in Cambodia sustained by colossal artificial reservoirs for year-round rice harvests' },
    ],
    timelineEvents: [
      { label: 'Chinese monk Yijing studies Sanskrit with 1,000 scholars at Palembang in Srivijaya', yearLabel: '671 CE', order: 1 },
      { label: 'Sailendra builders complete the terraced stone monument of Borobudur on Java', yearLabel: 'c. 800 CE', order: 2 },
      { label: 'Khmer engineers construct Angkor Wat and the West Baray reservoir in Cambodia', yearLabel: 'c. 1050–1150 CE', order: 3 },
      { label: 'Prime Minister Gajah Mada expands the Javanese maritime empire of Majapahit', yearLabel: '1336–1364 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Harbor Master of Srivijaya at Palembang (c. 750 CE)',
      situation:
        'Arab dhows, Indian merchantmen, and Tang Chinese junks must wait months in the Strait of Malacca for the monsoon winds to shift.',
      options: [
        {
          label: 'Provide safe harbors, fair warehousing, pirate-free sea lanes, and translation services for waiting fleets',
          isBest: true,
          feedback:
            'Brilliant maritime strategy! Srivijaya thrived by making its ports the safest, best-supplied monsoon stopover in Asia.',
        },
        {
          label: 'Plunder every visiting merchant ship so they never return',
          isBest: false,
          feedback:
            'If merchants felt unsafe, they shifted to rival ports.',
        },
        {
          label: 'Refuse to trade spices, gold, or porcelain',
          isBest: false,
          feedback:
            'Srivijaya’s prosperity came from connecting Maluku spices with Indian and Chinese markets.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did ships traveling between India and China regularly stop for months in ports along the Strait of Malacca?',
      options: [
        'They waited for the seasonal reversal of the Indian Ocean and South China Sea monsoon winds',
        'They needed to wait for the sea to freeze solid',
        'They were waiting for coal deliveries from Newcastle',
        'The Strait was blocked by a stone wall',
      ],
      answer: 'They waited for the seasonal reversal of the Indian Ocean and South China Sea monsoon winds',
      explanation: 'Northeast winter monsoons and southwest summer monsoons dictated sailing schedules, making Malacca Strait ports natural entrepôts.',
    },
  },
  {
    id: 'level-50',
    levelNumber: 50,
    eraSpan: 'c. 850 CE – 1279 CE',
    title: 'The Chola Dynasty & Indian Ocean Maritime Networks',
    subtitle: 'Brihadisvara Temple at Thanjavur, lost-wax bronzes, merchant guilds, and village self-government.',
    visualType: 'indian-ocean-monsoon',
    video: {
      title: 'The Chola Empire & Maritime India',
      channel: 'CrashCourse World History',
      youtubeId: '8Nn5uqE3C9w',
    },
    story:
      'In southern India, the Chola Dynasty (c. 850–1279 CE) under Rajaraja I and Rajendra I created one of the most sophisticated maritime, artistic, and administrative states of the medieval world. At Thanjavur in 1010 CE, Rajaraja completed the Brihadisvara Temple with a 66-meter granite vimana tower topped by an 80-ton capstone. Chola bronze sculptors perfected the lost-wax (*cire perdue*) technique, casting iconic Nataraja figures, while merchant guilds like the *Ayyavole 500* and *Manigramam* sailed across the Bay of Bengal to Sri Lanka, Sumatra, and Song China. Equally remarkable, the Uttaramerur temple inscriptions (920 CE) record detailed rules for electing village council committees by secret ballot placed in clay pots (*Kudavolai*).',
    tip: 'The 920 CE Uttaramerur inscriptions in Tamil Nadu spell out qualifications, term limits, financial audits, and pot-ballot election rules for local village committees (*sabhas*)!',
    vocabulary: [
      { target: 'Brihadisvara Temple (1010 CE)', translation: 'Monumental granite Chola temple at Thanjavur built by Rajaraja I without mortar' },
      { target: 'Kudavolai System', translation: 'Chola village governance method using palm-leaf ballots drawn from a clay pot to select local committees' },
      { target: 'Ayyavole & Manigramam', translation: 'Powerful South Indian merchant guilds operating across the Indian Ocean and Southeast Asia' },
      { target: 'Chola Lost-Wax Bronzes', translation: 'Exquisite solid-bronze sculptures cast from beeswax models that could never be duplicated' },
    ],
    timelineEvents: [
      { label: 'Vijayalaya Chola captures Thanjavur and establishes the imperial Chola line', yearLabel: 'c. 850 CE', order: 1 },
      { label: 'Uttaramerur inscriptions codify palm-leaf pot ballots (Kudavolai) for village councils', yearLabel: '920 CE', order: 2 },
      { label: 'Rajaraja Chola I consecrates the granite Brihadisvara Temple at Thanjavur', yearLabel: '1010 CE', order: 3 },
      { label: 'Chola diplomatic and trade missions sail to the Song Dynasty court in China', yearLabel: '1015–1077 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Village Assembly (Sabha) Overseer at Uttaramerur (920 CE)',
      situation:
        'Your agricultural town needs fair committees to manage irrigation tanks, gardens, and temple accounts without corruption or nepotism.',
      options: [
        {
          label: 'Inscribe clear eligibility rules on the temple wall, use Kudavolai palm-leaf ballots, and require annual public financial audits',
          isBest: true,
          feedback:
            'Exact historical record! The Uttaramerur inscriptions required candidates to declare their assets, serve fixed terms, and keep clean accounts.',
        },
        {
          label: 'Let irrigation tanks silt up and forbid record-keeping',
          isBest: false,
          feedback:
            'Tank irrigation in the Kaveri basin required constant organized maintenance.',
        },
        {
          label: 'Appoint officials for life with no financial oversight',
          isBest: false,
          feedback:
            'Chola village constitutions explicitly disqualified anyone who failed to submit public accounts.',
        },
      ],
    },
    quiz: {
      prompt: 'What did the 920 CE Uttaramerur temple inscriptions in Chola South India document?',
      options: [
        'Constitutional rules for electing local village committees (sabhas) using palm-leaf ballots in a clay pot (Kudavolai)',
        'A treaty with the Aztec Empire',
        'Instructions for building a coal-fired locomotive',
        'The discovery of Antarctica',
      ],
      answer: 'Constitutional rules for electing local village committees (sabhas) using palm-leaf ballots in a clay pot (Kudavolai)',
      explanation: 'Carved in granite in Tamil Nadu, the Uttaramerur inscriptions detail committee elections, qualifications, and anti-corruption rules.',
    },
  },
  {
    id: 'level-51',
    levelNumber: 51,
    eraSpan: '711 CE – 1492 CE',
    title: 'Al-Andalus & the Toledo School of Translators',
    subtitle: 'Córdoba’s libraries and streetlamps, Ibn Rushd (Averroes), Maimonides, and the bridge of Mediterranean learning.',
    visualType: 'islamic-golden-age',
    video: {
      title: 'Al-Andalus & Medieval Spain',
      channel: 'CrashCourse World History',
      youtubeId: 'QW_KAUuUgG0',
    },
    story:
      'In 10th-century Córdoba, capital of Umayyad Al-Andalus on the Iberian Peninsula, paved streets were lit by oil lamps, water flowed through public baths and orange groves via hydraulic wheels (*norias*), and Caliph al-Hakam II’s royal library cataloged over 400,000 volumes. Muslim, Jewish, and Christian scholars worked side by side: surgeon Al-Zahrawi wrote a 30-volume illustrated medical encyclopedia (*Kitab al-Tasrif*), philosopher Ibn Rushd (Averroes) and Jewish polymath Maimonides harmonized Aristotle with faith, and later at the Toledo School of Translators (12th–13th centuries), Gerard of Cremona and his colleagues translated Arabic editions of Euclid, Ptolemy, Al-Khwarizmi, and Ibn Sina into Latin and Castilian — igniting the rise of European universities.',
    tip: 'When European scholars at Paris, Bologna, and Oxford first read Aristotle, Euclid, and Galen in the 12th century, they read Latin translations made in Toledo and Sicily from Arabic manuscripts!',
    vocabulary: [
      { target: 'Córdoba', translation: '10th-century capital of Al-Andalus renowned for its Great Mosque, libraries, and hydraulic engineering' },
      { target: 'Al-Zahrawi (Abulcasis)', translation: 'Andalusian pioneer of surgery who designed over 200 surgical instruments including catgut sutures' },
      { target: 'Ibn Rushd & Maimonides', translation: '12th-century Córdoba-born philosophers whose commentaries shaped Islamic, Jewish, and Christian thought' },
      { target: 'Toledo School of Translators', translation: 'Multilingual teams of Jewish, Muslim, and Christian scholars who translated Arabic science into Latin' },
    ],
    timelineEvents: [
      { label: 'Abd al-Rahman I establishes the Umayyad Emirate at Córdoba and begins the Mezquita', yearLabel: '756–785 CE', order: 1 },
      { label: 'Al-Hakam II assembles a 400,000-volume library and Al-Zahrawi writes Kitab al-Tasrif', yearLabel: 'c. 970–1000 CE', order: 2 },
      { label: 'Ibn Rushd (Averroes) and Maimonides write their philosophical masterpieces', yearLabel: 'c. 1160–1195 CE', order: 3 },
      { label: 'Toledo translators render Arabic astronomy, algebra, and medicine into Latin and Castilian', yearLabel: 'c. 1130–1280 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Director of the Toledo Translation Workshop (c. 1175 CE)',
      situation:
        'Students from Italy, France, and England arrive in Toledo eager to read Al-Khwarizmi’s algebra, Ibn Sina’s Canon of Medicine, and Ptolemy’s Almagest, which exist in Toledo’s Arabic libraries.',
      options: [
        {
          label: 'Pair Arabic-speaking Jewish and Mozarabic scholars with Latin scribes to translate the scientific library accurately',
          isBest: true,
          feedback:
            'Historically exact! This collaborative two-step translation method in Toledo transmitted centuries of Greco-Arabic-Indian science to Europe.',
        },
        {
          label: 'Lock the libraries and burn all medical and mathematical books',
          isBest: false,
          feedback:
            'Toledo became famous precisely because it preserved and translated its multilingual libraries.',
        },
        {
          label: 'Refuse to translate any geometry or medicine',
          isBest: false,
          feedback:
            'Gerard of Cremona alone translated over 70 Arabic scientific works in Toledo.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Toledo School of Translators in 12th- and 13th-century Spain transform European education?',
      options: [
        'Multilingual teams translated Arabic manuscripts of mathematics, medicine, astronomy, and Aristotle into Latin for emerging European universities',
        'They invented the steam locomotive in 1150 CE',
        'They banned the use of paper and Hindu-Arabic numerals',
        'They closed every university in Italy and France',
      ],
      answer: 'Multilingual teams translated Arabic manuscripts of mathematics, medicine, astronomy, and Aristotle into Latin for emerging European universities',
      explanation: 'The translations produced in Toledo and Sicily provided the core curriculum for medieval universities such as Bologna, Paris, and Oxford.',
    },
  },
  {
    id: 'level-52',
    levelNumber: 52,
    eraSpan: 'c. 900 CE – 1450 CE',
    title: 'Cahokia, Ancestral Puebloans & North American Networks',
    subtitle: 'Monks Mound on the Mississippi, Chaco Canyon’s Great Houses, and continental copper-and-shell trade.',
    visualType: 'americas-precolumbian',
    video: {
      title: 'Native American Societies Before 1492',
      channel: 'CrashCourse US History',
      youtubeId: '6E9WU9TGrec',
    },
    story:
      'Near the confluence of the Mississippi, Missouri, and Illinois rivers (across from modern St. Louis), the city of Cahokia (c. 1050–1350 CE) rose as the largest urban center north of Mexico, with 15,000–20,000 inhabitants—larger than London in 1100 CE. At its heart stood Monks Mound, a 30-meter terraced earthen pyramid whose base covers 5.6 hectares (larger in footprint than the Great Pyramid of Giza), alongside "Woodhenge" solar calendar circles. Meanwhile, in the arid Four Corners region of the American Southwest, Ancestral Puebloans engineered Chaco Canyon’s multi-story stone Great Houses (such as Pueblo Bonito with 650+ rooms) and straight ceremonial roads.',
    tip: 'Cahokia sat at the hub of a continental river trade network: Lake Superior copper, Gulf of Mexico lightning whelk shells, Appalachian mica, and Great Plains chert have all been excavated in its plazas!',
    vocabulary: [
      { target: 'Cahokia', translation: 'Mississippian metropolis near the Mississippi-Missouri river confluence that peaked around 1050–1250 CE' },
      { target: 'Monks Mound', translation: 'Monumental 30-meter, four-terraced earthen platform mound at the center of Cahokia’s Grand Plaza' },
      { target: 'Woodhenge', translation: 'Timber circles at Cahokia aligned to track equinoxes and summer/winter solstices' },
      { target: 'Pueblo Bonito (Chaco Canyon)', translation: 'D-shaped five-story stone Great House in New Mexico with kivas and solar-lunar alignments' },
    ],
    timelineEvents: [
      { label: 'Ancestral Puebloans begin constructing Pueblo Bonito and Great Houses in Chaco Canyon', yearLabel: 'c. 850–1150 CE', order: 1 },
      { label: 'Cahokia undergoes a rapid urban "Big Bang" around its Grand Plaza and Monks Mound', yearLabel: 'c. 1050 CE', order: 2 },
      { label: 'Cahokia’s Woodhenge solar circles and continental river trade reach their peak', yearLabel: 'c. 1100–1200 CE', order: 3 },
      { label: 'Haudenosaunee (Iroquois) Confederacy unites nations under the Great Law of Peace', yearLabel: 'c. 1142–1450 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Agronomist & Plaza Planner at Cahokia (c. 1100 CE)',
      situation:
        'Twenty thousand people live in and around Cahokia, requiring reliable harvests that resist soil exhaustion.',
      options: [
        {
          label: 'Intercrop the "Three Sisters" — maize, climbing beans (which fix nitrogen), and broad-leafed squash (which retains moisture) — and trade along the rivers',
          isBest: true,
          feedback:
            'Agronomic brilliance! Companion planting of maize, beans, and squash sustained high populations across North America.',
        },
        {
          label: 'Burn all canoes and refuse to trade along the Mississippi River',
          isBest: false,
          feedback:
            'Cahokia’s strategic location at the meeting of three great rivers powered its continental reach.',
        },
        {
          label: 'Plant crops only on solid rock in midwinter',
          isBest: false,
          feedback:
            'Floodplain silt and solar Woodhenge calendars guided fertile spring planting.',
        },
      ],
    },
    quiz: {
      prompt: 'How does the base area of Cahokia’s Monks Mound (in Illinois) compare to the Great Pyramid of Giza?',
      options: [
        'Monks Mound covers ~5.6 hectares (14 acres) at its base, a larger footprint than the Great Pyramid of Giza',
        'It is the size of a single tennis court',
        'It was built entirely out of cast iron in 1889',
        'It floats on Lake Michigan',
      ],
      answer: 'Monks Mound covers ~5.6 hectares (14 acres) at its base, a larger footprint than the Great Pyramid of Giza',
      explanation: 'Constructed from an estimated 600,000+ cubic meters of basket-carried earth, Monks Mound is the largest pre-Columbian earthwork in the Americas.',
    },
  },
  {
    id: 'level-53',
    levelNumber: 53,
    eraSpan: 'c. 1000 CE – 1500 CE',
    title: 'The Swahili Coast & Great Zimbabwe',
    subtitle: 'Kilwa Kisiwani, coral-stone architecture, Indian Ocean dhow trade, and the dry-stone enclosures of Zimbabwe.',
    visualType: 'indian-ocean-monsoon',
    video: {
      title: 'Int’l Commerce, Kilwa & Great Zimbabwe',
      channel: 'CrashCourse World History',
      youtubeId: 'a6XtBLDmPA0',
    },
    story:
      'Along 3,000 kilometers of East Africa’s Indian Ocean littoral — from Mogadishu and Lamu to Mombasa, Zanzibar, Kilwa Kisiwani, and Sofala — dozens of Swahili city-states flourished between 1000 and 1500 CE. Speaking Kiswahili (a Bantu language enriched with Arabic, Persian, and Gujarati maritime vocabulary), Swahili merchants built multi-story houses and mosques from carved Porites coral stone, minted copper and silver coins, and linked the gold- and ivory-producing interior plateau of Great Zimbabwe (c. 1100–1450 CE) with ports in Arabia, India, and Ming China. When Moroccan traveler Ibn Battuta visited Kilwa in 1331, he praised it as one of the most finely built cities in the world.',
    tip: 'Great Zimbabwe’s 11-meter-high Great Enclosure walls were built from nearly one million shaped granite blocks fitted together with zero mortar — and the modern nation of Zimbabwe takes its name directly from *Dzimba-dza-mabwe* ("Houses of Stone")!',
    vocabulary: [
      { target: 'Kilwa Kisiwani', translation: 'Island Swahili city-state off Tanzania famous for the palace of Husuni Kubwa and gold trade from Sofala' },
      { target: 'Great Zimbabwe', translation: 'Monumental dry-stone capital on the southern African plateau housing 18,000 people at its peak' },
      { target: 'Kiswahili', translation: 'Bantu language of the East African coast that became the trade lingua franca of the western Indian Ocean' },
      { target: 'Lateen-Rigged Dhow', translation: 'Ocean-going wooden vessel with triangular sails stitched from coconut coir that rode the monsoon winds' },
    ],
    timelineEvents: [
      { label: 'Bantu-speaking maritime towns along the East African coast develop Swahili culture and coral architecture', yearLabel: 'c. 900–1050 CE', order: 1 },
      { label: 'Builders on the Zimbabwe plateau erect the Hill Complex and Great Enclosure without mortar', yearLabel: 'c. 1100–1350 CE', order: 2 },
      { label: 'Ibn Battuta visits Mogadishu, Mombasa, and Kilwa Kisiwani, praising their architecture and hospitality', yearLabel: '1331 CE', order: 3 },
      { label: 'Malindi and Mombasa exchange envoys and a giraffe with Ming China’s treasure fleet', yearLabel: '1414–1418 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Merchant-Ruler of Kilwa Kisiwani (c. 1320 CE)',
      situation:
        'Gold and ivory caravans arrive at your southern port of Sofala from the highlands of Great Zimbabwe, while monsoon dhows from Oman, Gujarat, and China approach Kilwa.',
      options: [
        {
          label: 'Maintain peaceful trade treaties with inland Zimbabwean suppliers, mint local coinage, and host visiting Indian Ocean merchants in coral-stone guesthouses',
          isBest: true,
          feedback:
            'Historically accurate! Cooperative links between highland producers and coastal Swahili ports enriched both regions for centuries.',
        },
        {
          label: 'Cut off all contact with the interior plateau and sink incoming dhows',
          isBest: false,
          feedback:
            'Kilwa’s prosperity depended on bridging the African interior with the Indian Ocean monsoon network.',
        },
        {
          label: 'Build walls out of melting snow',
          isBest: false,
          feedback:
            'Swahili builders used durable carved coral stone, while Great Zimbabwe used fitted granite blocks.',
        },
      ],
    },
    quiz: {
      prompt: 'How were the 11-meter-high granite walls of the Great Enclosure at Great Zimbabwe constructed?',
      options: [
        'By carefully shaping and stacking granite blocks with dry-stone engineering and no mortar',
        'By pouring reinforced Portland concrete in 1920',
        'By riveting cast-iron plates together',
        'By carving a single hollow iceberg',
      ],
      answer: 'By carefully shaping and stacking granite blocks with dry-stone engineering and no mortar',
      explanation: 'Shona masons split granite exfoliation slabs using fire and water and fitted nearly a million blocks together without mortar.',
    },
  },
  {
    id: 'level-54',
    levelNumber: 54,
    eraSpan: '1088 CE – 1450 CE',
    title: 'Medieval Universities, Guilds & the Hanseatic League',
    subtitle: 'Bologna, Paris, Oxford, mechanical town clocks, stained-glass cathedrals, and Baltic-North Sea commerce.',
    visualType: 'renaissance-Dome',
    video: {
      title: 'The Medieval University & Commercial Revival',
      channel: 'CrashCourse History of Science',
      youtubeId: 'YcQa22d97k4',
    },
    story:
      'During the High Middle Ages, European towns experienced a dynamic urban revival. Students and teachers organized self-governing guilds (*universitates*) at Bologna (1088), Paris (c. 1150), and Oxford (1096) to study law, medicine, logic, and astronomy — fueled by newly translated Arabic and Greek manuscripts from Toledo and Sicily. Master masons introduced pointed arches, ribbed vaults, and flying buttresses to fill Gothic cathedrals like Chartres with stained glass. Meanwhile, across the North and Baltic seas, nearly 200 merchant cities from Lübeck and Bergen to Gdańsk and Novgorod formed the Hanseatic League, using wide-hulled *cog* ships, maritime insurance, and mechanical town-hall clocks.',
    tip: 'The Latin word *universitas* originally meant "guild" or "corporation" of students and masters — giving universities legal autonomy from local feudal lords!',
    vocabulary: [
      { target: 'Universitas', translation: 'Self-governing guild of scholars and students with legal charters to grant teaching licenses (degrees)' },
      { target: 'Flying Buttress', translation: 'Exterior stone arch support that carried roof weight outward, allowing tall stained-glass cathedral walls' },
      { target: 'Hanseatic League', translation: 'Confederation of Northern European merchant cities linked by maritime trade from London and Bergen to Novgorod' },
      { target: 'Verge-and-Foliot Escapement', translation: '13th-century mechanical gear mechanism that made weight-driven town tower clocks possible' },
    ],
    timelineEvents: [
      { label: 'University of Bologna is founded as a student-led guild for legal studies', yearLabel: '1088 CE', order: 1 },
      { label: 'Gothic architecture debuts at Saint-Denis and Chartres with pointed arches and flying buttresses', yearLabel: '1144–1194 CE', order: 2 },
      { label: 'Lübeck and Hamburg form the core of the Hanseatic League; Bryggen wharf thrives in Bergen', yearLabel: '1241–1360 CE', order: 3 },
      { label: 'Mechanical weight-driven tower clocks begin striking equal hours in European cities', yearLabel: 'c. 1280–1335 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Master Architect of a Cathedral & University Town (c. 1220 CE)',
      situation:
        'Townspeople want a cathedral flooded with coloured light rather than dark, thick Romanesque walls, and university students need affordable copies of textbooks.',
      options: [
        {
          label: 'Use pointed arches, ribbed vaults, and external flying buttresses for the cathedral, and organize stationers to copy manuscripts by the pecia (piece) system',
          isBest: true,
          feedback:
            'Historically spot-on! Flying buttresses carried lateral thrust outside the walls, and the university pecia system let multiple scribes copy sections of a textbook simultaneously.',
        },
        {
          label: 'Remove all stone supports and hope a heavy stone roof floats on air',
          isBest: false,
          feedback:
            'Without buttresses and ribbed vaults, high stone roofs collapse outward.',
        },
        {
          label: 'Expel all students and ban reading',
          isBest: false,
          feedback:
            'Medieval cities competed fiercely to attract universities and their scholars.',
        },
      ],
    },
    quiz: {
      prompt: 'What structural innovation allowed Gothic cathedrals like Chartres and Notre-Dame to replace thick load-bearing walls with tall stained-glass windows?',
      options: [
        'Pointed arches, ribbed vaults, and external flying buttresses',
        'Titanium suspension cables',
        'Inflatable rubber pillars',
        'Removing the roof entirely',
      ],
      answer: 'Pointed arches, ribbed vaults, and external flying buttresses',
      explanation: 'Flying buttresses transferred the outward thrust of high stone vaults across open space to exterior piers, freeing the walls for glass.',
    },
  },
  {
    id: 'level-55',
    levelNumber: 55,
    eraSpan: '1368 CE – 1644 CE',
    title: 'Ming China: Zheng He’s Treasure Fleets & Global Silver',
    subtitle: 'Nanjing and the Forbidden City, blue-and-white Jingdezhen porcelain, seven Indian Ocean voyages, and the Single Whip tax.',
    visualType: 'east-asian-print',
    video: {
      title: '15th Century Mariners: Zheng He & Ming China',
      channel: 'CrashCourse World History',
      youtubeId: 'NjEGncridoQ',
    },
    story:
      'After founding the Ming Dynasty in 1368, China rebuilt the Grand Canal, constructed the Forbidden City in Beijing, and fired world-famous cobalt blue-and-white porcelain at the kilns of Jingdezhen. Between 1405 and 1433, Admiral Zheng He led seven monumental diplomatic and trade expeditions across the South China Sea and Indian Ocean — reaching Java, Sri Lanka, Calicut, Hormuz, Aden, and the Swahili coast of East Africa (Malindi and Mombasa) with fleets of over 250 vessels and 27,000 sailors. In the 1570s, the Ming "Single Whip Reform" required taxes to be paid in silver, turning China into the ultimate sink for silver mined in Japan and Spanish colonial Potosí and Mexico.',
    tip: 'When Spanish galleons sailed across the Pacific from Acapulco to Manila after 1565, they carried American silver to buy Ming silk and porcelain — linking the Americas, Europe, and Asia into the first truly global currency loop!',
    vocabulary: [
      { target: 'Admiral Zheng He', translation: 'Ming commander who led seven Indian Ocean treasure-fleet voyages between 1405 and 1433' },
      { target: 'Jingdezhen Porcelain', translation: 'High-fired translucent ceramic painted with cobalt blue that became a global luxury export' },
      { target: 'Grand Canal Restoration (1411)', translation: 'Reconstruction of 1,776 km of inland locks and waterways linking the Yangtze grain belt to Beijing' },
      { target: 'Single Whip Reform (c. 1580)', translation: 'Ming fiscal policy consolidating land and labor taxes into a single payment in silver bullion' },
    ],
    timelineEvents: [
      { label: 'Zhu Yuanzhang (Hongwu Emperor) establishes the Ming Dynasty with its initial capital at Nanjing', yearLabel: '1368 CE', order: 1 },
      { label: 'Admiral Zheng He leads seven Indian Ocean expeditions reaching India, Arabia, and East Africa', yearLabel: '1405–1433 CE', order: 2 },
      { label: 'Forbidden City is completed in Beijing and the restored Grand Canal carries 400,000 tons of grain yearly', yearLabel: '1420 CE', order: 3 },
      { label: 'Single Whip Reform and Manila Galleon trade link Ming silk and porcelain to global silver flows', yearLabel: '1571–1581 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Hydraulic Engineer on the Ming Grand Canal (1411 CE)',
      situation:
        'The capital is moving north to Beijing, which needs 400,000 tons of rice each year from the fertile Yangtze valley, but the canal crosses the higher elevation of Shandong.',
      options: [
        {
          label: 'Construct pound locks and diversion dams at Nanwang to divide water flow north and south across the Shandong summit',
          isBest: true,
          feedback:
            'Engineering triumph! Song Li and farmer Bai Ying designed the Nanwang water-diversion hub in 1411, keeping the Grand Canal navigable year-round.',
        },
        {
          label: 'Carry all 400,000 tons of rice on foot in small baskets',
          isBest: false,
          feedback:
            'Inland barge transport on the Grand Canal was vastly more efficient than overland porters.',
        },
        {
          label: 'Abandon agriculture in the Yangtze valley',
          isBest: false,
          feedback:
            'The Yangtze delta was the agricultural powerhouse of the empire.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the Ming Dynasty’s "Single Whip" tax reform of the late 16th century impact world trade?',
      options: [
        'By requiring Chinese taxes to be paid in silver, it created massive global demand for silver from Japan and Spanish Americas traded for Chinese silk and porcelain',
        'It outlawed the manufacture of porcelain and silk',
        'It replaced all coins with seashells from the Baltic Sea',
        'It closed the Grand Canal permanently',
      ],
      answer: 'By requiring Chinese taxes to be paid in silver, it created massive global demand for silver from Japan and Spanish Americas traded for Chinese silk and porcelain',
      explanation: 'High silver prices in Ming China drew silver across both the Atlantic-Indian Ocean route and the trans-Pacific Manila Galleon route.',
    },
  },
  {
    id: 'level-56',
    levelNumber: 56,
    eraSpan: '1453 CE – 1683 CE',
    title: 'Ottoman, Safavid & Mughal Empires: Early Modern Synthesis',
    subtitle: 'Mimar Sinan’s domes, Isfahan’s Naqsh-e Jahan Square, Akbar’s house of interfaith dialogue, and the Taj Mahal.',
    visualType: 'islamic-golden-age',
    video: {
      title: 'The Mughal, Safavid & Ottoman Empires',
      channel: 'CrashCourse World History',
      youtubeId: 'nbuM0aJjVgE',
    },
    story:
      'In the 16th and 17th centuries, three cosmopolitan empires spanned from the Danube to the Bay of Bengal: the Ottoman Empire (centered at Istanbul), Safavid Persia (centered at Isfahan), and Mughal India (centered at Agra and Delhi). In Istanbul, royal architect Mimar Sinan engineered earthquake-resistant domes at the Süleymaniye and Selimiye mosques. In Safavid Iran, Shah Abbas I built Isfahan’s vast Naqsh-e Jahan Square, inspiring the proverb *"Isfahan is half the world."* In Mughal India — which generated nearly 25% of global GDP around 1650 — Emperor Akbar founded the *Ibadat Khana* ("House of Worship") for Hindu, Muslim, Jain, Zoroastrian, and Christian scholars to debate peacefully, and Shah Jahan commissioned the white marble Taj Mahal (1632–1653).',
    tip: 'Around 1600–1700 CE, Mughal India was the world’s leading exporter of cotton textiles (calico, muslin, chintz), generating roughly one-quarter of total world manufacturing output!',
    vocabulary: [
      { target: 'Mimar Sinan (c. 1490–1588)', translation: 'Chief Ottoman imperial architect who designed over 300 structures including the Selimiye Mosque in Edirne' },
      { target: 'Naqsh-e Jahan Square (Isfahan)', translation: 'Monumental Safavid urban plaza uniting bazaar, royal mosque, palace, and artisans' },
      { target: 'Sulh-i-Kul ("Universal Peace")', translation: 'Mughal Emperor Akbar’s policy of religious tolerance, equal citizenship, and interfaith dialogue' },
      { target: 'Taj Mahal (1632–1653)', translation: 'Symmetrical white Makrana marble mausoleum in Agra blending Persian, Indian, and Islamic architecture' },
    ],
    timelineEvents: [
      { label: 'Mehmed II makes Constantinople (Istanbul) the multi-ethnic Ottoman capital', yearLabel: '1453 CE', order: 1 },
      { label: 'Emperor Akbar establishes the Ibadat Khana interfaith forum and abolishes discriminatory taxes in Mughal India', yearLabel: '1575–1580 CE', order: 2 },
      { label: 'Shah Abbas I lays out Naqsh-e Jahan Square and the 33-arch Si-o-se-pol bridge in Isfahan', yearLabel: '1598–1602 CE', order: 3 },
      { label: 'Ustad Ahmad Lahauri and 20,000 artisans complete the Taj Mahal in Agra', yearLabel: '1632–1653 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Imperial Advisor to Mughal Emperor Akbar at Fatehpur Sikri (1579 CE)',
      situation:
        'Your empire of over 100 million people includes Hindus, Muslims, Sikhs, Jains, Zoroastrians, and Christians, and regional governors ask how to maintain lasting harmony and fair taxation.',
      options: [
        {
          label: 'Proclaim Sulh-i-Kul (Universal Peace), abolish discriminatory religious taxes, recruit officials on merit, and measure land accurately for fair revenue',
          isBest: true,
          feedback:
            'Historically accurate! Akbar’s religious tolerance and Raja Todar Mal’s Zabt land-revenue survey created a century of stability and economic boom.',
        },
        {
          label: 'Persecute the majority of the population and ban cotton weaving',
          isBest: false,
          feedback:
            'Intolerance later weakened the empire, whereas Akbar’s pluralism strengthened it.',
        },
        {
          label: 'Outlaw architecture, painting, and music',
          isBest: false,
          feedback:
            'Mughal workshops produced masterpieces of miniature painting, architecture, and classical music.',
        },
      ],
    },
    quiz: {
      prompt: 'What was the principle of "Sulh-i-Kul" championed by Mughal Emperor Akbar in 16th-century India?',
      options: [
        '"Universal Peace" — state tolerance, interfaith dialogue, and administrative appointments open to all faiths',
        'A decree banning all maritime trade in the Indian Ocean',
        'A plan to move the capital to Greenland',
        'A prohibition on marble and sandstone construction',
      ],
      answer: '"Universal Peace" — state tolerance, interfaith dialogue, and administrative appointments open to all faiths',
      explanation: 'Akbar invited Hindu, Muslim, Jain, Parsi, Sikh, and Jesuit scholars to his Ibadat Khana ("House of Worship") and integrated diverse leaders into the Mansabdari administration.',
    },
  },
  {
    id: 'level-57',
    levelNumber: 57,
    eraSpan: '1581 CE – 1720 CE',
    title: 'The Dutch Golden Age & Birth of Modern Finance',
    subtitle: 'Wind-powered sawmills, the Amsterdam Stock Exchange, Christiaan Huygens’s pendulum clock, and Leeuwenhoek’s microbiology.',
    visualType: 'scientific-observatory',
    video: {
      title: 'The Dutch Golden Age & Joint-Stock Finance',
      channel: 'CrashCourse European History',
      youtubeId: '3523280-r4A',
    },
    story:
      'In the 17th century, the Dutch Republic — a small nation of polders reclaimed from the sea by windmills — became a global hub of shipping, science, and publishing. In 1594, Cornelis Corneliszoon invented the wind-powered crankshaft sawmill, allowing Dutch shipyards to build low-crew *fluyt* cargo ships at unmatched speed. In 1602, Amsterdam opened the world’s first permanent stock exchange where citizens could buy and sell transferable shares, followed by the Bank of Amsterdam (1609). Because the Dutch Republic tolerated scholars and printers who faced censorship elsewhere, René Descartes, Baruch Spinoza, astronomer Christiaan Huygens (who invented the pendulum clock in 1656), and textile merchant Antonie van Leeuwenhoek (who discovered bacteria and single-celled organisms with handcrafted lenses in 1676) all made breakthroughs there.',
    tip: 'Antonie van Leeuwenhoek was a Delft cloth merchant who ground tiny glass spheres to inspect thread quality — and ended up discovering bacteria, red blood cells, and protozoa ("animalcules") in drops of rainwater!',
    vocabulary: [
      { target: 'Fluyt Cargo Ship', translation: 'Pear-shaped Dutch merchant vessel designed to maximize cargo space with half the crew of rival ships' },
      { target: 'Amsterdam Bourse (1602)', translation: 'The world’s first stock exchange for continuous trading of transferable company shares' },
      { target: 'Christiaan Huygens (1629–1695)', translation: 'Dutch physicist who discovered Saturn’s moon Titan and invented the pendulum clock (1656)' },
      { target: 'Antonie van Leeuwenhoek', translation: 'Father of microbiology who first observed bacteria and microscopic life in the 1670s' },
    ],
    timelineEvents: [
      { label: 'Cornelis Corneliszoon patents the wind-powered crankshaft sawmill in Holland', yearLabel: '1594 CE', order: 1 },
      { label: 'Amsterdam establishes the first stock exchange for transferable shares and the Wisselbank', yearLabel: '1602–1609 CE', order: 2 },
      { label: 'Christiaan Huygens invents the pendulum clock, reducing daily timekeeping error from 15 minutes to 15 seconds', yearLabel: '1656 CE', order: 3 },
      { label: 'Antonie van Leeuwenhoek observes bacteria and microorganisms through single-lens microscopes and reports to the Royal Society', yearLabel: '1674–1676 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Instrument Maker & Natural Philosopher in Delft and The Hague (1675 CE)',
      situation:
        'Astronomers need clocks accurate to the second, and physicians wonder what lives unseen inside a drop of canal water.',
      options: [
        {
          label: 'Use Huygens’s isochronous pendulum to regulate clocks and grind high-magnification glass lenses to document microorganisms',
          isBest: true,
          feedback:
            'Precision engineering! Huygens’s pendulum transformed physics and navigation, while Leeuwenhoek’s 270x lenses founded microbiology.',
        },
        {
          label: 'Smash all glass lenses and ban printing presses',
          isBest: false,
          feedback:
            'Optical crafting in the Netherlands produced both the first telescopes (1608) and Leeuwenhoek’s microscopes.',
        },
        {
          label: 'Measure seconds by waiting for seasons to change',
          isBest: false,
          feedback:
            'Accurate seconds were only possible once the pendulum escapement was invented in 1656.',
        },
      ],
    },
    quiz: {
      prompt: 'What breakthrough did Delft cloth merchant Antonie van Leeuwenhoek achieve in the 1670s using his handcrafted single-lens microscopes?',
      options: [
        'He became the first human to observe bacteria, protozoa, and red blood cells ("animalcules")',
        'He invented the diesel locomotive',
        'He discovered the planet Neptune',
        'He built the Panama Canal',
      ],
      answer: 'He became the first human to observe bacteria, protozoa, and red blood cells ("animalcules")',
      explanation: 'Leeuwenhoek sent over 500 letters to the Royal Society of London detailing the hidden microscopic world.',
    },
  },
  {
    id: 'level-58',
    levelNumber: 58,
    eraSpan: '1603 CE – 1867 CE',
    title: 'Edo Japan: Urban Literacy, Woodblock Art & Forest Stewardship',
    subtitle: '260 years of peace, Terakoya schools, Hokusai’s Great Wave, Rangaku science, and nationwide reforestation.',
    visualType: 'east-asian-print',
    video: {
      title: 'Tokugawa Japan & the Edo Period',
      channel: 'CrashCourse World History',
      youtubeId: 'Nosq94oCl_M',
    },
    story:
      'After a century of civil war, the Tokugawa Shogunate (1603–1867) ushered in more than 250 years of domestic peace in Japan. Edo (modern Tokyo) grew to over one million inhabitants by 1720, connected to Kyoto and Osaka by paved highways like the Tokaido. Over 15,000 neighborhood temple schools (*terakoya*) taught boys and girls reading, writing, and abacus arithmetic (*soroban*), giving Edo Japan one of the highest literacy rates in the pre-industrial world. Woodblock artists like Katsushika Hokusai (*The Great Wave off Kanagawa*) and Hiroshige sold colorful *ukiyo-e* prints for the price of a bowl of noodles, scholars studied European medicine and astronomy through *Rangaku* ("Dutch Learning") at Nagasaki, and forestry edicts in the 1660s reversed deforestation by planting millions of cedar and cypress trees.',
    tip: 'When rapid urban growth in the 1600s stripped Japan’s hillsides of timber, Tokugawa foresters introduced strict silviculture, tree nurseries, and lighter timber joinery — one of history’s most successful nationwide reforestation programs!',
    vocabulary: [
      { target: 'Terakoya Schools', translation: 'Over 15,000 community schools in Edo Japan teaching reading, writing, and abacus calculation' },
      { target: 'Ukiyo-e Woodblock Prints', translation: 'Mass-produced polychrome woodblock art mastered by Hokusai and Hiroshige' },
      { target: 'Rangaku ("Dutch Learning")', translation: 'Japanese translation and study of European anatomy, astronomy, and physics via Dejima in Nagasaki' },
      { target: 'Edo Silviculture', translation: '17th-century scientific forest management and replanting that saved Japan from ecological collapse' },
    ],
    timelineEvents: [
      { label: 'Tokugawa Ieyasu establishes the Shogunate at Edo, beginning 260 years of domestic peace', yearLabel: '1603 CE', order: 1 },
      { label: 'Shogunate issues forest conservation and replanting edicts to halt soil erosion', yearLabel: '1666 CE', order: 2 },
      { label: 'Sugita Genpaku translates a Dutch anatomical atlas (Kaitai Shinsho), advancing Japanese medicine', yearLabel: '1774 CE', order: 3 },
      { label: 'Katsushika Hokusai publishes Thirty-Six Views of Mount Fuji, including The Great Wave', yearLabel: 'c. 1831 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Forester & Magistrate in Edo Japan (1666 CE)',
      situation:
        'Rapid construction in Edo, Osaka, and Kyoto has stripped mountain forests, causing river floods and mudslides on rice paddies below.',
      options: [
        {
          label: 'Restrict clear-cutting on steep slopes, establish village cedar and cypress nurseries, and require a seedling planted for every tree felled',
          isBest: true,
          feedback:
            'Historical bullseye! Japan’s 17th-century reforestation edicts restored mountain watersheds and kept Japan heavily forested into the modern era.',
        },
        {
          label: 'Cut down every remaining tree in a single summer',
          isBest: false,
          feedback:
            'Unchecked deforestation destroys watersheds and triggers catastrophic erosion.',
        },
        {
          label: 'Close all terakoya schools and ban books on agriculture',
          isBest: false,
          feedback:
            'Printed agricultural and forestry manuals (such as Miyazaki Yasusada’s 1697 Nogyo Zensho) spread sustainable farming across Japan.',
        },
      ],
    },
    quiz: {
      prompt: 'How did Edo-period Japan (1603–1867) overcome a severe 17th-century deforestation and soil-erosion crisis?',
      options: [
        'Through nationwide scientific silviculture, strict watershed protection, and massive replanting of cedar and cypress forests',
        'By importing all its firewood from Antarctica',
        'By abandoning all cities and moving underwater',
        'By replacing all buildings with aluminum skyscrapers in 1670',
      ],
      answer: 'Through nationwide scientific silviculture, strict watershed protection, and massive replanting of cedar and cypress forests',
      explanation: 'Historian Conrad Totman documented how 17th-century Tokugawa forestry reforms turned Japan from bare hillsides to lush managed forests.',
    },
  },
  {
    id: 'level-59',
    levelNumber: 59,
    eraSpan: '1687 CE – 1789 CE',
    title: 'Encyclopédies, Salons & the Public Sphere',
    subtitle: 'Diderot and d’Alembert’s illustrated Encyclopédie, Émilie du Châtelet’s physics, and Adam Smith’s economics.',
    visualType: 'enlightenment-salon',
    video: {
      title: 'The Enlightenment & the Encyclopédie',
      channel: 'CrashCourse European History',
      youtubeId: 'NnoFj2cMRLY',
    },
    story:
      'In the 18th century, the Enlightenment moved out of royal courts and into public coffeehouses, reading societies, and salons. Physicist and mathematician Émilie du Châtelet translated Newton’s *Principia* into French with algebraic commentary and demonstrated that kinetic energy is proportional to velocity squared ($E \\propto mv^2$). Between 1751 and 1772, Denis Diderot and Jean le Rond d’Alembert edited the 28-volume *Encyclopédie*, sending illustrators into workshops, mines, glassworks, and printing houses so that practical craft knowledge — previously kept as guild secrets — was openly shared with 2,885 copperplate engravings. In 1776, Scottish philosopher Adam Smith published *The Wealth of Nations*, analyzing how division of labor and open trade raise living standards.',
    tip: 'Diderot’s *Encyclopédie* treated skilled artisans — clockmakers, weavers, shipwrights, and bakers — with the same intellectual respect as philosophers and mathematicians!',
    vocabulary: [
      { target: 'Émilie du Châtelet (1706–1749)', translation: 'Physicist and mathematician who translated Newton and clarified the conservation of kinetic energy' },
      { target: 'The Encyclopédie (1751–1772)', translation: '28-volume illustrated compendium of arts, sciences, and trades edited by Diderot and d’Alembert' },
      { target: 'Republic of Letters', translation: 'Transnational network of scholars exchanging books, experiments, and letters across borders' },
      { target: 'Division of Labor', translation: 'Economic principle analyzed by Adam Smith showing how specialization multiplies productivity' },
    ],
    timelineEvents: [
      { label: 'Émilie du Châtelet publishes Institutions de Physique and translates Newton’s Principia', yearLabel: '1740–1749 CE', order: 1 },
      { label: 'Diderot and d’Alembert publish the first volume of the illustrated Encyclopédie', yearLabel: '1751 CE', order: 2 },
      { label: 'Sweden-Finland passes the Freedom of the Press Act, the world’s first public information law', yearLabel: '1766 CE', order: 3 },
      { label: 'Adam Smith publishes The Wealth of Nations on specialization and markets', yearLabel: '1776 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Co-Editor of the Encyclopédie in Paris (1752 CE)',
      situation:
        'Traditional encyclopedias only discuss kings and ancient mythology, while the techniques of metallurgy, lens-grinding, weaving, and agriculture remain unrecorded.',
      options: [
        {
          label: 'Visit real workshops, interview master artisans, and publish step-by-step copperplate diagrams so anyone can learn how tools and machines work',
          isBest: true,
          feedback:
            'Bravo! Those 2,885 technical plates helped spread mechanical know-how right on the eve of the Industrial Revolution.',
        },
        {
          label: 'Keep all craft and engineering techniques locked in secret vaults',
          isBest: false,
          feedback:
            'Secrecy slows innovation; open technical diagrams accelerated invention.',
        },
        {
          label: 'Refuse to include mathematics, physics, or medicine',
          isBest: false,
          feedback:
            'D’Alembert and leading scientists contributed hundreds of rigorous mathematical and medical articles.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did Denis Diderot includenearly 3,000 detailed copperplate illustrations of workshops and tools in the 18th-century Encyclopédie?',
      options: [
        'To place practical craft, engineering, and manufacturing knowledge in the public domain alongside philosophy and science',
        'Because the printing press could not print letters of the alphabet',
        'To hide secret treasure maps in the margins',
        'To ban all artisans from working',
      ],
      answer: 'To place practical craft, engineering, and manufacturing knowledge in the public domain alongside philosophy and science',
      explanation: 'By documenting real workshops in clear diagrams, the Encyclopédie democratized technical knowledge across Europe and the Americas.',
    },
  },
  {
    id: 'level-60',
    levelNumber: 60,
    eraSpan: '1800 CE – 1895 CE',
    title: 'Faraday, Maxwell & the Electromagnetic Age',
    subtitle: 'Volta’s battery, Faraday’s electric motor and dynamo, Maxwell’s equations, and Hertz’s radio waves.',
    visualType: 'industrial-steam',
    video: {
      title: 'Electricity, Faraday & Maxwell',
      channel: 'CrashCourse History of Science',
      youtubeId: 'bHIhgxav9LY',
    },
    story:
      'In 1800, Alessandro Volta stacked zinc and copper discs to create the first continuous electric battery. Twenty-one years later, self-taught bookbinder’s apprentice Michael Faraday at London’s Royal Institution converted electricity into continuous motion (the first electric motor, 1821) and then in 1831 discovered electromagnetic induction: moving a magnet through a coil of wire generates an electric current (the dynamo/generator). In the 1860s, Scottish physicist James Clerk Maxwell translated Faraday’s lines of force into four differential equations, proving that electricity, magnetism, and light are all waves in the same electromagnetic field traveling at ~300,000 km/s — a prediction confirmed in the lab by Heinrich Hertz in 1887 when he generated the first radio waves.',
    tip: 'Every power plant turbine, electric car motor, wind generator, smartphone antenna, and Wi-Fi router in the world today runs on Faraday’s induction and Maxwell’s electromagnetic equations!',
    vocabulary: [
      { target: 'Voltaic Pile (1800)', translation: 'Alessandro Volta’s stack of alternating metal discs that produced the first steady electric current' },
      { target: 'Electromagnetic Induction (1831)', translation: 'Michael Faraday’s discovery that a changing magnetic field induces an electric current in a conductor' },
      { target: 'Maxwell’s Equations (1865)', translation: 'James Clerk Maxwell’s mathematical unification of electricity, magnetism, and light as electromagnetic waves' },
      { target: 'Heinrich Hertz (1887)', translation: 'Physicist who experimentally transmitted and received radio waves, proving Maxwell’s theory' },
    ],
    timelineEvents: [
      { label: 'Alessandro Volta invents the voltaic pile, the first continuous electric battery', yearLabel: '1800 CE', order: 1 },
      { label: 'Michael Faraday discovers electromagnetic induction, creating the first electric generator', yearLabel: '1831 CE', order: 2 },
      { label: 'James Clerk Maxwell publishes his unified theory of the electromagnetic field and light', yearLabel: '1865 CE', order: 3 },
      { label: 'Heinrich Hertz generates and detects electromagnetic radio waves across his laboratory', yearLabel: '1887 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Laboratory Director at the Royal Institution with Michael Faraday (1831 CE)',
      situation:
        'Batteries can produce electricity chemically, but they are expensive and run down quickly. You suspect magnetism and motion can generate continuous current.',
      options: [
        {
          label: 'Move a magnet through a copper coil and rotate a copper disc between magnet poles to generate a continuous electric current',
          isBest: true,
          feedback:
            'Eureka! Faraday’s 1831 induction ring and disk dynamo are the direct ancestors of every electrical power generator on Earth.',
        },
        {
          label: 'Conclude that electricity and magnetism have no connection',
          isBest: false,
          feedback:
            'Ørsted (1820) and Faraday (1831) proved electricity and magnetism are two sides of the same phenomenon.',
        },
        {
          label: 'Keep all experiments secret and forbid public Christmas Lectures for young people',
          isBest: false,
          feedback:
            'Faraday founded the famous Royal Institution Christmas Lectures in 1825 to inspire young minds with live science.',
        },
      ],
    },
    quiz: {
      prompt: 'What surprising conclusion did James Clerk Maxwell reach in the 1860s when he calculated the speed of electromagnetic waves from electrical and magnetic constants?',
      options: [
        'They travel at the speed of light (~300,000 km/s), proving that light itself is an electromagnetic wave',
        'They cannot travel faster than a galloping horse',
        'They only move underwater',
        'They stop working at night',
      ],
      answer: 'They travel at the speed of light (~300,000 km/s), proving that light itself is an electromagnetic wave',
      explanation: 'Maxwell unified optics, electricity, and magnetism into a single physical framework, paving the way for radio, radar, and modern telecommunications.',
    },
  },
  {
    id: 'level-61',
    levelNumber: 61,
    eraSpan: '1859 CE – 1900 CE',
    title: 'Darwin, Wallace, Mendel & the Tree of Life',
    subtitle: 'Natural selection on the HMS Beagle and Malay Archipelago, Mendel’s pea-plant genetics, and evolutionary biology.',
    visualType: 'scientific-observatory',
    video: {
      title: 'Darwin, Natural Selection & Genetics',
      channel: 'CrashCourse History of Science',
      youtubeId: 'dfsUz2O2jww',
    },
    story:
      'After five years aboard HMS *Beagle* charting South American fossils and Galápagos finches (1831–1836), Charles Darwin spent two decades gathering evidence for evolution by natural selection — independently co-discovered by naturalist Alfred Russel Wallace in the Malay Archipelago in 1858. Published in *On the Origin of Species* (1859), their insight explained how heritable variations that aid survival and reproduction gradually adapt species to their environments, branching all life from common ancestors. Meanwhile, in a monastery garden in Brno (Moravia) between 1856 and 1865, Gregor Mendel cross-bred 28,000 pea plants and discovered discrete dominant and recessive units of heredity (genes).',
    tip: 'Darwin didn’t know the exact cellular mechanism of inheritance — Gregor Mendel’s 1866 paper on pea genetics actually sat unread on library shelves until 1900, when biologists united Darwinian selection with Mendelian genetics!',
    vocabulary: [
      { target: 'Natural Selection', translation: 'Differential survival and reproduction of organisms whose heritable traits fit their environment' },
      { target: 'Alfred Russel Wallace (1823–1913)', translation: 'Biogeographer who co-discovered natural selection and mapped the Wallace Line in Indonesia' },
      { target: 'Gregor Mendel (1822–1884)', translation: 'Founder of modern genetics who discovered dominant and recessive inheritance in pea plants' },
      { target: 'Common Descent', translation: 'Principle that all living organisms on Earth branch from shared ancestral life forms' },
    ],
    timelineEvents: [
      { label: 'Charles Darwin sails aboard HMS Beagle, observing Galápagos finches and fossils', yearLabel: '1831–1836 CE', order: 1 },
      { label: 'Darwin and Alfred Russel Wallace jointly present natural selection to the Linnean Society', yearLabel: '1858 CE', order: 2 },
      { label: 'Darwin publishes On the Origin of Species', yearLabel: '1859 CE', order: 3 },
      { label: 'Gregor Mendel publishes his pea-plant hybridization laws of inheritance in Brno', yearLabel: '1866 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Botanical Researcher with Gregor Mendel in Brno (1860 CE)',
      situation:
        'Biologists assume traits simply blend like paint, which would wash out any new variation within a few generations. You want to test how traits actually pass from parent to offspring.',
      options: [
        {
          label: 'Track seven distinct traits across 28,000 pea plants over multiple generations and count the exact mathematical ratios (3:1)',
          isBest: true,
          feedback:
            'Scientific triumph! Mendel’s quantitative 3:1 ratios proved that heredity is passed in discrete particles (genes) that do not blend away.',
        },
        {
          label: 'Test only one plant and throw away all notebooks',
          isBest: false,
          feedback:
            'Large sample sizes and careful statistical counts were the secret to Mendel’s discovery.',
        },
        {
          label: 'Paint the leaves purple and expect the seeds to turn purple',
          isBest: false,
          feedback:
            'Acquired surface paint does not alter inherited genetic factors.',
        },
      ],
    },
    quiz: {
      prompt: 'What did Gregor Mendel’s experiments on 28,000 pea plants in Brno (1856–1865) demonstrate?',
      options: [
        'Heredity is transmitted in discrete dominant and recessive units (genes) following predictable mathematical ratios',
        'Plants grow only when exposed to X-rays',
        'Seeds contain tiny steam engines',
        'Evolution happens only on Mars',
      ],
      answer: 'Heredity is transmitted in discrete dominant and recessive units (genes) following predictable mathematical ratios',
      explanation: 'Mendel’s laws of segregation and independent assortment explained how genetic variation is preserved across generations.',
    },
  },
  {
    id: 'level-62',
    levelNumber: 62,
    eraSpan: '1869 CE – 1913 CE',
    title: 'Mendeleev’s Periodic Table & the Curies’ Radioactivity',
    subtitle: 'Predicting undiscovered elements, Roentgen’s X-rays, Marie and Pierre Curie’s polonium and radium, and Rutherford’s nucleus.',
    visualType: 'scientific-observatory',
    video: {
      title: 'Mendeleev, Marie Curie & Atomic Chemistry',
      channel: 'CrashCourse Chemistry',
      youtubeId: '0RRVV4Diomg',
    },
    story:
      'In 1869, Russian chemist Dmitri Mendeleev arranged the 63 known chemical elements by atomic weight and recurring chemical properties into the Periodic Table — boldly leaving blank spaces and predicting the exact weights and properties of three undiscovered elements (gallium, scandium, and germanium), all of which were found within 17 years! Then in the 1890s, Wilhelm Röntgen discovered medical X-rays (1895), Henri Becquerel noticed uranium salts fogging photographic plates in the dark (1896), and Polish-French physicist Marie Skłodowska-Curie (with Pierre Curie) coined the term *radioactivity*, isolated polonium and radium (1898), became the first woman to win a Nobel Prize (1903), and remains the only person in history to win Nobel Prizes in two different sciences (Physics 1903, Chemistry 1911).',
    tip: 'During World War I, Marie Curie equipped 20 mobile X-ray vans ("Petites Curies") and trained 150 women operators to locate shrapnel in over one million wounded soldiers!',
    vocabulary: [
      { target: 'Periodic Law (1869)', translation: 'Dmitri Mendeleev’s discovery that element properties repeat periodically when ordered by atomic structure' },
      { target: 'Marie Skłodowska-Curie (1867–1934)', translation: 'Pioneer of radioactivity who discovered polonium and radium and won Nobel Prizes in Physics and Chemistry' },
      { target: 'Radioactivity', translation: 'Spontaneous emission of particles and energy from unstable atomic nuclei' },
      { target: 'Atomic Nucleus (1911)', translation: 'Ernest Rutherford’s gold-foil discovery that an atom’s positive charge and mass are concentrated in a tiny core' },
    ],
    timelineEvents: [
      { label: 'Dmitri Mendeleev publishes the Periodic Table, leaving gaps for undiscovered elements', yearLabel: '1869 CE', order: 1 },
      { label: 'Wilhelm Röntgen discovers X-rays, revolutionizing non-invasive medical diagnosis', yearLabel: '1895 CE', order: 2 },
      { label: 'Marie and Pierre Curie discover polonium and radium and coin the term "radioactivity"', yearLabel: '1898 CE', order: 3 },
      { label: 'Ernest Rutherford discovers the atomic nucleus; Henry Moseley orders the Periodic Table by atomic number', yearLabel: '1911–1913 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chemist Reviewing Mendeleev’s Draft Periodic Table (1869 CE)',
      situation:
        'When ordering elements by atomic weight, a spot below aluminum and another below silicon don’t match any currently known element.',
      options: [
        {
          label: 'Leave blank spaces in the table and use periodic trends to predict the density and properties of the missing elements ("eka-aluminum" and "eka-silicon")',
          isBest: true,
          feedback:
            'Genius! When gallium (1875) and germanium (1886) were discovered, their measured densities matched Mendeleev’s predictions to within 1%.',
        },
        {
          label: 'Force the wrong elements into those spots and ignore their chemical behavior',
          isBest: false,
          feedback:
            'Respecting chemical families and leaving predictive gaps made Mendeleev’s table a true scientific law.',
        },
        {
          label: 'Declare that only four elements exist (earth, air, fire, water)',
          isBest: false,
          feedback:
            'Modern chemistry had already identified over 60 distinct elements by 1869.',
        },
      ],
    },
    quiz: {
      prompt: 'What unique distinction does Marie Skłodowska-Curie hold in the history of the Nobel Prize?',
      options: [
        'She was the first woman to win a Nobel Prize and remains the only person to win Nobel Prizes in two different sciences (Physics 1903 and Chemistry 1911)',
        'She refused to study chemistry or physics',
        'She won the Nobel Prize for literature in 1812',
        'She invented the steam engine',
      ],
      answer: 'She was the first woman to win a Nobel Prize and remains the only person to win Nobel Prizes in two different sciences (Physics 1903 and Chemistry 1911)',
      explanation: 'Marie Curie shared the 1903 Physics Prize for radioactivity and won the 1911 Chemistry Prize solo for isolating pure radium and polonium.',
    },
  },
  {
    id: 'level-63',
    levelNumber: 63,
    eraSpan: '1825 CE – 1914 CE',
    title: 'Transcontinental Railways, Canals & Global Time Zones',
    subtitle: 'Suez and Panama canals, transcontinental railroads, undersea telegraph cables, and Sandford Fleming’s 24 time zones.',
    visualType: 'industrial-steam',
    video: {
      title: 'Railroads, Time Zones & Industrial Globalization',
      channel: 'CrashCourse World History',
      youtubeId: 'GYAk5jCTQ3s',
    },
    story:
      'Between 1825 and 1914, steam engineering and telegraphy shrank the planet. The first permanent transatlantic telegraph cable (1866), directed by Cyrus Field and physicist William Thomson (Lord Kelvin), reduced message travel time between Europe and North America from ten days by ship to a few minutes. In 1869, both the Suez Canal (linking the Mediterranean and Red Sea without rounding Africa) and the First Transcontinental Railroad across North America opened within months of each other, followed by the Panama Canal in 1914 (after Dr. Carlos Finlay and Walter Reed proved mosquitoes transmitted yellow fever). Because every town previously set its clocks by local solar noon — creating hundreds of conflicting railway timetables — Canadian engineer Sir Sandford Fleming proposed 24 standard global time zones, adopted at the 1884 International Meridian Conference.',
    tip: 'Before railway time zones in the 1880s, a train passenger traveling from Maine to California had to reset their watch dozens of times because every town used its own local solar noon!',
    vocabulary: [
      { target: 'Transatlantic Telegraph Cable (1866)', translation: 'Undersea insulated copper cable that enabled near-instant communication between continents' },
      { target: 'Suez (1869) & Panama (1914) Canals', translation: 'Artificial maritime waterways that eliminated multi-thousand-kilometer detours around Africa and South America' },
      { target: 'Standard Time Zones (1884)', translation: 'Division of Earth into 24 longitudinal 15-degree zones measured from the Prime Meridian' },
      { target: 'Dr. Carlos Finlay (1833–1915)', translation: 'Cuban epidemiologist who discovered that Aedes aegypti mosquitoes transmit yellow fever, enabling safe canal construction' },
    ],
    timelineEvents: [
      { label: 'First permanent transatlantic telegraph cable links Ireland and Newfoundland', yearLabel: '1866 CE', order: 1 },
      { label: 'Suez Canal and the US Transcontinental Railroad both open in the same year', yearLabel: '1869 CE', order: 2 },
      { label: 'International Meridian Conference adopts 24 global time zones based on Greenwich', yearLabel: '1884 CE', order: 3 },
      { label: 'Mosquito control based on Carlos Finlay’s research enables completion of the Panama Canal', yearLabel: '1904–1914 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Medical & Engineering Officer on the Panama Canal (1905 CE)',
      situation:
        'Previous attempts to dig the canal collapsed because thousands of workers died of yellow fever and malaria, which many still blame on "bad swamp air" (miasma).',
      options: [
        {
          label: 'Apply Cuban physician Dr. Carlos Finlay’s discovery: drain standing water, screen barracks, and eliminate disease-carrying mosquitoes before heavy excavation',
          isBest: true,
          feedback:
            'Lifesaving science! Dr. William Gorgas implemented Finlay and Reed’s mosquito-control protocols, eradicating yellow fever in the Canal Zone by 1906.',
        },
        {
          label: 'Ignore mosquitoes and fire cannons into the clouds to clear "bad air"',
          isBest: false,
          feedback:
            'Miasma theory failed; vector control of Aedes and Anopheles mosquitoes saved tens of thousands of lives.',
        },
        {
          label: 'Try to carry steamships over the mountains on mules',
          isBest: false,
          feedback:
            'Gatun locks and mosquito sanitation made the water bridge across the Isthmus possible.',
        },
      ],
    },
    quiz: {
      prompt: 'Why were 24 standardized global time zones adopted in the late 19th century (1884)?',
      options: [
        'High-speed railways and telegraphs could not coordinate schedules safely when every town used its own local solar noon',
        'Astronomers discovered Earth had stopped rotating',
        'Sundials were outlawed by the United Nations',
        'Airlines needed them in 1750',
      ],
      answer: 'High-speed railways and telegraphs could not coordinate schedules safely when every town used its own local solar noon',
      explanation: 'Dividing Earth’s 360° rotation into twenty-four 15° zones (one hour each) prevented train collisions and synchronized global schedules.',
    },
  },
  {
    id: 'level-64',
    levelNumber: 64,
    eraSpan: '1900 CE – 1938 CE',
    title: 'Planck, Einstein, Bohr & the Quantum-Relativistic Revolution',
    subtitle: 'Quanta of energy, special and general relativity, atomic orbitals, and Lise Meitner’s nuclear fission.',
    visualType: 'scientific-observatory',
    video: {
      title: 'Einstein, Quantum Mechanics & Modern Physics',
      channel: 'CrashCourse History of Science',
      youtubeId: 'Xo232kyTsO0',
    },
    story:
      'At the dawn of the 20th century, two revolutions transformed our understanding of reality. In 1900, Max Planck proposed that energy is emitted in discrete packets (*quanta*). In his "Miracle Year" of 1905 while working as a patent clerk in Bern, 26-year-old Albert Einstein explained the photoelectric effect using light quanta (photons), proved the reality of atoms via Brownian motion, formulated Special Relativity, and derived $E = mc^2$. In 1915, Einstein’s General Relativity showed that gravity is the curvature of four-dimensional spacetime by mass and energy — confirmed during the 1919 solar eclipse. Meanwhile, Niels Bohr, Werner Heisenberg, Erwin Schrödinger, and Paul Dirac built quantum mechanics, and in December 1938 physicist Lise Meitner and Otto Frisch explained nuclear fission using $E = mc^2$.',
    tip: 'Your smartphone’s GPS navigation would drift off course by ~10 kilometers every single day if its software did not correct for both Einstein’s Special and General Relativity!',
    vocabulary: [
      { target: 'Photoelectric Effect (1905)', translation: 'Einstein’s discovery that light behaves as discrete energy packets (photons), the basis of solar cells and digital cameras' },
      { target: 'General Relativity (1915)', translation: 'Einstein’s geometric theory of gravity as the warping of spacetime by mass and energy' },
      { target: 'Quantum Mechanics', translation: 'Physics of the atomic scale developed by Planck, Bohr, Heisenberg, Born, and Schrödinger' },
      { target: 'Lise Meitner (1878–1968)', translation: 'Austrian-Swedish physicist who co-discovered protactinium and first theoretically explained nuclear fission in 1938' },
    ],
    timelineEvents: [
      { label: 'Max Planck introduces energy quanta ($E = h\\nu$) to explain blackbody radiation', yearLabel: '1900 CE', order: 1 },
      { label: 'Albert Einstein publishes his four Annus Mirabilis papers, including Special Relativity and $E = mc^2$', yearLabel: '1905 CE', order: 2 },
      { label: 'Einstein’s General Relativity is confirmed by Arthur Eddington’s solar eclipse expedition', yearLabel: '1915–1919 CE', order: 3 },
      { label: 'Lise Meitner and Otto Frisch explain the physics of nuclear fission in Sweden', yearLabel: '1938 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Satellite Navigation Engineer Designing GPS Clocks',
      situation:
        'GPS satellites orbit 20,200 km above Earth at 14,000 km/h. Their atomic clocks tick slightly slower due to velocity (Special Relativity) and faster due to weaker gravity aloft (General Relativity).',
      options: [
        {
          label: 'Program Einstein’s relativistic time-dilation equations (+38 microseconds/day net offset) directly into the satellite clock system',
          isBest: true,
          feedback:
            'Spot on! Without that 38-microsecond daily relativistic correction, GPS location accuracy would fail within minutes.',
        },
        {
          label: 'Ignore relativity and assume time ticks identically everywhere',
          isBest: false,
          feedback:
            'Ignoring relativistic clock drift causes ~10 km of positioning error per day.',
        },
        {
          label: 'Use hourglasses filled with sand inside the satellites',
          isBest: false,
          feedback:
            'Sand hourglasses do not work in microgravity and lack nanosecond precision.',
        },
      ],
    },
    quiz: {
      prompt: 'For which discovery was Albert Einstein specifically awarded the 1921 Nobel Prize in Physics?',
      options: [
        'His explanation of the photoelectric effect (showing light consists of discrete quanta/photons), which underpins modern solar panels',
        'Inventing the steam locomotive',
        'Discovering the continent of Australia',
        'Building the first suspension bridge',
      ],
      answer: 'His explanation of the photoelectric effect (showing light consists of discrete quanta/photons), which underpins modern solar panels',
      explanation: 'While famous for relativity, Einstein’s Nobel citation specifically honored his 1905 law of the photoelectric effect.',
    },
  },
  {
    id: 'level-65',
    levelNumber: 65,
    eraSpan: '1891 CE – 1955 CE',
    title: 'Cinema, Radio & the Rise of Global Mass Media',
    subtitle: 'Lumière brothers, Marconi’s wireless telegraphy, public broadcasting, and documentary photojournalism.',
    visualType: 'enlightenment-salon',
    video: {
      title: 'The Invention of Cinema & Radio',
      channel: 'CrashCourse Film History',
      youtubeId: 'v6i3uccnZhQ',
    },
    story:
      'In December 1895 in Paris, Auguste and Louis Lumière projected moving photographs onto a screen for a paying audience using their hand-cranked *Cinématographe*. Around the same time, Guglielmo Marconi, Nikola Tesla, Jagadish Chandra Bose, and Reginald Fessenden turned electromagnetic waves into wireless telegraphy and voice radio — saving over 700 survivors from the *Titanic* in 1912 via wireless distress calls. By the 1920s and 1930s, synchronized sound ("talkies"), national radio networks, and portable 35mm cameras allowed millions of families across continents to hear live concerts, news broadcasts, and emergency addresses simultaneously for the first time in history.',
    tip: 'Physicist Jagadish Chandra Bose demonstrated millimeter-wave radio transmission in Kolkata in 1895 and invented semiconductor crystal detectors — refusing to patent them so all scientists could build on his work freely!',
    vocabulary: [
      { target: 'Cinématographe (1895)', translation: 'All-in-one camera, film developer, and projector built by Auguste and Louis Lumière' },
      { target: 'Jagadish Chandra Bose (1858–1937)', translation: 'Indian physicist and plant physiologist who pioneered millimeter-wave radio and crystal detectors' },
      { target: 'Wireless Distress Call (SOS)', translation: 'International maritime radio signal standardized in 1906 that saved hundreds of lives at sea' },
      { target: 'Public Service Broadcasting', translation: 'Radio and television model dedicated to universal education, accurate news, and cultural programming' },
    ],
    timelineEvents: [
      { label: 'Jagadish Chandra Bose demonstrates wireless millimeter radio waves in Kolkata; Lumières debut cinema in Paris', yearLabel: '1895 CE', order: 1 },
      { label: 'Guglielmo Marconi transmits wireless signals across the Atlantic Ocean', yearLabel: '1901 CE', order: 2 },
      { label: 'Scheduled public radio broadcasts and synchronized sound films ("talkies") reach millions', yearLabel: '1920–1927 CE', order: 3 },
      { label: 'International radio and photojournalism connect global audiences in real time', yearLabel: '1930–1950 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'International Maritime Safety Delegate at the Berlin Radiotelegraph Conference (1906 CE)',
      situation:
        'Ships in distress at sea use different private wireless companies that sometimes refuse to relay messages from competing networks, and distress codes are confusing.',
      options: [
        {
          label: 'Mandate that all ship radios intercommunicate regardless of company, adopt the unmistakable Morse code distress signal SOS (...---...), and require 24-hour radio watches',
          isBest: true,
          feedback:
            'Lifesaving regulation! Standardizing SOS and mandatory wireless watches saved thousands of sailors and passengers at sea.',
        },
        {
          label: 'Ban radios on ships and rely on carrier pigeons in mid-ocean storms',
          isBest: false,
          feedback:
            'Wireless telegraphy was the only way to summon nearby vessels hundreds of kilometers away.',
        },
        {
          label: 'Use a 50-word poem as the emergency Morse code signal',
          isBest: false,
          feedback:
            'SOS (...---...) was chosen specifically because three dots, three dashes, three dots is instant and unmistakable.',
        },
      ],
    },
    quiz: {
      prompt: 'Why was the Morse code sequence SOS (...---...) chosen as the international maritime distress signal in 1906?',
      options: [
        'Because three dots, three dashes, three dots is an unmistakable, easy-to-send pattern even through heavy static',
        'Because it was the name of an ancient Roman emperor',
        'Because it required a television screen to read',
        'Because it could only be sent on Tuesdays',
      ],
      answer: 'Because three dots, three dashes, three dots is an unmistakable, easy-to-send pattern even through heavy static',
      explanation: 'SOS was not originally an acronym — it was selected for its acoustic clarity and simplicity in Morse code.',
    },
  },
  {
    id: 'level-66',
    levelNumber: 66,
    eraSpan: '1890 CE – 1950 CE',
    title: 'The Nordic Model: Cooperatives, Labor Compacts & Welfare',
    subtitle: 'Folk high schools, agricultural and consumer cooperatives, the 1935/1938 labor accords, and universal social safety nets.',
    visualType: 'enlightenment-salon',
    video: {
      title: 'The Nordic Model & Modern Welfare States',
      channel: 'CrashCourse European History',
      youtubeId: 'NnoFj2cMRLY',
    },
    story:
      'In the early 19th century, Denmark, Norway, Sweden, and Finland were among Europe’s poorer agrarian societies, losing millions of citizens to emigration. Over the next century, a distinctive democratic model emerged across the Nordic region: universal literacy and *Folkehøgskoler* (Folk High Schools inspired by N.F.S. Grundtvig), farmer-owned dairy and consumer cooperatives, early universal suffrage (Finland 1906, Norway 1913), public hydropower ownership (Norway’s 1909 Concession Laws), and landmark collective-bargaining agreements between employers and trade unions — Norway’s *Hovedavtalen* (Basic Agreement, 1935) and Sweden’s *Saltsjöbaden Agreement* (1938). By combining open market innovation with high trust, strong unions, and universal health and education, the Nordic countries became among the most prosperous and equitable societies on Earth.',
    tip: 'Norway’s 1909 *Hjemfallsrett* (reversion right) law ensured that waterfalls and hydroelectric resources leased to private industry would eventually revert to public ownership for the benefit of all citizens — a principle later applied to North Sea oil and the Government Pension Fund!',
    vocabulary: [
      { target: 'Folkehøgskole (Folk High School)', translation: 'Nordic adult-education movement fostering civic participation, dialogue, and lifelong learning' },
      { target: 'Hjemfallsrett (1909)', translation: 'Norwegian resource law ensuring hydroelectric waterfalls revert to democratic public ownership' },
      { target: 'Hovedavtalen (1935) & Saltsjöbaden (1938)', translation: 'Historic labor-employer compacts in Norway and Sweden establishing peaceful collective bargaining' },
      { target: 'Tripartite Cooperation', translation: 'Collaborative negotiation between labor unions, employer associations, and the state' },
    ],
    timelineEvents: [
      { label: 'First Folk High Schools and farmer dairy cooperatives spread across Denmark, Norway, and Sweden', yearLabel: '1844–1880 CE', order: 1 },
      { label: 'Finland (1906) and Norway (1913) enact full universal suffrage; Norway passes the 1909 Waterfall Concession Laws', yearLabel: '1906–1913 CE', order: 2 },
      { label: 'Norway signs Hovedavtalen (1935) and Sweden signs the Saltsjöbaden Agreement (1938) between unions and employers', yearLabel: '1935–1938 CE', order: 3 },
      { label: 'Universal health insurance, tuition-free higher education, and family leave are consolidated across the Nordics', yearLabel: '1946–1967 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Mediator Between National Trade Unions & Employer Federations in Oslo (1935 CE)',
      situation:
        'During the Great Depression, bitter strikes and lockouts threaten to paralyze industry and polarize democracy.',
      options: [
        {
          label: 'Negotiate a national Basic Agreement (Hovedavtalen) recognizing workers’ right to organize, workplace shop stewards, and rules for peaceful mediation',
          isBest: true,
          feedback:
            'Historic achievement! The 1935 Basic Agreement became the "constitution of working life" in Norway, pairing high productivity with fair wages and social peace.',
        },
        {
          label: 'Outlaw both unions and businesses and close all schools',
          isBest: false,
          feedback:
            'Democratic dialogue and tripartite cooperation were the keys to Nordic resilience.',
        },
        {
          label: 'Sell all waterfalls and schools to a foreign monarch forever',
          isBest: false,
          feedback:
            'Public stewardship of natural resources and education anchored long-term prosperity.',
        },
      ],
    },
    quiz: {
      prompt: 'What did Norway’s 1935 Hovedavtalen (Basic Agreement) and Sweden’s 1938 Saltsjöbaden Agreement establish?',
      options: [
        'A peaceful institutional framework for collective bargaining and cooperation between trade unions and employer associations',
        'A military alliance to conquer South America',
        'The abolition of all public schools and libraries',
        'A ban on hydroelectric power',
      ],
      answer: 'A peaceful institutional framework for collective bargaining and cooperation between trade unions and employer associations',
      explanation: 'These landmark labor-market compacts replaced chronic industrial conflict with negotiated wage setting, high trust, and shared productivity gains.',
    },
  },
  {
    id: 'level-67',
    levelNumber: 67,
    eraSpan: '1929 CE – 1948 CE',
    title: 'Keynes, Bretton Woods & Postwar Reconstruction',
    subtitle: 'Lessons of the Great Depression, counter-cyclical policy, the Marshall Plan, and international economic institutions.',
    visualType: 'united-nations-hall',
    video: {
      title: 'The Great Depression, Keynes & Postwar Recovery',
      channel: 'CrashCourse World History',
      youtubeId: 'GCQfMWAikyU',
    },
    story:
      'When the 1929 financial crash spiraled into the Great Depression of the 1930s, retaliatory tariff wars (such as the 1930 Smoot-Hawley Tariff) and bank panics shrank world trade by two-thirds and fueled political extremism. British economist John Maynard Keynes argued in *The General Theory of Employment, Interest and Money* (1936) that during severe downturns, governments should invest in public infrastructure and employment rather thanslash spending. Determined never to repeat the mistakes of 1919 and 1930, delegates from 44 nations met at Bretton Woods (1944) to create cooperative currency stability, followed in 1947–1951 by the European Recovery Program (Marshall Plan) and OEEC, which helped rebuild war-torn cities and fostered European economic integration.',
    tip: 'Contrast the punitive 1919 settlement after WWI with the cooperative 1947 Marshall Plan after WWII: investing in former adversaries’ recovery created decades of shared peace and prosperity in Western Europe.',
    vocabulary: [
      { target: 'Counter-Cyclical Policy', translation: 'Keynesian principle of boosting public investment during recessions to restore employment and demand' },
      { target: 'Deposit Insurance (1933)', translation: 'Public guarantee of ordinary citizens’ bank savings to prevent contagious bank runs' },
      { target: 'Bretton Woods Conference (1944)', translation: '44-nation summit establishing postwar monetary cooperation and reconstruction banks' },
      { target: 'Marshall Plan (1948–1951)', translation: 'Cooperative reconstruction program that required recipient European nations to lower trade barriers and plan jointly' },
    ],
    timelineEvents: [
      { label: 'Wall Street crash and retaliatory tariff wars deepen the global Great Depression', yearLabel: '1929–1932 CE', order: 1 },
      { label: 'John Maynard Keynes publishes The General Theory of Employment, Interest and Money', yearLabel: '1936 CE', order: 2 },
      { label: 'Delegates from 44 nations design postwar financial institutions at Bretton Woods', yearLabel: '1944 CE', order: 3 },
      { label: 'Marshall Plan and OEEC launch cooperative European reconstruction and trade recovery', yearLabel: '1948–1951 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Postwar Reconstruction Planner in 1947',
      situation:
        'European railways, bridges, and factories lie in ruins after World War II. After World War I, punitive reparations and tariff walls led to hyperinflation and a second war within 20 years.',
      options: [
        {
          label: 'Provide reconstruction grants and require participating countries to cooperate on joint economic recovery and lower trade barriers',
          isBest: true,
          feedback:
            'Wise statesmanship! Cooperative reconstruction under the Marshall Plan and OEEC laid the groundwork for decades of European peace and growth.',
        },
        {
          label: 'Raise 200% tariffs on every neighbor and dismantle all surviving railways',
          isBest: false,
          feedback:
            'Beggar-thy-neighbor tariffs in 1930 had deepened the Great Depression.',
        },
        {
          label: 'Outlaw banks, currency, and international trade altogether',
          isBest: false,
          feedback:
            'Stable payments systems and cross-border trade were essential for food and fuel recovery.',
        },
      ],
    },
    quiz: {
      prompt: 'What key condition of the 1948 Marshall Plan encouraged long-term peace in Western Europe?',
      options: [
        'Recipient nations had to cooperate jointly on reconstruction plans and reduce trade and currency barriers with one another',
        'Every country had to build a wall around its borders',
        'Only steam engines from 1780 were allowed',
        'Universities had to be closed for 50 years',
      ],
      answer: 'Recipient nations had to cooperate jointly on reconstruction plans and reduce trade and currency barriers with one another',
      explanation: 'Joint planning through the Organization for European Economic Co-operation (OEEC) turned former wartime foes into interdependent trading partners.',
    },
  },
  {
    id: 'level-68',
    levelNumber: 68,
    eraSpan: '1953 CE – 2003 CE',
    title: 'DNA’s Double Helix & the Human Genome Project',
    subtitle: 'Rosalind Franklin’s Photo 51, Watson, Crick, and Wilkins, Sanger sequencing, PCR, and the open Human Genome.',
    visualType: 'pasteur-lab',
    video: {
      title: 'DNA, Rosalind Franklin & the Human Genome',
      channel: 'CrashCourse Biology',
      youtubeId: '8kK2zwjRV0M',
    },
    story:
      'In 1944, Oswald Avery, Colin MacLeod, and Maclyn McCarty proved that DNA — not protein — carries hereditary information. At King’s College London in May 1952, X-ray crystallographer Rosalind Franklin and Raymond Gosling captured "Photo 51," an X-ray diffraction image revealing DNA’s helical geometry, which enabled James Watson and Francis Crick at Cambridge (alongside Maurice Wilkins) to model the double-helix base-pairing structure (A–T, C–G) in April 1953. Two-time Chemistry Nobel laureate Frederick Sanger developed DNA sequencing in 1977, Kary Mullis invented the Polymerase Chain Reaction (PCR) in 1983, and between 1990 and 2003 an international consortium sequenced all 3 billion base pairs of the Human Genome — publishing the data freely online within 24 hours under the 1996 Bermuda Principles.',
    tip: 'Frederick Sanger is one of only two people ever to win two Nobel Prizes in Chemistry: first for determining the amino-acid sequence of insulin (1958) and second for inventing DNA sequencing (1980)!',
    vocabulary: [
      { target: 'Photo 51 (1952)', translation: 'Rosalind Franklin and Raymond Gosling’s X-ray diffraction image showing the B-form double helix of DNA' },
      { target: 'Complementary Base Pairing', translation: 'Adenine pairing with Thymine (A–T) and Cytosine with Guanine (C–G), enabling exact DNA replication' },
      { target: 'Frederick Sanger (1918–2013)', translation: 'Biochemist who won two Nobel Prizes in Chemistry for sequencing proteins (insulin) and DNA' },
      { target: 'Bermuda Principles (1996)', translation: 'Agreement by Human Genome Project scientists to release all human DNA sequence data into the public domain within 24 hours' },
    ],
    timelineEvents: [
      { label: 'Rosalind Franklin captures Photo 51; Watson and Crick publish the double-helix model of DNA', yearLabel: '1952–1953 CE', order: 1 },
      { label: 'Marshall Nirenberg and Har Gobind Khorana decipher the triplet genetic code for proteins', yearLabel: '1961–1966 CE', order: 2 },
      { label: 'Frederick Sanger invents dideoxy DNA sequencing; Kary Mullis invents PCR amplification', yearLabel: '1977–1983 CE', order: 3 },
      { label: 'International Human Genome Project completes and openly publishes the human DNA reference sequence', yearLabel: '1990–2003 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'International Delegate at the Human Genome Summit in Bermuda (1996 CE)',
      situation:
        'Laboratories in six countries are sequencing the 3-billion-letter human genome. Some suggest locking the raw sequence behind private paywalls for years.',
      options: [
        {
          label: 'Adopt the Bermuda Principles: upload every newly sequenced 1,000-base-pair segment to public databases within 24 hours so researchers worldwide can study genetic diseases freely',
          isBest: true,
          feedback:
            'Landmark open science! The Bermuda Principles made the human genome a shared heritage of humanity and accelerated biomedical research worldwide.',
        },
        {
          label: 'Keep the human genome secret in a single locked filing cabinet',
          isBest: false,
          feedback:
            'Withholding fundamental genomic data would have delayed cancer and rare-disease diagnostics by decades.',
        },
        {
          label: 'Print the 3 billion letters on clay tablets',
          isBest: false,
          feedback:
            'Digital GenBank repositories allowed instant global search and comparison.',
        },
      ],
    },
    quiz: {
      prompt: 'What crucial evidence did Rosalind Franklin and Raymond Gosling’s "Photo 51" (1952) provide for understanding DNA?',
      options: [
        'X-ray diffraction measurements proving DNA’s B-form double-helical geometry with phosphate backbones on the outside',
        'A telescope image of Pluto’s moons',
        'The chemical formula for stainless steel',
        'A map of deep-sea ocean trenches',
      ],
      answer: 'X-ray diffraction measurements proving DNA’s B-form double-helical geometry with phosphate backbones on the outside',
      explanation: 'Franklin’s high-resolution X-ray crystallography provided the quantitative helical parameters essential to the 1953 DNA structure.',
    },
  },
  {
    id: 'level-69',
    levelNumber: 69,
    eraSpan: '1912 CE – 1977 CE',
    title: 'Plate Tectonics, Marie Tharp & Deep-Ocean Discovery',
    subtitle: 'Wegener’s continental drift, Marie Tharp’s ocean-floor maps, the Mid-Atlantic Ridge, and hydrothermal vents.',
    visualType: 'space-apollo',
    video: {
      title: 'Plate Tectonics & Marie Tharp’s Ocean Maps',
      channel: 'CrashCourse Geography',
      youtubeId: 'kwfNGatxUJI',
    },
    story:
      'In 1912, German meteorologist Alfred Wegener noticed that South America and Africa fit together like puzzle pieces — sharing identical Permian fossils (*Mesosaurus* and *Glossopteris*) — and proposed Continental Drift from a supercontinent he called *Pangaea*. Most geologists rejected his idea because he lacked a mechanism to move continents. The breakthrough came in the 1950s when geologist and cartographer Marie Tharp (working with Bruce Heezen at Columbia University) painstakingly plotted tens of thousands of sonar depth soundings across the Atlantic floor and discovered a 65,000-kilometer global mid-ocean ridge bisected by a volcanic rift valley — proving seafloor spreading! By 1967, Tuzo Wilson, Dan McKenzie, and Jason Morgan unified Plate Tectonics, and in 1977 the submersible *Alvin* discovered chemosynthetic ecosystems thriving around deep-sea hydrothermal vents in total darkness.',
    tip: 'Because women were barred from research ships in the early 1950s, Marie Tharp stayed ashore converting raw sonar strips into the first physiographic map of the ocean floor — and discovered the Mid-Atlantic Rift Valley that proved continental drift!',
    vocabulary: [
      { target: 'Pangaea', translation: 'Supercontinent proposed by Alfred Wegener that united Earth’s landmasses ~250 million years ago' },
      { target: 'Marie Tharp (1920–2006)', translation: 'Oceanographic cartographer whose maps revealed the Mid-Atlantic Ridge rift valley, validating seafloor spreading' },
      { target: 'Seafloor Spreading', translation: 'Upwelling of magma along mid-ocean ridges creating new oceanic crust and pushing tectonic plates apart' },
      { target: 'Hydrothermal Vents (1977)', translation: 'Deep-ocean mineral geysers supporting life via bacterial chemosynthesis without sunlight' },
    ],
    timelineEvents: [
      { label: 'Alfred Wegener proposes Continental Drift and the supercontinent Pangaea', yearLabel: '1912–1915 CE', order: 1 },
      { label: 'Marie Tharp maps the Mid-Atlantic Ridge and discovers its central rift valley from sonar data', yearLabel: '1952–1957 CE', order: 2 },
      { label: 'Magnetic stripes on the seafloor and Tuzo Wilson’s transform faults unify Plate Tectonics', yearLabel: '1963–1967 CE', order: 3 },
      { label: 'Submersible Alvin discovers chemosynthetic tube-worm ecosystems at Galápagos hydrothermal vents', yearLabel: '1977 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Oceanographic Cartographer with Marie Tharp at Lamont Geological Observatory (1953 CE)',
      situation:
        'Your V-shaped rift valley plotted down the center of the Mid-Atlantic Ridge looks suspiciously like continental drift, which senior colleagues initially dismiss as "girl talk."',
      options: [
        {
          label: 'Cross-check the sonar profiles against plotting of earthquake epicenters along the ridge to prove the rift valley is real and geologically active',
          isBest: true,
          feedback:
            'Scientific triumph! When earthquake epicenters lined up dot-for-dot inside Marie Tharp’s rift valley, even skeptics realized seafloor spreading was real.',
        },
        {
          label: 'Erase the rift valley from the map to please skeptics',
          isBest: false,
          feedback:
            'Following empirical sonar and seismic evidence revolutionized Earth science.',
        },
        {
          label: 'Assume the ocean floor is a flat, featureless bathtub',
          isBest: false,
          feedback:
            'Tharp and Heezen’s maps revealed the longest mountain range on Earth beneath the waves.',
        },
      ],
    },
    quiz: {
      prompt: 'What discovery by oceanographic cartographer Marie Tharp in the 1950s provided the decisive visual proof of seafloor spreading?',
      options: [
        'A continuous V-shaped volcanic rift valley running down the crest of the Mid-Atlantic Ridge',
        'The ruins of a Bronze Age city at the North Pole',
        'A tunnel connecting London and New York',
        'Oil fields on the surface of the Moon',
      ],
      answer: 'A continuous V-shaped volcanic rift valley running down the crest of the Mid-Atlantic Ridge',
      explanation: 'By transforming raw sonar soundings into three-dimensional ocean-floor maps, Marie Tharp revealed the global mid-ocean rift system where new crust forms.',
    },
  },
  {
    id: 'level-70',
    levelNumber: 70,
    eraSpan: '1951 CE – 1979 CE',
    title: 'European Integration, Peace & the Helsinki Process',
    subtitle: 'Pooling coal and steel for peace, the Treaty of Rome, the Erasmus student exchange, and human rights diplomacy.',
    visualType: 'united-nations-hall',
    video: {
      title: 'Postwar Europe & European Integration',
      channel: 'CrashCourse European History',
      youtubeId: 'df25c2K7R6c',
    },
    story:
      'Between 1870 and 1945, France and Germany fought three devastating wars. On May 9, 1950, French Foreign Minister Robert Schuman and Jean Monnet proposed a bold institutional solution: place French and German coal and steel production — the literal raw materials of war — under a common democratic High Authority open to other European nations, making war between them *"not merely unthinkable, but materially impossible."* In 1951, six countries (France, West Germany, Italy, Belgium, the Netherlands, and Luxembourg) signed the Treaty of Paris creating the European Coal and Steel Community, followed by the 1957 Treaty of Rome, the 1975 Helsinki Accords on human rights and borders, and scientific collaborations like CERN (1954) and the Erasmus student program (1987).',
    tip: 'Founded in Geneva in 1954 to unite European physicists in peaceful research, CERN not only discovered the W, Z, and Higgs bosons — it is also where Tim Berners-Lee invented the World Wide Web in 1989!',
    vocabulary: [
      { target: 'Schuman Declaration (1950)', translation: 'Proposal to pool French and German coal and steel industries so war between them became materially impossible' },
      { target: 'European Coal & Steel Community (1951)', translation: 'Six-nation supranational community that laid the foundation for modern European peace' },
      { target: 'CERN (1954)', translation: 'European Organization for Nuclear Research in Geneva, a model of peaceful cross-border big science' },
      { target: 'Helsinki Final Act (1975)', translation: '35-nation diplomatic accord linking border security with human rights and scientific exchange' },
    ],
    timelineEvents: [
      { label: 'Robert Schuman proposes pooling European coal and steel; six nations sign the Treaty of Paris', yearLabel: '1950–1951 CE', order: 1 },
      { label: 'Twelve European countries found CERN in Geneva for peaceful fundamental physics', yearLabel: '1954 CE', order: 2 },
      { label: 'Treaty of Rome establishes the European Economic Community; EEA later links EFTA states like Norway', yearLabel: '1957–1994 CE', order: 3 },
      { label: 'Helsinki Final Act codifies human rights baskets and peaceful dispute resolution across 35 states', yearLabel: '1975 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Peace Architect Advising France & West Germany (May 1950)',
      situation:
        'Three wars in 75 years have devastated Europe over control of the coal and steel regions of the Ruhr, Saar, and Lorraine.',
      options: [
        {
          label: 'Pool coal and steel production under a shared, transparent democratic institution with equal rights for all member states',
          isBest: true,
          feedback:
            'Visionary statesmanship! Turning the instruments of war into instruments of shared prosperity produced the longest period of peace in Western European history.',
        },
        {
          label: 'Build higher fortresses along the Rhine and forbid cross-border trade',
          isBest: false,
          feedback:
            'Fortresses and economic nationalism had repeatedly failed to prevent conflict.',
        },
        {
          label: 'Ban universities and scientific collaboration across borders',
          isBest: false,
          feedback:
            'Joint institutions like CERN and Erasmus strengthened peace through personal and scientific ties.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did the 1950 Schuman Declaration specifically choose the COAL and STEEL industries as the starting point for European integration?',
      options: [
        'Because coal and steel were the essential industrial inputs for manufacturing weapons, so pooling them transparently made secret rearmament and war impossible',
        'Because Europe had no farms or rivers',
        'Because coal was used to power satellites',
        'Because steel had just been discovered in 1949',
      ],
      answer: 'Because coal and steel were the essential industrial inputs for manufacturing weapons, so pooling them transparently made secret rearmament and war impossible',
      explanation: 'By placing Ruhr and Lorraine coal and steel under joint oversight, former enemies bound their economies together in transparent peace.',
    },
  },
  {
    id: 'level-71',
    levelNumber: 71,
    eraSpan: '1943 CE – 1985 CE',
    title: 'Green Revolution, Seed Banks & Global Food Security',
    subtitle: 'Norman Borlaug’s disease-resistant dwarf wheat, M.S. Swaminathan, Yuan Longping’s hybrid rice, and the Svalbard Global Seed Vault.',
    visualType: 'neolithic-hearth',
    video: {
      title: 'The Green Revolution & Global Agriculture',
      channel: 'CrashCourse World History',
      youtubeId: 'HucSCNQ01X4',
    },
    story:
      'In the mid-20th century, rapid population growth sparked widespread fears of catastrophic famines across Asia and Latin America. Working in Mexico from 1944, agronomist Norman Borlaug cross-bred Japanese *Norin 10* semi-dwarf wheat with rust-resistant strains to create short, sturdy stalks that held heavy grain heads without toppling over (*lodging*). Partnering with Indian geneticist M.S. Swaminathan in the 1960s, these high-yielding varieties doubled wheat harvests in India and Pakistan within five years. In China in 1973, agronomist Yuan Longping developed high-yield hybrid rice, increasing output by 20–30%. To ensure traditional crop genetic diversity is never lost to climate change or war, Norway opened the Svalbard Global Seed Vault deep inside permafrost on Spitsbergen in 2008.',
    tip: 'Tall wheat varieties used to fall over ("lodge") when given extra fertilizer because their stalks grew too thin and top-heavy; semi-dwarf genes kept the stalks short and strong so energy went into the grain!',
    vocabulary: [
      { target: 'Norman Borlaug (1914–2009)', translation: 'Agronomist and 1970 Nobel Peace Prize laureate whose disease-resistant semi-dwarf wheat prevented mass famine' },
      { target: 'M.S. Swaminathan (1925–2023)', translation: 'Indian geneticist who led India’s Green Revolution and later championed sustainable "Evergreen Revolution" farming' },
      { target: 'Yuan Longping (1930–2021)', translation: 'Chinese botanist who developed the first high-yielding hybrid rice varieties in the 1970s' },
      { target: 'Svalbard Global Seed Vault (2008)', translation: 'Backup seed repository at 78°N in Norwegian permafrost safeguarding 1.2+ million crop samples from around the world' },
    ],
    timelineEvents: [
      { label: 'Norman Borlaug breeds stem-rust-resistant semi-dwarf wheat varieties in Sonora, Mexico', yearLabel: '1944–1956 CE', order: 1 },
      { label: 'M.S. Swaminathan and Borlaug introduce high-yielding wheat to India and Pakistan, averting famine', yearLabel: '1965–1970 CE', order: 2 },
      { label: 'Yuan Longping develops three-line hybrid rice, boosting Asian rice harvests by 20%+', yearLabel: '1973 CE', order: 3 },
      { label: 'Norway opens the Svalbard Global Seed Vault in Longyearbyen to protect global crop biodiversity', yearLabel: '2008 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Global Crop Biodiversity Director (2008 CE)',
      situation:
        'Modern farming relies on a small number of high-yielding crop varieties, while regional gene banks in tropical or conflict-prone areas risk losing ancient heirloom seeds if power fails.',
      options: [
        {
          label: 'Preserve duplicate safety samples of over one million seed varieties inside the naturally frozen permafrost of the Svalbard Global Seed Vault while supporting local seed banks',
          isBest: true,
          feedback:
            'Long-term foresight! When war damaged the ICARDA gene bank in Aleppo, researchers were able to withdraw their backup seeds from Svalbard in 2015 to replant and restore the collection.',
        },
        {
          label: 'Destroy all traditional heirloom seeds and keep only one variety of wheat on Earth',
          isBest: false,
          feedback:
            'Genetic monocultures are vulnerable to new plant diseases and droughts; genetic diversity is essential.',
        },
        {
          label: 'Store seeds in an uncooled glass greenhouse in the Sahara Desert',
          isBest: false,
          feedback:
            'Seeds stay viable for centuries only when kept dry and frozen at -18°C.',
        },
      ],
    },
    quiz: {
      prompt: 'Why did crossing wheat with the Japanese "Norin 10" semi-dwarf variety dramatically increase grain harvests during the Green Revolution?',
      options: [
        'Shorter, sturdier stalks directed plant energy into the grain head and prevented heavy plants from falling over (lodging) in wind and rain',
        'It allowed wheat to grow at the bottom of the ocean',
        'It made wheat glow in the dark',
        'It eliminated the need for sunlight or water',
      ],
      answer: 'Shorter, sturdier stalks directed plant energy into the grain head and prevented heavy plants from falling over (lodging) in wind and rain',
      explanation: 'Semi-dwarf stature combined with stem-rust resistance allowed crops to support heavy ears of grain without collapsing before harvest.',
    },
  },
  {
    id: 'level-72',
    levelNumber: 72,
    eraSpan: '1967 CE – 1980 CE',
    title: 'Smallpox Eradication, Oral Rehydration & Global Public Health',
    subtitle: 'Ring vaccination, Viktor Zhdanov and D.A. Henderson, bifurcated needles, and ORS saving 70 million children.',
    visualType: 'pasteur-lab',
    video: {
      title: 'How Humanity Eradicated Smallpox',
      channel: 'TED-Ed',
      youtubeId: 'yqUFy-t4MlQ',
    },
    story:
      'For over 3,000 years, smallpox (*Variola major*) was one of humanity’s deadliest plagues, killing 300 million people in the 20th century alone. In 1958, Soviet virologist Viktor Zhdanov proposed to the World Health Organization that humanity unite across Cold War divides to eradicate smallpox completely. Beginning in 1967 under epidemiologist D.A. Henderson, with field breakthroughs by William Foege in Nigeria (who pioneered **ring vaccination** — rapidly isolating cases and vaccinating every contact around an outbreak) and engineer Benjamin Rubin’s **bifurcated needle** (which used one-fourth as much vaccine per dose), health workers across 50+ nations tracked down the final natural case in Somalia in 1977. In May 1980, the WHO certified smallpox eradicated — the first disease in history wiped off the Earth by human cooperation. Around the same time in Dhaka and Kolkata (1968–1971), Drs. Dilip Mahalanabis, David Nalin, and Richard Cash proved that **Oral Rehydration Therapy (ORT)** — a simple solution of clean water, glucose, and salt — reduced cholera and diarrheal mortality from 30% to under 1%.',
    tip: 'The medical journal *The Lancet* called Oral Rehydration Therapy (sugar + salt + water, which uses the intestinal sodium-glucose cotransporter to absorb water) "potentially the most important medical advance of the 20th century," having saved an estimated 70+ million lives!',
    vocabulary: [
      { target: 'Ring Vaccination', translation: 'Surveillance-and-containment strategy of vaccinating all contacts and neighbors around a detected outbreak' },
      { target: 'Bifurcated Needle (1965)', translation: 'Two-pronged steel needle invented by Benjamin Rubin and waived of patent royalties by Wyeth to vaccinate millions' },
      { target: 'Smallpox Eradication (1980)', translation: 'First complete global elimination of a human infectious disease, achieved via international WHO cooperation' },
      { target: 'Oral Rehydration Therapy (ORT)', translation: 'Balanced glucose-and-electrolyte drink pioneered in Bangladesh and India that saved 70+ million lives from dehydration' },
    ],
    timelineEvents: [
      { label: 'Viktor Zhdanov proposes global smallpox eradication; WHO launches the intensified campaign under D.A. Henderson', yearLabel: '1958–1967 CE', order: 1 },
      { label: 'Drs. Nalin, Cash, and Dilip Mahalanabis demonstrate Oral Rehydration Therapy during cholera crises in Bengal', yearLabel: '1968–1971 CE', order: 2 },
      { label: 'Ali Maow Maalin in Somalia recovers from the world’s last naturally occurring case of smallpox', yearLabel: '1977 CE', order: 3 },
      { label: 'World Health Assembly officially certifies the global eradication of smallpox', yearLabel: '1980 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Field Epidemiologist in Eastern Nigeria with Dr. William Foege (1967 CE)',
      situation:
        'A smallpox outbreak begins in remote villages, but your vaccine shipment is delayed and you only have enough doses for 15% of the regional population.',
      options: [
        {
          label: 'Use surveillance and ring vaccination: work with local village networks to spot every active case immediately and vaccinate a protective ring of contacts around each outbreak',
          isBest: true,
          feedback:
            'Epidemiological masterstroke! Foege’s ring vaccination halted the outbreak with limited doses and became the global strategy that eradicated smallpox.',
        },
        {
          label: 'Throw away the remaining doses and give up',
          isBest: false,
          feedback:
            'Targeted surveillance and containment multiplied the effectiveness of every single dose.',
        },
        {
          label: 'Vaccinate only people who live 5,000 kilometers away from the outbreak',
          isBest: false,
          feedback:
            'Breaking the chain of transmission requires immunizing the immediate contacts around active cases.',
        },
      ],
    },
    quiz: {
      prompt: 'How did the "ring vaccination" strategy help eradicate smallpox worldwide by 1980?',
      options: [
        'Instead of waiting to vaccinate 100% of every population at once, teams rapidly identified each outbreak and vaccinated a protective ring of contacts around every patient to break transmission',
        'Patients wore gold rings on their fingers',
        'Vaccines were only given inside circular stadiums',
        'Doctors used telephones to ring patients instead of visiting them',
      ],
      answer: 'Instead of waiting to vaccinate 100% of every population at once, teams rapidly identified each outbreak and vaccinated a protective ring of contacts around every patient to break transmission',
      explanation: 'Surveillance and containment (ring vaccination) starved the smallpox virus of susceptible hosts around every flare-up.',
    },
  },
  {
    id: 'level-73',
    levelNumber: 73,
    eraSpan: '1947 CE – 1980 CE',
    title: 'Transistors, Integrated Circuits & the Personal Computer',
    subtitle: 'Bell Labs’ transistor, Noyce and Kilby’s silicon microchip, Margaret Hamilton’s Apollo software, and Xerox PARC’s GUI.',
    visualType: 'space-apollo',
    video: {
      title: 'The Transistor, Microchip & Personal Computer',
      channel: 'CrashCourse Computer Science',
      youtubeId: 'Ow2Cx2JwMTo',
    },
    story:
      'Early electronic computers like ENIAC (1945) weighed 27 tons and used 18,000 fragile glass vacuum tubes that burned out constantly. In December 1947 at Bell Labs, John Bardeen, Walter Brattain, and William Shockley invented the solid-state **transistor**, a semiconductor switch with no moving parts. A decade later (1958–1959), Jack Kilby and Robert Noyce independently invented the **integrated circuit (microchip)**, etching multiple transistors onto a single slice of silicon. When NASA’s Apollo 11 landed on the Moon in July 1969, its guidance computer ran on silicon integrated circuits and fault-tolerant flight software engineered by **Margaret Hamilton** — who coined the term *"software engineering."* In the 1970s, Intel’s first microprocessor (the 4004, 1971) and Xerox PARC’s Alto (1973, with mouse, windows, and Ethernet) launched the personal computer revolution.',
    tip: 'Three minutes before Apollo 11 touched down on the Moon, radar data overloaded the guidance computer — and Margaret Hamilton’s priority-scheduling software automatically dropped low-priority tasks so Neil Armstrong and Buzz Aldrin could land safely!',
    vocabulary: [
      { target: 'Transistor (1947)', translation: 'Solid-state semiconductor switch and amplifier that replaced bulky, hot vacuum tubes' },
      { target: 'Integrated Circuit (1958–1959)', translation: 'Microchip combining transistors, resistors, and capacitors on a single piece of silicon' },
      { target: 'Margaret Hamilton (b. 1936)', translation: 'Director of the MIT Software Engineering Division that wrote the fault-tolerant Apollo flight software' },
      { target: 'Moore’s Law (1965)', translation: 'Gordon Moore’s observation that the number of transistors on a microchip roughly doubled every two years' },
    ],
    timelineEvents: [
      { label: 'Bardeen, Brattain, and Shockley invent the point-contact transistor at Bell Labs', yearLabel: '1947 CE', order: 1 },
      { label: 'Jack Kilby (1958) and Robert Noyce (1959) create the integrated circuit (silicon microchip)', yearLabel: '1958–1959 CE', order: 2 },
      { label: 'Margaret Hamilton’s priority-driven Apollo Guidance Computer software saves the Apollo 11 lunar landing', yearLabel: '1969 CE', order: 3 },
      { label: 'Intel releases the 4004 microprocessor (1971) and Xerox PARC demonstrates the graphical user interface (1973)', yearLabel: '1971–1973 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Flight Software Director with Margaret Hamilton at MIT (1968 CE)',
      situation:
        'During a lunar landing, an astronaut might accidentally leave a radar switch in the wrong position, flooding the onboard computer with extra interrupts at the most critical second.',
      options: [
        {
          label: 'Design asynchronous priority-executive software that automatically sheds low-priority tasks and keeps thruster and landing calculations running first',
          isBest: true,
          feedback:
            'Mission saved! That exact scenario (Program Alarms 1201 and 1202) happened during Apollo 11’s descent in July 1969, and Hamilton’s software kept the lander stable.',
        },
        {
          label: 'Let the computer freeze completely whenever an unexpected switch is flipped',
          isBest: false,
          feedback:
            'A total system crash during lunar descent would have forced an immediate abort.',
        },
        {
          label: 'Remove the computer and calculate lunar orbital mechanics with chalk on a blackboard',
          isBest: false,
          feedback:
            'Real-time thruster guidance required millisecond digital computation.',
        },
      ],
    },
    quiz: {
      prompt: 'How did Margaret Hamilton’s software design prevent an abort during Apollo 11’s 1969 lunar landing when "1202" and "1201" computer overload alarms sounded?',
      options: [
        'Its asynchronous priority-scheduling executive automatically dropped lower-priority radar display tasks to dedicate CPU cycles to landing and thruster control',
        'It turned off the rocket engines 50 kilometers above the Moon',
        'It replaced silicon chips with steam valves',
        'It rebooted by waiting 24 hours',
      ],
      answer: 'Its asynchronous priority-scheduling executive automatically dropped lower-priority radar display tasks to dedicate CPU cycles to landing and thruster control',
      explanation: 'Hamilton’s fault-tolerant software architecture pioneered modern real-time reliability engineering.',
    },
  },
  {
    id: 'level-74',
    levelNumber: 74,
    eraSpan: '1966 CE – 1995 CE',
    title: 'Fiber Optics, GPS & Mobile Telecommunications',
    subtitle: 'Charles Kao’s ultra-pure glass fibers, the CCD digital camera sensor, GPS satellites, and the GSM mobile standard.',
    visualType: 'digital-web',
    video: {
      title: 'How Fiber Optics & Mobile Networks Connected the World',
      channel: 'CrashCourse Computer Science',
      youtubeId: 'AEaKrq3SpW8',
    },
    story:
      'For the Internet and mobile smartphones to become global, three hardware breakthroughs were needed. First, in 1966 physicist **Charles K. Kao** proved that light loss in glass fibers was caused by removable chemical impurities rather than a flaw of glass itself — leading to ultra-pure **fiber-optic cables** that now carry 99% of transoceanic internet traffic as laser pulses. Second, in 1969 Willard Boyle and George E. Smith invented the **Charge-Coupled Device (CCD)**, turning light into digital pixels for cameras and space telescopes. Third, **Gladys West** modeled Earth’s exact geoid shape from satellite radar data (1970s–80s) to make **GPS** accurate, while Nordic engineers (NMT, 1981) and European standards bodies (GSM, 1991) created cross-border cellular networks and SMS.',
    tip: 'Mathematician Dr. Gladys West programmed IBM stretch computers at Dahlgren to model the gravitational distortions of Earth’s oceans and continents — the essential mathematical geoid model inside every GPS receiver!',
    vocabulary: [
      { target: 'Charles K. Kao (1933–2018)', translation: '"Father of Fiber Optics" and 2009 Physics Nobel laureate who showed ultra-pure silica glass could carry laser data over long distances' },
      { target: 'Charge-Coupled Device (CCD, 1969)', translation: 'Semiconductor image sensor that converts photons into digital electrical charges' },
      { target: 'Dr. Gladys West (b. 1930)', translation: 'Mathematician whose satellite geodesy models of Earth’s shape enabled accurate GPS navigation' },
      { target: 'NMT (1981) & GSM (1991)', translation: 'Nordic Mobile Telephone and Global System for Mobile Communications standards that pioneered seamless international roaming' },
    ],
    timelineEvents: [
      { label: 'Charles Kao calculates that purified silica glass fibers can transmit optical data over kilometers', yearLabel: '1966 CE', order: 1 },
      { label: 'Boyle and Smith invent the CCD digital image sensor; Corning produces the first low-loss optical fiber', yearLabel: '1969–1970 CE', order: 2 },
      { label: 'Gladys West computes precision satellite geoid models; Nordic Mobile Telephone (NMT) launches across Scandinavia', yearLabel: '1978–1981 CE', order: 3 },
      { label: 'First transatlantic fiber-optic cable (TAT-8, 1988) and GSM digital mobile network (1991) go live', yearLabel: '1988–1991 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Telecommunications Standards Engineer in the Nordics & Europe (1982 CE)',
      situation:
        'Each country has incompatible analog car phones that stop working the moment a driver crosses a national border.',
      options: [
        {
          label: 'Co-develop an open, shared digital cellular standard (GSM) with common frequencies and SIM cards so any phone works seamlessly across borders',
          isBest: true,
          feedback:
            'Spot on! Building on the cooperative Nordic NMT experience, the open GSM standard united Europe and eventually over 80% of the world’s mobile networks.',
        },
        {
          label: 'Require travelers to carry 15 different heavy radios in their backpack',
          isBest: false,
          feedback:
            'Incompatible national monopolies slowed adoption and raised costs.',
        },
        {
          label: 'Replace undersea fiber-optic cables with paper airplanes',
          isBest: false,
          feedback:
            'Subsea silica fiber-optic cables carry terabits per second across oceans.',
        },
      ],
    },
    quiz: {
      prompt: 'What physical medium carries roughly 99% of international internet data between continents today?',
      options: [
        'Undersea fiber-optic cables made of ultra-pure silica glass carrying pulses of laser light (pioneered by Charles K. Kao)',
        'Hot-air balloons floating over the Atlantic',
        'Shortwave AM radio towers from 1922',
        'Carrier pigeons',
      ],
      answer: 'Undersea fiber-optic cables made of ultra-pure silica glass carrying pulses of laser light (pioneered by Charles K. Kao)',
      explanation: 'Hundreds of thousands of kilometers of submarine fiber-optic cables on the seabed transmit global internet traffic at the speed of light in glass.',
    },
  },
  {
    id: 'level-75',
    levelNumber: 75,
    eraSpan: '1959 CE – 1998 CE',
    title: 'The Antarctic Treaty & Saving Earth’s Shared Commons',
    subtitle: 'Antarctica as a continent for peace and science, the Law of the Sea, and the Madrid Protocol.',
    visualType: 'ai-future-earth',
    video: {
      title: 'How the Antarctic Treaty Protected a Continent',
      channel: 'TED-Ed',
      youtubeId: 's_iwrt7D5OA',
    },
    story:
      'At the height of the Cold War during the International Geophysical Year (1957–1958), scientists from 12 countries cooperated across Antarctica to study glaciers, the ionosphere, and climate. Inspired by that scientific solidarity, diplomats signed the **Antarctic Treaty** on December 1, 1959 — setting aside the entire continent south of 60°S (~10% of Earth’s land surface) as a demilitarized preserve dedicated exclusively to peaceful scientific research, banning nuclear weapons and radioactive waste, and mandating free exchange of scientific findings. In 1982, the UN Convention on the Law of the Sea (UNCLOS) established legal stewardship over the world’s oceans, and in 1991 the **Madrid Protocol** banned all mining and mineral extraction in Antarctica.',
    tip: 'It was British Antarctic Survey scientists Joe Farman, Brian Gardiner, and Jonathan Shanklin at Halley Bay Station in Antarctica who discovered the springtime ozone hole in 1985 — proving why open Antarctic science stations are vital for the whole planet!',
    vocabulary: [
      { target: 'International Geophysical Year (1957–58)', translation: '67-nation scientific collaboration that measured Earth’s poles, oceans, and atmosphere and inspired the Antarctic Treaty' },
      { target: 'Antarctic Treaty (1959)', translation: 'Landmark treaty dedicating Antarctica exclusively to peace and open science with zero military bases' },
      { target: 'Vostok & Dome C Ice Cores', translation: 'Antarctic ice cores preserving 800,000 years of trapped atmospheric greenhouse-gas history' },
      { target: 'Madrid Protocol (1991)', translation: 'Environmental protocol designating Antarctica as a natural reserve and prohibiting mineral mining' },
    ],
    timelineEvents: [
      { label: 'Roald Amundsen’s Norwegian expedition reaches the geographic South Pole first', yearLabel: '1911 CE', order: 1 },
      { label: 'International Geophysical Year unites 67 nations in polar and atmospheric research', yearLabel: '1957–1958 CE', order: 2 },
      { label: 'Twelve nations sign the Antarctic Treaty, reserving the continent for peace and open science', yearLabel: '1959 CE', order: 3 },
      { label: 'Madrid Protocol bans Antarctic mining and protects polar ecosystems', yearLabel: '1991–1998 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Delegate at the Washington Conference on Antarctica (December 1959)',
      situation:
        'Seven countries have overlapping territorial claims in Antarctica, and Cold War superpowers worry the continent could be used for military bases or nuclear tests.',
      options: [
        {
          label: 'Freeze territorial disputes, ban all military activity and nuclear testing south of 60°S, allow mutual inspection of all stations, and guarantee free sharing of scientific data',
          isBest: true,
          feedback:
            'Diplomatic triumph! Over 55 nations are now party to the Antarctic Treaty, making it one of history’s most enduring peace agreements.',
        },
        {
          label: 'Turn Antarctica into a battlefield of rival fortresses',
          isBest: false,
          feedback:
            'Militarizing the polar ice sheet would have endangered global peace and destroyed a pristine climate archive.',
        },
        {
          label: 'Ban scientists from measuring ice cores or the atmosphere',
          isBest: false,
          feedback:
            'Antarctic ice cores and atmospheric stations gave humanity its clearest warnings on ozone depletion and climate change.',
        },
      ],
    },
    quiz: {
      prompt: 'What does the 1959 Antarctic Treaty (and its 1991 Madrid Protocol) establish for the entire continent of Antarctica?',
      options: [
        'Antarctica is a demilitarized natural reserve dedicated exclusively to peace and open scientific research, with military bases, nuclear testing, and mining prohibited',
        'Antarctica is divided into coal mines and weapons testing ranges',
        'Only tourists on cruise ships are allowed to visit',
        'Scientific data collected in Antarctica must be kept secret for 100 years',
      ],
      answer: 'Antarctica is a demilitarized natural reserve dedicated exclusively to peace and open scientific research, with military bases, nuclear testing, and mining prohibited',
      explanation: 'Signed in 1959 and strengthened by the 1991 Madrid Protocol, the Antarctic Treaty system protects 10% of Earth’s land area as a peaceful scientific commons.',
    },
  },
  {
    id: 'level-76',
    levelNumber: 76,
    eraSpan: '1970 CE – 2020 CE',
    title: 'Lithium-Ion Batteries, Solar Photovoltaics & the Clean Energy Transition',
    subtitle: 'Whittingham, Goodenough, and Yoshino’s rechargeable lithium battery, silicon solar cells, and offshore wind.',
    visualType: 'ai-future-earth',
    video: {
      title: 'How Lithium-Ion Batteries & Solar Power Changed Energy',
      channel: 'TED-Ed',
      youtubeId: 'VxMM4g2Sk8U',
    },
    story:
      'In 1954 at Bell Labs, Daryl Chapin, Calvin Fuller, and Gerald Pearson demonstrated the first practical silicon solar photovoltaic cell (converting sunlight directly into electricity via Einstein’s photoelectric effect), initially used to power Vanguard I (1958) and space satellites. To store renewable electricity without fossil fuels, chemists **M. Stanley Whittingham** (1970s titanium disulfide cathode), **John B. Goodenough** (1980 cobalt-oxide and later iron-phosphate cathodes), and **Akira Yoshino** (1985 safe carbon anode) created the lightweight rechargeable **lithium-ion battery** — awarded the 2019 Nobel Prize in Chemistry. Between 2000 and 2024, manufacturing learning curves ("Swanson’s Law") drove solar photovoltaic module costs down by more than 90% and lithium-ion battery costs down by nearly 90%, making solar, wind, and electric mobility the fastest-growing energy technologies in history.',
    tip: 'John B. Goodenough co-invented RAM magnetic core memory in the 1950s, discovered the lithium-cobalt-oxide battery cathode in 1980 at age 57, discovered the lithium-iron-phosphate (LFP) cathode in 1996 at age 74, and won the Nobel Prize in Chemistry in 2019 at age 97!',
    vocabulary: [
      { target: 'Photovoltaic Effect', translation: 'Direct conversion of sunlight into electric current inside semiconductor solar cells' },
      { target: 'Lithium-Ion Battery (1976–1991)', translation: 'Rechargeable battery developed by Whittingham, Goodenough, and Yoshino where lithium ions shuttle between anode and cathode' },
      { target: 'Swanson’s Law', translation: 'Observation that solar photovoltaic module prices fall by roughly 20% for every doubling of global cumulative production' },
      { target: 'Pumped-Storage & Grid Batteries', translation: 'Storing surplus wind and solar electricity as elevated water in mountain reservoirs or utility battery banks' },
    ],
    timelineEvents: [
      { label: 'Bell Labs demonstrates the first practical silicon solar cell (6% efficiency) for satellites', yearLabel: '1954–1958 CE', order: 1 },
      { label: 'Whittingham (1976), Goodenough (1980), and Yoshino (1985) develop the rechargeable lithium-ion battery', yearLabel: '1976–1985 CE', order: 2 },
      { label: 'Denmark builds the world’s first offshore wind farm at Vindeby; Norway electrifies ferries and vehicles', yearLabel: '1991–2020 CE', order: 3 },
      { label: 'Whittingham, Goodenough, and Yoshino receive the Nobel Prize in Chemistry as solar and battery costs plunge 90%', yearLabel: '2019 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'National Grid & Energy Transition Architect (2025 CE)',
      situation:
        'Solar and wind turbines generate abundant cheap electricity on sunny and windy days, but households also need reliable power on calm winter evenings.',
      options: [
        {
          label: 'Combine wind and solar with hydroelectric reservoirs, grid-scale lithium-iron-phosphate batteries, cross-border HVDC interconnectors, and smart demand-response',
          isBest: true,
          feedback:
            'Smart grid engineering! Pairing variable renewables with hydro reservoirs, batteries, and HVDC cables balances supply and demand cleanly.',
        },
        {
          label: 'Disconnect all batteries and throw away surplus solar power without storing it',
          isBest: false,
          feedback:
            'Energy storage and grid interconnections are what turn intermittent generation into 24/7 reliability.',
        },
        {
          label: 'Ban insulation in houses so more heat escapes',
          isBest: false,
          feedback:
            'Building insulation and heat pumps are the fastest ways to reduce winter peak demand.',
        },
      ],
    },
    quiz: {
      prompt: 'For what breakthrough did M. Stanley Whittingham, John B. Goodenough, and Akira Yoshino share the 2019 Nobel Prize in Chemistry?',
      options: [
        'Developing the lightweight, rechargeable lithium-ion battery that powers laptops, smartphones, electric vehicles, and renewable grid storage',
        'Inventing the coal-fired steam engine in 1769',
        'Discovering gold in California',
        'Building the first wooden windmill in 1200 CE',
      ],
      answer: 'Developing the lightweight, rechargeable lithium-ion battery that powers laptops, smartphones, electric vehicles, and renewable grid storage',
      explanation: 'Their complementary breakthroughs in intercalation cathodes and carbon anodes created a safe, high-energy-density rechargeable battery.',
    },
  },
  {
    id: 'level-77',
    levelNumber: 77,
    eraSpan: '1990 CE – 2023 CE',
    title: 'CRISPR Gene Editing & mRNA Therapeutics',
    subtitle: 'Katalin Karikó and Drew Weissman’s modified mRNA, Charpentier and Doudna’s CRISPR-Cas9, and curing sickle-cell disease.',
    visualType: 'pasteur-lab',
    video: {
      title: 'CRISPR & mRNA: The New Era of Biotechnology',
      channel: 'TED-Ed',
      youtubeId: 'TdBAHexVYzc',
    },
    story:
      'Two molecular biology breakthroughs in the early 21st century revolutionized medicine. First, beginning in the 1990s at the University of Pennsylvania, biochemist **Katalin Karikó** and immunologist **Drew Weissman** persisted through years of rejected grants to discover in 2005 that replacing uridine with **pseudouridine** in synthetic messenger RNA (mRNA) prevented inflammatory immune reactions while teaching cells to make protective proteins — earning the 2023 Nobel Prize in Physiology or Medicine. Second, after microbiologist Francisco Mojica noticed repeating bacterial DNA sequences (*CRISPR*) that bacteria use to remember viruses, **Emmanuelle Charpentier** and **Jennifer Doudna** demonstrated in 2012 that the RNA-guided **CRISPR-Cas9** enzyme can act as programmable "molecular scissors" to edit DNA at precise locations — winning the 2020 Nobel Prize in Chemistry and leading in 2023 to the first approved gene-editing cure for sickle-cell anemia.',
    tip: 'CRISPR originally evolved billions of years ago as an adaptive immune system inside ordinary bacteria (like *Streptococcus thermophilus* used to make yogurt!) to snip invading viral DNA!',
    vocabulary: [
      { target: 'Messenger RNA (mRNA)', translation: 'Single-stranded genetic molecule that carries protein-building instructions from DNA to the cell’s ribosomes' },
      { target: 'Katalin Karikó & Drew Weissman', translation: '2023 Nobel laureates who discovered nucleoside modifications (pseudouridine) that made mRNA vaccines safe and effective' },
      { target: 'CRISPR-Cas9 (2012)', translation: 'Programmable RNA-guided gene-editing tool developed by Emmanuelle Charpentier and Jennifer Doudna' },
      { target: 'Somatic vs. Germline Editing', translation: 'Crucial bioethical distinction between treating a consenting patient’s body cells vs. altering heritable embryos' },
    ],
    timelineEvents: [
      { label: 'Francisco Mojica identifies CRISPR repeats in microbes as an adaptive antiviral defense system', yearLabel: '1993–2005 CE', order: 1 },
      { label: 'Katalin Karikó and Drew Weissman publish their pseudouridine modification breakthrough for mRNA', yearLabel: '2005 CE', order: 2 },
      { label: 'Emmanuelle Charpentier and Jennifer Doudna demonstrate programmable CRISPR-Cas9 DNA cleavage', yearLabel: '2012 CE', order: 3 },
      { label: 'First CRISPR gene therapy for sickle-cell disease is approved and Karikó & Weissman win the Nobel Prize', yearLabel: '2023 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'International Bioethics & Clinical Trial Review Board (2023 CE)',
      situation:
        'CRISPR-Cas9 can now edit human DNA accurately. Patients with severe inherited blood disorders (sickle-cell disease and beta-thalassemia) seek a cure.',
      options: [
        {
          label: 'Approve rigorously tested somatic gene therapies on consenting patients’ bone-marrow stem cells while maintaining strict international moratoria on heritable germline editing',
          isBest: true,
          feedback:
            'Responsible bioethics! Somatic editing cures the individual patient’s blood cells without introducing unconsented changes into future generations.',
        },
        {
          label: 'Ban all medical treatments for sickle-cell anemia',
          isBest: false,
          feedback:
            'Safe somatic CRISPR therapy has freed patients from lifelong painful vaso-occlusive crises.',
        },
        {
          label: 'Allow unregulated human embryo experiments without oversight or consent',
          isBest: false,
          feedback:
            'International scientific academies strictly prohibit clinical germline editing without safety and ethical consensus.',
        },
      ],
    },
    quiz: {
      prompt: 'Where did the CRISPR-Cas9 system (adapted for gene editing by Charpentier and Doudna in 2012) originally come from in nature?',
      options: [
        'An ancient natural immune mechanism used by bacteria to recognize and cut the DNA of invading viruses (bacteriophages)',
        'A synthetic plastic invented in 1999',
        'A mineral found only in lunar meteorites',
        'A steam valve from the 19th century',
      ],
      answer: 'An ancient natural immune mechanism used by bacteria to recognize and cut the DNA of invading viruses (bacteriophages)',
      explanation: 'Bacteria store snippets of viral DNA in CRISPR arrays so the Cas9 enzyme can recognize and cleave the virus if it attacks again.',
    },
  },
  {
    id: 'level-78',
    levelNumber: 78,
    eraSpan: '1988 CE – 2025 CE',
    title: 'Earth Observation Satellites, Ice Cores & Climate Accords',
    subtitle: 'Keeling’s Mauna Loa curve, IPCC science, the 2015 Paris Agreement, and Copernicus/NASA Earth-observing satellites.',
    visualType: 'ai-future-earth',
    video: {
      title: 'How Scientists Measure Earth’s Climate System',
      channel: 'CrashCourse Climate & Energy',
      youtubeId: 'ffjIyms1BX4',
    },
    story:
      'In 1856, American scientist **Eunice Newton Foote** demonstrated that glass cylinders filled with carbon dioxide ($\\text{CO}_2$) trapped solar heat far more strongly than dry air, followed by John Tyndall (1859) and Swedish chemist **Svante Arrhenius** (1896), who calculated how burning fossil fuels would warm the atmosphere. Starting in 1958 atop Mauna Loa in Hawaii, geochemist **Charles David Keeling** began continuous daily measurements of atmospheric $\\text{CO}_2$ (the **Keeling Curve**), watching levels rise from 315 parts per million (ppm) in 1958 to over 420 ppm today — higher than at any point in 800,000 years of Antarctic ice-core records. In 1988, the World Meteorological Organization and UN established the **Intergovernmental Panel on Climate Change (IPCC)**, and in December 2015, 195 nations adopted the **Paris Agreement** to limit global warming and reach net-zero emissions.',
    tip: 'Notice the seasonal "sawtooth" zigzag on the Keeling Curve: every May, Northern Hemisphere forests sprout leaves and inhale billions of tons of $\\text{CO}_2$ (pulling the curve down), and every October fallen leaves decay (pushing it back up) — the literal breathing of Earth’s biosphere!',
    vocabulary: [
      { target: 'Eunice Foote (1856) & Svante Arrhenius (1896)', translation: 'Early pioneers who experimentally demonstrated and quantified the greenhouse warming effect of carbon dioxide' },
      { target: 'The Keeling Curve (1958–present)', translation: 'Continuous daily record of atmospheric CO2 measured at Mauna Loa Observatory in Hawaii' },
      { target: 'IPCC (1988)', translation: 'Intergovernmental Panel on Climate Change, synthesizing peer-reviewed climate science for world leaders' },
      { target: 'Paris Agreement (2015)', translation: 'Global climate accord uniting 195 parties to hold warming well below 2°C and pursue 1.5°C' },
    ],
    timelineEvents: [
      { label: 'Eunice Foote (1856), John Tyndall (1859), and Svante Arrhenius (1896) demonstrate CO2 greenhouse warming', yearLabel: '1856–1896 CE', order: 1 },
      { label: 'Charles David Keeling begins continuous atmospheric CO2 measurements at Mauna Loa, Hawaii', yearLabel: '1958 CE', order: 2 },
      { label: 'IPCC is established (1988) and Antarctic Dome C ice cores reconstruct 800,000 years of CO2 and temperature', yearLabel: '1988–2004 CE', order: 3 },
      { label: '195 nations adopt the Paris Climate Agreement as Copernicus and NASA satellites track global emissions', yearLabel: '2015–2025 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Climate Scientist Briefing Global Energy Ministers',
      situation:
        'Ice cores, ocean buoys, and Mauna Loa sensors show atmospheric $\\text{CO}_2$ has risen 50% above pre-industrial levels, while solar, wind, hydro, and heat-pump technologies are now mature and affordable.',
      options: [
        {
          label: 'Accelerate clean electrification, grid storage, industrial efficiency, and forest restoration while using Earth-observation satellites to verify emissions reductions transparently',
          isBest: true,
          feedback:
            'Evidence-based stewardship! Combining clean technology deployment with transparent satellite monitoring turns pledges into measurable progress.',
        },
        {
          label: 'Turn off all weather satellites and thermometer stations',
          isBest: false,
          feedback:
            'Stopping measurements does not stop atmospheric physics.',
        },
        {
          label: 'Wait 500 years before researching clean energy',
          isBest: false,
          feedback:
            'Every decade of avoided emissions directly reduces long-term warming and sea-level rise.',
        },
      ],
    },
    quiz: {
      prompt: 'What causes the regular annual up-and-down "sawtooth" oscillation inside the upward-sloping Keeling Curve of atmospheric CO2?',
      options: [
        'The seasonal breathing of Northern Hemisphere forests: trees absorb CO2 during spring/summer leaf growth and release it when leaves decay in autumn/winter',
        'The Moon moving closer to Earth every Tuesday',
        'Ocean tides turning water into carbon',
        'Volcanoes erupting only in January',
      ],
      answer: 'The seasonal breathing of Northern Hemisphere forests: trees absorb CO2 during spring/summer leaf growth and release it when leaves decay in autumn/winter',
      explanation: 'Because most of Earth’s land forests are in the Northern Hemisphere, their spring/summer photosynthesis creates a measurable global dip in CO2 every year.',
    },
  },
  {
    id: 'level-79',
    levelNumber: 79,
    eraSpan: '2015 CE – Present',
    title: 'Gravitational Waves, Black Hole Imaging & Deep-Space Frontiers',
    subtitle: 'LIGO’s detection of colliding black holes, the Event Horizon Telescope, AlphaFold protein folding, and planetary defense (DART).',
    visualType: 'space-apollo',
    video: {
      title: 'Gravitational Waves & LIGO Explained',
      channel: 'Veritasium / CrashCourse Astronomy',
      youtubeId: '4GbWfNHtHRg',
    },
    story:
      'In the past decade, humanity opened entirely new windows onto the cosmos and the molecular world. On September 14, 2015, the twin laser interferometers of **LIGO** (led by Rainer Weiss, Kip Thorne, and Barry Barish) detected **gravitational waves** — ripples in spacetime predicted by Einstein 100 years earlier — from two black holes colliding 1.3 billion light-years away, measuring a mirror shift smaller than one-thousandth the width of a proton! In 2019, the **Event Horizon Telescope** linked radio dishes across the globe (using imaging algorithms developed by teams including Katie Bouman) to capture the first direct image of a supermassive black hole’s shadow in galaxy M87. In 2020–2024, **AlphaFold** (Demis Hassabis and John Jumper, 2024 Chemistry Nobel) predicted the 3D structures of all 200 million known proteins, and in 2022 NASA’s **DART** spacecraft successfully deflected an asteroid’s orbit in humanity’s first planetary-defense test.',
    tip: 'Dinosaurs had no space program to spot or deflect an incoming asteroid — in September 2022, NASA’s DART mission intentionally impacted the asteroid moonlet Dimorphos and shortened its orbit by 32 minutes, proving humanity can defend Earth from asteroid impacts!',
    vocabulary: [
      { target: 'LIGO Gravitational Waves (2015)', translation: 'Laser interferometer detection of spacetime ripples from merging black holes and neutron stars' },
      { target: 'Event Horizon Telescope (2019)', translation: 'Earth-sized virtual radio telescope array that imaged the black hole shadows of M87* and Sagittarius A*' },
      { target: 'AlphaFold (2020–2024)', translation: 'AI system that solved the 50-year protein-folding problem for 200 million proteins' },
      { target: 'DART Mission (2022)', translation: 'Double Asteroid Redirection Test that successfully altered the orbit of asteroid Dimorphos' },
    ],
    timelineEvents: [
      { label: 'LIGO detects gravitational waves from two merging black holes 1.3 billion light-years away', yearLabel: '2015 CE', order: 1 },
      { label: 'LIGO and Virgo observe a neutron-star collision in both gravitational waves and light (multi-messenger astronomy)', yearLabel: '2017 CE', order: 2 },
      { label: 'Event Horizon Telescope captures the first direct image of a supermassive black hole (M87*)', yearLabel: '2019 CE', order: 3 },
      { label: 'NASA’s DART deflects asteroid Dimorphos (2022) and AlphaFold wins the Nobel Prize for 3D protein structures (2024)', yearLabel: '2022–2024 CE', order: 4 },
    ],
    decisionScenario: {
      role: 'Planetary Defense Coordinator at NASA & ESA (2022 CE)',
      situation:
        'Astronomers want to know for sure whether a kinetic impactor spacecraft can nudge a hazardous asteroid onto a safe trajectory years before it could ever threaten Earth.',
      options: [
        {
          label: 'Test kinetic deflection safely on a harmless binary asteroid (Dimorphos) and measure the exact orbital period change with telescopes worldwide',
          isBest: true,
          feedback:
            'Bullseye! DART’s impact changed Dimorphos’s 11-hour-55-minute orbit by 32 minutes, validating kinetic deflection for planetary defense.',
        },
        {
          label: 'Close all astronomical observatories and hope asteroids never cross Earth’s orbit',
          isBest: false,
          feedback:
            'Early detection by sky-survey telescopes gives humanity years of warning time to deflect a hazard.',
        },
        {
          label: 'Wait until an asteroid is 10 meters above the ground before launching',
          isBest: false,
          feedback:
            'A tiny nudge years in advance shifts an asteroid’s path by thousands of kilometers; waiting until the last second is too late.',
        },
      ],
    },
    quiz: {
      prompt: 'What historic physical phenomenon did the LIGO laser interferometers directly detect for the first time in September 2015?',
      options: [
        'Gravitational waves — ripples in the fabric of spacetime produced by two colliding black holes 1.3 billion light-years away',
        'Sound waves traveling through the vacuum of space from the Sun',
        'Ocean waves on the surface of Venus',
        'Radio broadcasts from ancient Rome',
      ],
      answer: 'Gravitational waves — ripples in the fabric of spacetime produced by two colliding black holes 1.3 billion light-years away',
      explanation: 'Predicted by Albert Einstein in 1916, gravitational waves were detected by LIGO’s 4-kilometer laser arms with sub-proton precision.',
    },
  },
  {
    id: 'level-80',
    levelNumber: 80,
    eraSpan: '4.5 Billion BCE – Future',
    title: 'Grand Capstone: The Arc of Human Knowledge',
    subtitle: 'Synthesizing every era of world history — from deep time and ancient scripts to open science, universal rights, and our planetary future.',
    visualType: 'ai-future-earth',
    video: {
      title: 'The Big History of Human Civilization',
      channel: 'CrashCourse Big History',
      youtubeId: 's_iwrt7D5OA',
    },
    story:
      'Congratulations on reaching the Grand Capstone of Eras of World History! Across every era you have studied, we have traced a single unbroken arc: how a species of toolmakers learned to share ideas across space and time. From Paleolithic cave paintings, Sumerian cuneiform, Minoan Linear B, Olmec rubber, Kushite iron, and the Phoenician alphabet, to the Roman Republic, Gondeshapur, Aksum, Teotihuacan, Silla’s Cheomseongdae observatory, Chola village ballots, Córdoba and Toledo’s translators, Cahokia, Great Zimbabwe, Gutenberg’s press, Edo reforestation, Maxwell’s equations, Marie Curie’s radium, the Nordic labor compacts, smallpox eradication, the Antarctic Treaty, DNA, fiber optics, lithium-ion batteries, CRISPR, LIGO, and the James Webb Space Telescope — every enduring triumph came when humans combined empirical curiosity, open exchange across cultures, and ethical care for one another.',
    tip: 'You have travelled the whole story of Eras of World History! Every level remains unlocked on your map so you can replay any era, timeline challenge, or historical decision scenario anytime.',
    vocabulary: [
      { target: 'Cumulative Cultural Evolution', translation: 'The ratchet effect by which each human generation preserves and improves upon the discoveries of previous generations' },
      { target: 'Cross-Cultural Synthesis', translation: 'How breakthroughs like paper, zero, optics, vaccines, and the Web emerged from many civilizations building together' },
      { target: 'Democratic & Scientific Accountability', translation: 'Institutions — peer review, open data, and constitutional rule of law — that allow societies to self-correct peacefully' },
      { target: 'Long-Term Flourishing', translation: 'Applying historical wisdom to safeguard peace, human dignity, biodiversity, and discovery for centuries to come' },
    ],
    timelineEvents: [
      { label: 'Deep Time, Neolithic farming, and the first river, Aegean, Andean, and Mesoamerican civilizations', yearLabel: '4.5B BCE – 500 BCE', order: 1 },
      { label: 'Classical empires, Silk Road & Indian Ocean monsoon networks, Baghdad, Córdoba, Song China, and Great Zimbabwe', yearLabel: '500 BCE – 1450 CE', order: 2 },
      { label: 'Printing press, Scientific & Industrial revolutions, electromagnetic physics, germ theory, and universal suffrage', yearLabel: '1450–1945 CE', order: 3 },
      { label: 'United Nations, DNA, Smallpox Eradication, Antarctic Treaty, Internet, Clean Energy, CRISPR, LIGO & JWST', yearLabel: '1945–Present', order: 4 },
    ],
    decisionScenario: {
      role: 'Chief Historian of the World History Archive',
      situation:
        'A student asks you what single lesson stands out most clearly after studying every era of human civilization across every continent.',
      options: [
        {
          label: 'No single culture monopolized genius: human progress accelerates whenever societies protect open inquiry, educate every citizen, trade ideas across borders, and cooperate on shared challenges',
          isBest: true,
          feedback:
            'Bravo, Grand Historian! Across every era and every continent, open knowledge, universal dignity, and international cooperation have been humanity’s greatest superpower.',
        },
        {
          label: 'History is just random accidents from which nothing can ever be learned',
          isBest: false,
          feedback:
            'Studying institutional and scientific history helps societies avoid past catastrophes and build on proven solutions.',
        },
        {
          label: 'Burn all archives and isolate every city from the rest of the world',
          isBest: false,
          feedback:
            'Every dark age in history was marked by the severing of trade and knowledge networks.',
        },
      ],
    },
    quiz: {
      prompt: 'Looking across every era of world history in Africa, Asia, the Americas, Oceania, and Europe, what best explains how humanity solved problems like smallpox, ozone depletion, and global communication?',
      options: [
        'Cumulative science and cross-border cooperation — building on discoveries from many cultures and sharing data openly',
        'Every country working in complete secrecy without ever reading foreign books',
        'Abandoning the scientific method and closing schools',
        'Relying on luck alone without institutions or treaties',
      ],
      answer: 'Cumulative science and cross-border cooperation — building on discoveries from many cultures and sharing data openly',
      explanation: 'Congratulations on completing Eras of World History! Knowledge shared and built upon across cultures is the thread that runs through every era.',
    },
  },
]);

