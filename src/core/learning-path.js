/**
 * Language Learning Path (Duolingo-inspired long-term curriculum).
 *
 * Separated from the daily competitive drills into its own "Learning Path" tab.
 * Supports switching between languages ("no" = Norwegian, "en" = English) at any
 * time while preserving independent progress, XP, crowns, streak, and vocabulary
 * mastery per language.
 *
 * Rules:
 * - 1 lesson round per day per language (or unlimited when Admin Mode is active).
 * - Infinite time per lesson (no countdown timer pressure — designed for deep learning over time).
 * - 5 hearts (lives) per lesson attempt.
 * - Interactive Duolingo-style exercise types:
 *   1. `word-bank`: Tap word tiles in order to build the translated sentence.
 *   2. `multiple-choice`: Choose the best translation or meaning.
 *   3. `fill-blank`: Choose the missing word that completes the sentence in context.
 *   4. `match-pairs`: Match 4 vocabulary pairs between target and reference language.
 */

import { STORAGE_KEYS } from './storage.js';

export const MAX_LESSON_HEARTS = 5;

export const LANGUAGE_COURSES = Object.freeze({
  no: {
    id: 'no',
    name: 'Norwegian (Bokmål)',
    nativeName: 'Norsk',
    flag: '🇳🇴',
    badgeCode: 'NO',
    tagline: 'Learn everyday Norwegian step by step — greetings, grammar, travel, and culture.',
    referenceLanguageLabel: 'English',
    targetLanguageLabel: 'Norwegian',
    units: [
      {
        id: 'no-unit-1',
        unitNumber: 1,
        title: 'Unit 1 · Foundations & Greetings',
        description: 'Introduce yourself, greet people politely, and use essential everyday phrases in Norwegian.',
        lessons: [
          {
            id: 'no-u1-l1',
            title: 'Greetings & Basics',
            subtitle: 'Hei, god morgen, takk',
            xpReward: 25,
            tip: 'In Norwegian, "Hei" is the most common hello, while "Tusen takk" literally means "a thousand thanks".',
            vocabulary: [
              { target: 'Hei', translation: 'Hello / Hi' },
              { target: 'God morgen', translation: 'Good morning' },
              { target: 'Tusen takk', translation: 'Thank you very much' },
              { target: 'Ha det bra', translation: 'Goodbye' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'How do you say "Good morning" in Norwegian?',
                sourcePhrase: 'Good morning',
                options: ['God morgen', 'God natt', 'Ha det bra', 'Tusen takk'],
                answer: 'God morgen',
                explanation: '"God morgen" is used in the morning; "God natt" means good night.',
              },
              {
                type: 'word-bank',
                prompt: 'Translate this sentence into English:',
                sourcePhrase: 'Hei, jeg heter Ingrid og jeg bor i Oslo.',
                tokens: ['Hello,', 'my', 'name', 'is', 'Ingrid', 'and', 'I', 'live', 'in', 'Oslo.', 'brother', 'Bergen'],
                answerTokens: ['Hello,', 'my', 'name', 'is', 'Ingrid', 'and', 'I', 'live', 'in', 'Oslo.'],
                explanation: '"Jeg heter ..." literally means "I am called ..." and is the standard way to state your name.',
              },
              {
                type: 'fill-blank',
                prompt: 'Complete the polite Norwegian response:',
                sentenceBefore: 'Tusen',
                sentenceAfter: 'for hjelpen!',
                translationHint: 'Thank you very much for the help!',
                options: ['takk', 'hei', 'morgen', 'kveld'],
                answer: 'takk',
                explanation: '"Tusen takk" = Thank you very much.',
              },
              {
                type: 'word-bank',
                prompt: 'Build the Norwegian sentence for:',
                sourcePhrase: 'Good evening, how are you doing today?',
                tokens: ['God', 'kveld,', 'hvordan', 'går', 'det', 'i', 'dag?', 'morgen', 'hvor'],
                answerTokens: ['God', 'kveld,', 'hvordan', 'går', 'det', 'i', 'dag?'],
                explanation: '"Hvordan går det?" is the natural Norwegian way to ask "How is it going? / How are you?".',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the Norwegian phrases with their English meanings:',
                pairs: [
                  { left: 'Hei', right: 'Hello' },
                  { left: 'God kveld', right: 'Good evening' },
                  { left: 'Tusen takk', right: 'Many thanks' },
                  { left: 'Vi ses', right: 'See you' },
                ],
                explanation: 'Great job matching basic Norwegian greetings!',
              },
            ],
          },
          {
            id: 'no-u1-l2',
            title: 'Introducing Yourself',
            subtitle: 'Jeg kommer fra, snakker',
            xpReward: 25,
            tip: 'Norwegian verbs do not change according to the person! "Jeg snakker", "du snakker", and "vi snakker" all use the exact same form.',
            vocabulary: [
              { target: 'Jeg kommer fra', translation: 'I come from' },
              { target: 'Jeg snakker', translation: 'I speak' },
              { target: 'litt norsk', translation: 'a little Norwegian' },
              { target: 'Hyggelig å møte deg', translation: 'Nice to meet you' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'What does "Hyggelig å møte deg" mean?',
                sourcePhrase: 'Hyggelig å møte deg',
                options: [
                  'Nice to meet you',
                  'Where do you live?',
                  'See you tomorrow',
                  'I do not understand',
                ],
                answer: 'Nice to meet you',
                explanation: '"Hyggelig" means pleasant/nice, and "å møte deg" means to meet you.',
              },
              {
                type: 'word-bank',
                prompt: 'Build the Norwegian sentence for:',
                sourcePhrase: 'I speak a little Norwegian and English.',
                tokens: ['Jeg', 'snakker', 'litt', 'norsk', 'og', 'engelsk.', 'kommer', 'fra'],
                answerTokens: ['Jeg', 'snakker', 'litt', 'norsk', 'og', 'engelsk.'],
                explanation: '"Litt" means "a little", and language names are lowercase in Norwegian ("norsk", "engelsk").',
              },
              {
                type: 'fill-blank',
                prompt: 'Complete the sentence:',
                sentenceBefore: 'Hvor',
                sentenceAfter: 'du fra?',
                translationHint: 'Where do you come from?',
                options: ['kommer', 'heter', 'spiser', 'leser'],
                answer: 'kommer',
                explanation: '"Hvor kommer du fra?" = Where do you come from?',
              },
              {
                type: 'word-bank',
                prompt: 'Translate into English:',
                sourcePhrase: 'Jeg lærer norsk hver dag fordi det er gøy.',
                tokens: ['I', 'learn', 'Norwegian', 'every', 'day', 'because', 'it', 'is', 'fun.', 'hard', 'never'],
                answerTokens: ['I', 'learn', 'Norwegian', 'every', 'day', 'because', 'it', 'is', 'fun.'],
                explanation: '"Hver dag" = every day, "fordi" = because, "gøy" = fun.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match each Norwegian word to its English counterpart:',
                pairs: [
                  { left: 'hver dag', right: 'every day' },
                  { left: 'fordi', right: 'because' },
                  { left: 'venn', right: 'friend' },
                  { left: 'student', right: 'student' },
                ],
                explanation: 'Consistent daily practice builds strong recall.',
              },
            ],
          },
          {
            id: 'no-u1-l3',
            title: 'Polite Conversations',
            subtitle: 'Unnskyld, kan du hjelpe meg',
            xpReward: 30,
            tip: 'Use "Unnskyld" to get someone’s attention ("Excuse me") or to apologize ("Sorry").',
            vocabulary: [
              { target: 'Unnskyld', translation: 'Excuse me / Sorry' },
              { target: 'Kan du hjelpe meg?', translation: 'Can you help me?' },
              { target: 'Jeg forstår ikke', translation: 'I do not understand' },
              { target: 'Vær så snill', translation: 'Please' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'Which phrase means "I do not understand"?',
                sourcePhrase: 'I do not understand',
                options: [
                  'Jeg forstår ikke',
                  'Jeg vet alt',
                  'Kan du gjenta det?',
                  'Det går bra',
                ],
                answer: 'Jeg forstår ikke',
                explanation: '"Forstår" means understand, and placing "ikke" after the verb negates it.',
              },
              {
                type: 'word-bank',
                prompt: 'Build the Norwegian question:',
                sourcePhrase: 'Excuse me, can you help me today?',
                tokens: ['Unnskyld,', 'kan', 'du', 'hjelpe', 'meg', 'i', 'dag?', 'ikke', 'oss'],
                answerTokens: ['Unnskyld,', 'kan', 'du', 'hjelpe', 'meg', 'i', 'dag?'],
                explanation: '"Kan du hjelpe meg?" is an essential phrase when travelling or practicing.',
              },
              {
                type: 'fill-blank',
                prompt: 'Choose the right word to ask someone to speak slower:',
                sentenceBefore: 'Kan du snakke litt',
                sentenceAfter: ', vær så snill?',
                translationHint: 'Can you speak a little slower, please?',
                options: ['saktere', 'fortere', 'høyere', 'mindre'],
                answer: 'saktere',
                explanation: '"Sakte" = slow, "saktere" = slower.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the polite expressions:',
                pairs: [
                  { left: 'Unnskyld', right: 'Excuse me' },
                  { left: 'Vær så snill', right: 'Please' },
                  { left: 'Ingen årsak', right: 'You are welcome' },
                  { left: 'Selvfølgelig', right: 'Of course' },
                ],
                explanation: '"Ingen årsak" or "Bare hyggelig" both mean "You’re welcome".',
              },
            ],
          },
        ],
      },
      {
        id: 'no-unit-2',
        unitNumber: 2,
        title: 'Unit 2 · Café, Food & Daily Life',
        description: 'Order food and coffee, understand definite nouns (-en / -et), and describe your daily routine.',
        lessons: [
          {
            id: 'no-u2-l1',
            title: 'At the Norwegian Café',
            subtitle: 'En kaffe, et rundstykke, regningen',
            xpReward: 30,
            tip: 'Norwegian puts "the" at the END of the noun: "en kaffe" (a coffee) becomes "kaffen" (the coffee).',
            vocabulary: [
              { target: 'en kaffe', translation: 'a coffee' },
              { target: 'vannet', translation: 'the water' },
              { target: 'Jeg vil gjerne ha', translation: 'I would like to have' },
              { target: 'regningen', translation: 'the bill' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'How do you politely order in a Norwegian café?',
                sourcePhrase: 'I would like a cup of coffee, please.',
                options: [
                  'Jeg vil gjerne ha en kopp kaffe, takk.',
                  'Gi meg kaffe nå.',
                  'Hvor er kaffen min?',
                  'Jeg liker ikke kaffe.',
                ],
                answer: 'Jeg vil gjerne ha en kopp kaffe, takk.',
                explanation: '"Jeg vil gjerne ha ..." is the polite equivalent of "I would like ...".',
              },
              {
                type: 'word-bank',
                prompt: 'Translate this café order into English:',
                sourcePhrase: 'Kan vi få regningen og to glass vann?',
                tokens: ['Can', 'we', 'get', 'the', 'bill', 'and', 'two', 'glasses', 'of', 'water?', 'coffee', 'three'],
                answerTokens: ['Can', 'we', 'get', 'the', 'bill', 'and', 'two', 'glasses', 'of', 'water?'],
                explanation: '"Regningen" = the bill, "to glass vann" = two glasses of water.',
              },
              {
                type: 'fill-blank',
                prompt: 'Pick the correct definite noun ("the bread"):',
                sentenceBefore: 'Frokosten inkluderer smør og',
                sentenceAfter: 'fra bakeriet.',
                translationHint: 'The breakfast includes butter and the bread from the bakery.',
                options: ['brødet', 'et brød', 'brøder', 'brødene'],
                answer: 'brødet',
                explanation: '"Et brød" is neuter, so "the bread" takes the "-et" suffix: "brødet".',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the food and drink words:',
                pairs: [
                  { left: 'frokost', right: 'breakfast' },
                  { left: 'middag', right: 'dinner' },
                  { left: 'brødet', right: 'the bread' },
                  { left: 'kaffen', right: 'the coffee' },
                ],
                explanation: 'Notice how "-en" and "-et" mark definite nouns in Norwegian.',
              },
            ],
          },
          {
            id: 'no-u2-l2',
            title: 'Time, Days & Routines',
            subtitle: 'Mandag, klokka, i morgen',
            xpReward: 30,
            tip: 'Norwegian uses the V2 word-order rule: the verb is always the SECOND element in a main clause ("I dag jobber jeg hjemmefra").',
            vocabulary: [
              { target: 'I dag jobber jeg', translation: 'Today I work' },
              { target: 'i morgen', translation: 'tomorrow' },
              { target: 'i går', translation: 'yesterday' },
              { target: 'Hva er klokka?', translation: 'What time is it?' },
            ],
            exercises: [
              {
                type: 'word-bank',
                prompt: 'Apply the Norwegian V2 word-order rule:',
                sourcePhrase: 'Today I am reading an interesting book.',
                tokens: ['I', 'dag', 'leser', 'jeg', 'en', 'interessant', 'bok.', 'skriver', 'morgen'],
                answerTokens: ['I', 'dag', 'leser', 'jeg', 'en', 'interessant', 'bok.'],
                explanation: 'Because the sentence starts with "I dag" (Today), the verb "leser" comes before the subject "jeg"!',
              },
              {
                type: 'multiple-choice',
                prompt: 'What does "Vi reiser til Bergen i morgen tidlig" mean?',
                sourcePhrase: 'Vi reiser til Bergen i morgen tidlig',
                options: [
                  'We travel to Bergen tomorrow morning',
                  'We travelled to Bergen yesterday evening',
                  'They live in Bergen all year',
                  'Are you going to Bergen tonight?',
                ],
                answer: 'We travel to Bergen tomorrow morning',
                explanation: '"I morgen tidlig" means tomorrow morning.',
              },
              {
                type: 'fill-blank',
                prompt: 'Complete the question about time:',
                sentenceBefore: 'Unnskyld, hva er',
                sentenceAfter: 'nå?',
                translationHint: 'Excuse me, what time is it now?',
                options: ['klokka', 'dagen', 'uken', 'året'],
                answer: 'klokka',
                explanation: '"Hva er klokka?" literally asks "What is the clock/bell?".',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the time expressions:',
                pairs: [
                  { left: 'i går', right: 'yesterday' },
                  { left: 'i dag', right: 'today' },
                  { left: 'i morgen', right: 'tomorrow' },
                  { left: 'neste uke', right: 'next week' },
                ],
                explanation: 'Mastering time markers lets you talk about past, present, and future plans.',
              },
            ],
          },
        ],
      },
      {
        id: 'no-unit-3',
        unitNumber: 3,
        title: 'Unit 3 · Travel, Weather & Fjords',
        description: 'Navigate trains and airports, talk about Norwegian weather, and express opinions fluently.',
        lessons: [
          {
            id: 'no-u3-l1',
            title: 'Directions & Public Transit',
            subtitle: 'Toget, billett, til venstre',
            xpReward: 35,
            tip: '"Rett frem" means straight ahead, "til venstre" is to the left, and "til høyre" is to the right.',
            vocabulary: [
              { target: 'togstasjonen', translation: 'the train station' },
              { target: 'en billett', translation: 'a ticket' },
              { target: 'til venstre', translation: 'to the left' },
              { target: 'rett frem', translation: 'straight ahead' },
            ],
            exercises: [
              {
                type: 'word-bank',
                prompt: 'Build the Norwegian sentence for:',
                sourcePhrase: 'Go straight ahead and turn to the left.',
                tokens: ['Gå', 'rett', 'frem', 'og', 'sving', 'til', 'venstre.', 'høyre', 'bak'],
                answerTokens: ['Gå', 'rett', 'frem', 'og', 'sving', 'til', 'venstre.'],
                explanation: '"Gå rett frem" = Go straight ahead, "sving til venstre" = turn to the left.',
              },
              {
                type: 'fill-blank',
                prompt: 'Complete the travel question:',
                sentenceBefore: 'Når går neste',
                sentenceAfter: 'til Trondheim?',
                translationHint: 'When does the next train to Trondheim leave?',
                options: ['tog', 'hus', 'bord', 'brev'],
                answer: 'tog',
                explanation: '"Tog" = train; "Når går neste tog?" = When does the next train depart?',
              },
              {
                type: 'multiple-choice',
                prompt: 'Translate: "Jeg har kjøpt to billetter på nettet."',
                sourcePhrase: 'Jeg har kjøpt to billetter på nettet.',
                options: [
                  'I have bought two tickets online.',
                  'I lost my ticket on the bus.',
                  'Can I buy a ticket on the train?',
                  'The tickets are too expensive today.',
                ],
                answer: 'I have bought two tickets online.',
                explanation: '"Har kjøpt" is the present perfect ("have bought"), and "på nettet" means online.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the travel vocabulary:',
                pairs: [
                  { left: 'flyplassen', right: 'the airport' },
                  { left: 'billetten', right: 'the ticket' },
                  { left: 'til høyre', right: 'to the right' },
                  { left: 'avgang', right: 'departure' },
                ],
                explanation: 'You will see "Avgang" (Departure) and "Ankomst" (Arrival) at every Norwegian airport and station.',
              },
            ],
          },
          {
            id: 'no-u3-l2',
            title: 'Weather & Nature',
            subtitle: 'Det regner, solen skinner, fjelltur',
            xpReward: 35,
            tip: 'A famous Norwegian saying is: "Det finnes ikke dårlig vær, bare dårlige klær!" (There is no bad weather, only bad clothing!).',
            vocabulary: [
              { target: 'Det regner', translation: 'It is raining' },
              { target: 'Solen skinner', translation: 'The sun is shining' },
              { target: 'fjelltur', translation: 'mountain hike' },
              { target: 'varm jakke', translation: 'warm jacket' },
            ],
            exercises: [
              {
                type: 'word-bank',
                prompt: 'Translate the famous Norwegian saying:',
                sourcePhrase: 'Det finnes ikke dårlig vær, bare dårlige klær.',
                tokens: ['There', 'is', 'no', 'bad', 'weather,', 'only', 'bad', 'clothes.', 'good', 'winter'],
                answerTokens: ['There', 'is', 'no', 'bad', 'weather,', 'only', 'bad', 'clothes.'],
                explanation: 'Notice how "vær" (weather) and "klær" (clothes) rhyme in Norwegian too!',
              },
              {
                type: 'fill-blank',
                prompt: 'Complete the weekend plan:',
                sentenceBefore: 'Vi skal gå på',
                sentenceAfter: 'hvis solen skinner i helgen.',
                translationHint: 'We will go on a mountain hike if the sun shines this weekend.',
                options: ['fjelltur', 'flyplass', 'regning', 'stasjon'],
                answer: 'fjelltur',
                explanation: '"Å gå på fjelltur" means to go hiking in the mountains.',
              },
              {
                type: 'multiple-choice',
                prompt: 'What does "Det snør mye i nord om vinteren" mean?',
                sourcePhrase: 'Det snør mye i nord om vinteren',
                options: [
                  'It snows a lot in the north during winter',
                  'It rains every day in the autumn',
                  'The summer nights are bright in the north',
                  'The wind is very cold on the coast',
                ],
                answer: 'It snows a lot in the north during winter',
                explanation: '"Det snør" = it snows, "i nord" = in the north, "om vinteren" = in the winter.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the Norwegian nature & weather words:',
                pairs: [
                  { left: 'snø', right: 'snow' },
                  { left: 'vind', right: 'wind' },
                  { left: 'fjellet', right: 'the mountain' },
                  { left: 'kysten', right: 'the coast' },
                ],
                explanation: 'Fantastic! You have completed all units in the starter Norwegian path.',
              },
            ],
          },
        ],
      },
    ],
  },

  en: {
    id: 'en',
    name: 'English (Fluency & Idioms)',
    nativeName: 'English',
    flag: '🇬🇧',
    badgeCode: 'EN',
    tagline: 'Sharpen your English vocabulary, academic & workplace idioms, and nuanced grammar.',
    referenceLanguageLabel: 'Norwegian',
    targetLanguageLabel: 'English',
    units: [
      {
        id: 'en-unit-1',
        unitNumber: 1,
        title: 'Unit 1 · Everyday Fluency & Polite Nuance',
        description: 'Master natural English phrasing, polite requests, and common conversational idioms.',
        lessons: [
          {
            id: 'en-u1-l1',
            title: 'Polite Requests & Small Talk',
            subtitle: 'Would you mind, appreciate, catch up',
            xpReward: 25,
            tip: 'After "Would you mind...", English always uses the -ing form (gerund): "Would you mind opening the window?".',
            vocabulary: [
              { target: 'Would you mind ...?', translation: 'Har du noe imot å ...?' },
              { target: 'I really appreciate it', translation: 'Jeg setter stor pris på det' },
              { target: 'Let us catch up soon', translation: 'La oss ta en prat snart' },
              { target: 'As far as I know', translation: 'Så vidt jeg vet' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'Which sentence is grammatically natural in polite English?',
                sourcePhrase: 'Har du noe imot å sende meg rapporten?',
                options: [
                  'Would you mind sending me the report?',
                  'Would you mind to send me the report?',
                  'Do you mind send me the report?',
                  'Would you mind sent me the report?',
                ],
                answer: 'Would you mind sending me the report?',
                explanation: '"Would you mind" is always followed by a verb ending in "-ing".',
              },
              {
                type: 'word-bank',
                prompt: 'Build the English translation for:',
                sourcePhrase: 'Jeg setter stor pris på at du tok deg tid til å hjelpe.',
                tokens: ['I', 'really', 'appreciate', 'you', 'taking', 'the', 'time', 'to', 'help.', 'make', 'clock'],
                answerTokens: ['I', 'really', 'appreciate', 'you', 'taking', 'the', 'time', 'to', 'help.'],
                explanation: '"Take the time to..." corresponds to the Norwegian reflexive "ta seg tid til å...".',
              },
              {
                type: 'fill-blank',
                prompt: 'Choose the phrasal verb that means "oppdateres / prate sammen etter lang tid":',
                sentenceBefore: 'It has been months! Let us',
                sentenceAfter: 'over coffee this Friday.',
                translationHint: 'Det har gått måneder! La oss ta en prat over en kaffe på fredag.',
                options: ['catch up', 'look out', 'give in', 'turn down'],
                answer: 'catch up',
                explanation: '"To catch up" means to talk to someone you have not seen in a while and share news.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the English expressions with their Norwegian meanings:',
                pairs: [
                  { left: 'As far as I know', right: 'Så vidt jeg vet' },
                  { left: 'By the way', right: 'Forresten' },
                  { left: 'Take for granted', right: 'Ta for gitt' },
                  { left: 'Keep in mind', right: 'Husk på / ha i bakhodet' },
                ],
                explanation: 'Idiomatic connectors make spoken and written English sound much more natural.',
              },
            ],
          },
          {
            id: 'en-u1-l2',
            title: 'Tricky Prepositions & Collocations',
            subtitle: 'Depend on, interested in, responsible for',
            xpReward: 25,
            tip: 'Where Norwegian often uses "på" ("avhengig av", "spent på", "flink i"), English pairs specific verbs and adjectives with fixed prepositions.',
            vocabulary: [
              { target: 'depend on', translation: 'være avhengig av / komme an på' },
              { target: 'interested in', translation: 'interessert i' },
              { target: 'responsible for', translation: 'ansvarlig for' },
              { target: 'succeed in', translation: 'lykkes med' },
            ],
            exercises: [
              {
                type: 'fill-blank',
                prompt: 'Select the correct English preposition:',
                sentenceBefore: 'Our outdoor concert completely depends',
                sentenceAfter: 'the weather forecast.',
                translationHint: 'Utendørskonserten vår avhenger helt av værmeldingen.',
                options: ['on', 'of', 'from', 'at'],
                answer: 'on',
                explanation: 'In English you always "depend ON" something (never "depend of").',
              },
              {
                type: 'word-bank',
                prompt: 'Translate into English:',
                sourcePhrase: 'Hun har ansvaret for å lede hele forskningsprosjektet.',
                tokens: ['She', 'is', 'responsible', 'for', 'leading', 'the', 'entire', 'research', 'project.', 'to', 'lead'],
                answerTokens: ['She', 'is', 'responsible', 'for', 'leading', 'the', 'entire', 'research', 'project.'],
                explanation: 'Prepositions like "for" are followed by "-ing" ("responsible for leading").',
              },
              {
                type: 'multiple-choice',
                prompt: 'How do you translate "Jeg ser frem til å høre fra deg"?',
                sourcePhrase: 'Jeg ser frem til å høre fra deg',
                options: [
                  'I look forward to hearing from you',
                  'I look forward to hear from you',
                  'I see forward to hearing from you',
                  'I am looking after hearing from you',
                ],
                answer: 'I look forward to hearing from you',
                explanation: 'In "look forward to", the word "to" is a preposition, so the verb after it takes "-ing" ("hearing")!',
              },
              {
                type: 'match-pairs',
                prompt: 'Match each English collocation with its Norwegian translation:',
                pairs: [
                  { left: 'accustomed to', right: 'vant til' },
                  { left: 'capable of', right: 'i stand til' },
                  { left: 'aware of', right: 'klar over' },
                  { left: 'satisfied with', right: 'fornøyd med' },
                ],
                explanation: 'Pairing adjectives with their exact preposition is one of the fastest ways to level up your English.',
              },
            ],
          },
          {
            id: 'en-u1-l3',
            title: 'False Friends (Norwegian ↔ English)',
            subtitle: 'Eventually, actually, sympathetic, chef',
            xpReward: 30,
            tip: '"Eventually" means "til slutt / omsider" — NOT "eventuelt" (which is "possibly / if applicable" in English)!',
            vocabulary: [
              { target: 'eventually', translation: 'til slutt / omsider' },
              { target: 'possibly / if needed', translation: 'eventuelt' },
              { target: 'actually', translation: 'faktisk / egentlig' },
              { target: 'boss / manager', translation: 'sjef (chef = kokk!)' },
            ],
            exercises: [
              {
                type: 'multiple-choice',
                prompt: 'What is the correct English translation of: "Etter tre timer fant vi omsider nøklene"?',
                sourcePhrase: 'Etter tre timer fant vi omsider nøklene',
                options: [
                  'After three hours, we eventually found the keys',
                  'After three hours, we possibly found the keys',
                  'After three hours, we currently found the keys',
                  'After three hours, we actuaries found the keys',
                ],
                answer: 'After three hours, we eventually found the keys',
                explanation: '"Eventually" means "in the end / omsider", whereas Norwegian "eventuelt" means "possibly / optionally".',
              },
              {
                type: 'fill-blank',
                prompt: 'Avoid the false friend! Choose the word that means "sjef / leder" at an office:',
                sentenceBefore: 'I need to ask my',
                sentenceAfter: 'before approving the budget.',
                translationHint: 'Jeg må spørre sjefen min før jeg godkjenner budsjettet.',
                options: ['manager', 'chef', 'fabric', 'chin'],
                answer: 'manager',
                explanation: 'In English, a "chef" is a professional kitchen cook! Use "manager" or "boss" for an office "sjef".',
              },
              {
                type: 'word-bank',
                prompt: 'Build the English sentence for:',
                sourcePhrase: 'Vi kan eventuelt møtes på torsdag hvis det passer bedre.',
                tokens: ['We', 'could', 'possibly', 'meet', 'on', 'Thursday', 'if', 'that', 'suits', 'better.', 'eventually', 'fabric'],
                answerTokens: ['We', 'could', 'possibly', 'meet', 'on', 'Thursday', 'if', 'that', 'suits', 'better.'],
                explanation: 'Norwegian "eventuelt" translates to "possibly", "potentially", or "if needed".',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the tricky "false friends" accurately:',
                pairs: [
                  { left: 'eventually', right: 'omsider / til slutt' },
                  { left: 'factory', right: 'fabrikk (fabric = tekstil)' },
                  { left: 'current', right: 'nåværende / aktuell' },
                  { left: 'cheek', right: 'kinn (chin = hake)' },
                ],
                explanation: 'Spotting Norwegian–English false friends prevents classic misunderstandings!',
              },
            ],
          },
        ],
      },
      {
        id: 'en-unit-2',
        unitNumber: 2,
        title: 'Unit 2 · Academic & Professional English',
        description: 'Express arguments clearly, link cause and effect, and use precise vocabulary in reports and discussions.',
        lessons: [
          {
            id: 'en-u2-l1',
            title: 'Structuring Arguments',
            subtitle: 'Furthermore, nevertheless, whereas',
            xpReward: 30,
            tip: 'Use "nevertheless" or "nonetheless" ("likevel / til tross for dette") to contrast a point formally, and "whereas" ("mens derimot") to compare two facts.',
            vocabulary: [
              { target: 'nevertheless', translation: 'likevel / ikke desto mindre' },
              { target: 'whereas', translation: 'mens derimot' },
              { target: 'consequently', translation: 'følgelig / som en konsekvens' },
              { target: 'take into account', translation: 'ta hensyn til / ta i betraktning' },
            ],
            exercises: [
              {
                type: 'fill-blank',
                prompt: 'Choose the best academic connector to show contrast:',
                sentenceBefore: 'The prototype had limited battery life;',
                sentenceAfter: ', the test users praised its speed.',
                translationHint: 'Prototypen hadde begrenset batteritid; likevel roste testbrukerne hastigheten.',
                options: ['nevertheless', 'therefore', 'furthermore', 'because'],
                answer: 'nevertheless',
                explanation: '"Nevertheless" introduces a contrasting result despite the previous limitation.',
              },
              {
                type: 'word-bank',
                prompt: 'Build the English sentence for:',
                sourcePhrase: 'Analysen må ta hensyn til både personvern og brukervennlighet.',
                tokens: ['The', 'analysis', 'must', 'take', 'both', 'privacy', 'and', 'usability', 'into', 'account.', 'count', 'over'],
                answerTokens: ['The', 'analysis', 'must', 'take', 'both', 'privacy', 'and', 'usability', 'into', 'account.'],
                explanation: '"Take [something] into account" = ta hensyn til / ta i betraktning.',
              },
              {
                type: 'multiple-choice',
                prompt: 'Which word best replaces the blank: "Server A processes requests synchronously, ___ Server B uses an event queue"?',
                sourcePhrase: 'Sammenligning av to ulike løsninger',
                options: ['whereas', 'despite', 'moreover', 'unless'],
                answer: 'whereas',
                explanation: '"Whereas" contrasts two parallel clauses cleanly.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the academic connectors to their Norwegian meanings:',
                pairs: [
                  { left: 'furthermore', right: 'dessuten / videre' },
                  { left: 'consequently', right: 'følgelig' },
                  { left: 'nevertheless', right: 'likevel' },
                  { left: 'provided that', right: 'forutsatt at' },
                ],
                explanation: 'Great work! These transitions elevate both essays and technical documentation.',
              },
            ],
          },
          {
            id: 'en-u2-l2',
            title: 'Conditionals & Hypotheticals',
            subtitle: 'Had we known, were it not for',
            xpReward: 35,
            tip: 'In formal English, you can invert the third conditional: "Had we tested earlier, we would have caught the bug" (= If we had tested earlier...).',
            vocabulary: [
              { target: 'Had we known', translation: 'Hadde vi visst / Hvis vi hadde visst' },
              { target: 'Otherwise', translation: 'Ellers' },
              { target: 'In retrospect', translation: 'I etterpåklokskapens lys / i ettertid' },
              { target: 'mitigate', translation: 'redusere / begrense (risiko)' },
            ],
            exercises: [
              {
                type: 'word-bank',
                prompt: 'Construct the third-conditional English sentence:',
                sourcePhrase: 'Hvis vi hadde testet på mobil tidligere, ville vi ha oppdaget feilen.',
                tokens: ['Had', 'we', 'tested', 'on', 'mobile', 'earlier,', 'we', 'would', 'have', 'spotted', 'the', 'bug.'],
                answerTokens: ['Had', 'we', 'tested', 'on', 'mobile', 'earlier,', 'we', 'would', 'have', 'spotted', 'the', 'bug.'],
                explanation: '"Had we tested ... we would have spotted" is a concise conditional structure.',
              },
              {
                type: 'fill-blank',
                prompt: 'Choose the precise verb meaning "å begrense / dempe negativ effekt":',
                sentenceBefore: 'Automated tests help',
                sentenceAfter: 'the risk of regressions in production.',
                translationHint: 'Automatiserte tester bidrar til å redusere risikoen for regresjoner i produksjon.',
                options: ['mitigate', 'exaggerate', 'hesitate', 'allocate'],
                answer: 'mitigate',
                explanation: '"To mitigate risk" is the standard technical and academic collocation.',
              },
              {
                type: 'match-pairs',
                prompt: 'Match the advanced English terms with their Norwegian equivalents:',
                pairs: [
                  { left: 'in retrospect', right: 'i ettertid' },
                  { left: 'mitigate', right: 'begrense skade/risiko' },
                  { left: 'unanimous', right: 'enstemmig' },
                  { left: 'ubiquitous', right: 'allestedsnærværende' },
                ],
                explanation: 'Impressive vocabulary mastery!',
              },
            ],
          },
        ],
      },
    ],
  },
});

function defaultLanguageState() {
  return {
    xp: 0,
    crowns: 0,
    streak: 0,
    lastCompletedDate: null,
    completedLessons: {}, // { [lessonId]: { completedAt, bestAccuracy, crowns } }
    masteredWords: [],
  };
}

function defaultRootState() {
  return {
    activeLanguage: 'no',
    languages: {
      no: defaultLanguageState(),
      en: defaultLanguageState(),
    },
  };
}

/**
 * Creates the persistent Learning Path store.
 * Accepts either `createLearningPathStore(storage)` or `createLearningPathStore({ storage })`.
 * @param {ReturnType<import('./storage.js').createStorage> | { storage: ReturnType<import('./storage.js').createStorage> }} storageOrOpts
 */
export function createLearningPathStore(storageOrOpts) {
  const storage = storageOrOpts?.read ? storageOrOpts : storageOrOpts?.storage;
  const loaded = storage.read(STORAGE_KEYS.learningPath, defaultRootState());
  const state = {
    activeLanguage: LANGUAGE_COURSES[loaded?.activeLanguage] ? loaded.activeLanguage : 'no',
    languages: {
      no: { ...defaultLanguageState(), ...(loaded?.languages?.no ?? {}) },
      en: { ...defaultLanguageState(), ...(loaded?.languages?.en ?? {}) },
    },
  };

  function save() {
    storage.write(STORAGE_KEYS.learningPath, state);
  }

  function getActiveLanguageId() {
    return state.activeLanguage;
  }

  function setActiveLanguage(langId) {
    if (!LANGUAGE_COURSES[langId]) return false;
    state.activeLanguage = langId;
    save();
    return true;
  }

  function getCourse(langId = state.activeLanguage) {
    return LANGUAGE_COURSES[langId] ?? LANGUAGE_COURSES.no;
  }

  function getAllCourses() {
    return Object.values(LANGUAGE_COURSES);
  }

  function getLanguageProgress(langId = state.activeLanguage) {
    if (!state.languages[langId]) {
      state.languages[langId] = defaultLanguageState();
    }
    return state.languages[langId];
  }

  function getAllLessonsFlat(langId = state.activeLanguage) {
    const course = getCourse(langId);
    const list = [];
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        list.push({ ...lesson, unitId: unit.id, unitNumber: unit.unitNumber, unitTitle: unit.title });
      }
    }
    return list;
  }

  function canPlayToday(langId, todayIso, adminUnlocked = false) {
    if (adminUnlocked) return true;
    const prog = getLanguageProgress(langId);
    return prog.lastCompletedDate !== todayIso;
  }

  /**
   * Determines the status of each lesson node in the path:
   * - 'completed': already finished at least once
   * - 'current': the next unlocked lesson in sequence
   * - 'locked': future lesson not yet unlocked (unless adminUnlocked is true)
   */
  function getLessonStatuses(langId = state.activeLanguage, adminUnlocked = false) {
    const prog = getLanguageProgress(langId);
    const flat = getAllLessonsFlat(langId);
    const map = {};
    let foundCurrent = false;

    for (const lesson of flat) {
      const done = Boolean(prog.completedLessons?.[lesson.id]);
      if (done) {
        map[lesson.id] = 'completed';
      } else if (!foundCurrent) {
        map[lesson.id] = 'current';
        foundCurrent = true;
      } else {
        map[lesson.id] = adminUnlocked ? 'current' : 'locked';
      }
    }
    return map;
  }

  function getNextLesson(langId = state.activeLanguage) {
    const flat = getAllLessonsFlat(langId);
    const prog = getLanguageProgress(langId);
    for (const lesson of flat) {
      if (!prog.completedLessons?.[lesson.id]) {
        return lesson;
      }
    }
    return flat[0] ?? null;
  }

  function getLessonById(langId, lessonId) {
    const flat = getAllLessonsFlat(langId);
    return flat.find((l) => l.id === lessonId) ?? null;
  }

  /**
   * Records a completed daily language lesson.
   */
  function recordLessonCompletion({
    langId = state.activeLanguage,
    lessonId,
    todayIso,
    correctCount,
    totalCount,
    heartsLeft,
  }) {
    const prog = getLanguageProgress(langId);
    const lesson = getLessonById(langId, lessonId);
    if (!lesson) return null;

    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
    const baseXp = lesson.xpReward ?? 25;
    const heartBonus = Math.max(0, heartsLeft) * 2;
    const earnedXp = baseXp + heartBonus;

    // Update daily streak for this language path
    if (prog.lastCompletedDate !== todayIso) {
      if (prog.lastCompletedDate) {
        const prev = new Date(`${prog.lastCompletedDate}T00:00:00Z`);
        const curr = new Date(`${todayIso}T00:00:00Z`);
        const diffDays = Math.round((curr - prev) / 86400000);
        prog.streak = diffDays === 1 ? (prog.streak || 0) + 1 : 1;
      } else {
        prog.streak = 1;
      }
      prog.lastCompletedDate = todayIso;
    }

    const prevLessonRecord = prog.completedLessons[lessonId];
    const isFirstCompletion = !prevLessonRecord;
    const newCrowns = isFirstCompletion ? 1 : 0;

    prog.xp = (prog.xp || 0) + earnedXp;
    prog.crowns = (prog.crowns || 0) + newCrowns;
    prog.completedLessons[lessonId] = {
      completedAt: todayIso,
      bestAccuracy: Math.max(accuracy, prevLessonRecord?.bestAccuracy ?? 0),
      crowns: Math.min(3, (prevLessonRecord?.crowns ?? 0) + 1),
    };

    // Save vocabulary words to the user's mastered list for this language
    const existingSet = new Set((prog.masteredWords ?? []).map((w) => w.target));
    for (const vocab of lesson.vocabulary ?? []) {
      if (!existingSet.has(vocab.target)) {
        prog.masteredWords.push({
          target: vocab.target,
          translation: vocab.translation,
          lessonId,
        });
        existingSet.add(vocab.target);
      }
    }

    save();
    return {
      earnedXp,
      accuracy,
      streak: prog.streak,
      totalXp: prog.xp,
      totalCrowns: prog.crowns,
      isFirstCompletion,
    };
  }

  function resetAll() {
    state.activeLanguage = 'no';
    state.languages = {
      no: defaultLanguageState(),
      en: defaultLanguageState(),
    };
    save();
  }

  return {
    getActiveLanguageId,
    setActiveLanguage,
    getCourse,
    getAllCourses,
    getLanguageProgress,
    getAllLessonsFlat,
    getLessonStatuses,
    getNextLesson,
    getLessonById,
    canPlayToday,
    recordLessonCompletion,
    resetAll,
  };
}
