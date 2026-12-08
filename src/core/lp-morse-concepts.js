/**
 * Hand-written Morse Code levels (orientation, speed, radio practice, real world, capstone).
 * The generated levels (letters, digits, punctuation, words) live in `lp-morse-data.js`.
 *
 * A concept level is `{ title, subtitle, tip, xpReward, teach, quiz, match, vocabulary }`:
 * teach cards first, then scored quiz steps, then a closing match-pairs step.
 * Nothing here may mention a level number — the composed course numbers levels itself.
 */

import { encodeMorse, MORSE_PROSIGNS } from './morse.js';
import { choice, tapPattern, wordChoice } from './lp-morse-helpers.js';

const numberChoice = (value, pool, seed, mode = 'listen') => wordChoice(value, pool, seed, mode, 'number');

export const CONCEPT_LEVELS = Object.freeze({
  intro: {
    title: 'What is Morse code?',
    subtitle: 'Short and long signals that spell out messages',
    xpReward: 20,
    tip: 'You do not need any experience. Every sound in this path has a visual version, so you can switch sound off whenever you like.',
    teach: [
      {
        icon: '📡',
        title: 'A code made of short and long signals',
        body: 'Morse code turns letters and numbers into patterns of short and long signals. You can send the signals as beeps, as flashes of light, or by tapping a button. You do not need to know anything yet — we start from zero.',
        terms: [
          { term: 'dit', meaning: 'the short signal, written •' },
          { term: 'dah', meaning: 'the long signal, written ▬' },
        ],
      },
      {
        icon: '📜',
        title: 'Where it comes from',
        body: 'In the 1830s and 1840s Samuel Morse and Alfred Vail built an electric telegraph and a code to send messages along its wires. In 1844 the first long-distance message, “What hath God wrought”, travelled from Washington to Baltimore. The version you will learn here is International Morse code, which was agreed in the 1860s.',
      },
      {
        icon: '🌍',
        title: 'Who still uses it today',
        bullets: [
          'Amateur (ham) radio operators talk across the world with Morse — they call it CW.',
          'Aircraft navigation beacons broadcast their name in Morse so pilots can check they tuned the right one.',
          'Sailors and signallers can flash it with a lamp.',
          'It needs only one or two switches, so it can help people who cannot use a normal keyboard.',
        ],
      },
      {
        icon: '🎯',
        title: 'Your goal',
        body: 'By the end of this path you will be able to read and send letters, numbers, punctuation and whole messages. You will learn by listening to whole characters, not by counting dots.',
      },
    ],
    quiz: [
      choice({
        prompt: 'What are the two signals in Morse code?',
        options: ['A short dit and a long dah', 'A loud beep and a quiet beep', 'A letter and a number', 'A high note and a low note'],
        answer: 'A short dit and a long dah',
        explanation: 'Every Morse character is built from dits (short) and dahs (long).',
      }),
      choice({
        prompt: 'Which of these can carry Morse code?',
        options: ['Sound, light, or tapping', 'Only paper and ink', 'Only a telephone line', 'Only a computer'],
        answer: 'Sound, light, or tapping',
        explanation: 'Any signal you can switch on and off can carry Morse: beeps, flashes of light or taps.',
      }),
      choice({
        prompt: 'Who built the first widely used telegraph code in the 1830s and 1840s?',
        options: ['Samuel Morse', 'Alexander Graham Bell', 'Thomas Edison', 'Nikola Tesla'],
        answer: 'Samuel Morse',
        explanation: 'Samuel Morse and his partner Alfred Vail built the telegraph code that grew into the Morse code used today.',
      }),
      choice({
        prompt: 'In which year was “What hath God wrought” sent from Washington to Baltimore?',
        options: ['1844', '1744', '1904', '1944'],
        answer: '1844',
        explanation: 'The first long-distance telegraph message travelled along the wire in 1844.',
      }),
    ],
    match: [
      ['dit', 'the short signal •'],
      ['dah', 'the long signal ▬'],
      ['telegraph', 'sends messages along wires'],
      ['operator', 'a person who sends and receives Morse'],
      ['CW', 'Morse sent by radio'],
    ],
    vocabulary: [
      { target: 'dit', translation: 'the short signal •' },
      { target: 'dah', translation: 'the long signal ▬' },
      { target: 'telegraph', translation: 'a machine that sends messages along wires' },
      { target: 'operator', translation: 'a person who sends and receives Morse' },
      { target: 'CW', translation: 'Morse sent by radio' },
    ],
  },

  signals: {
    title: 'Two sounds: dit and dah',
    subtitle: 'The short and the long signal',
    xpReward: 20,
    tip: 'Say the sounds out loud while you listen. Your voice remembers rhythm better than your eyes remember dots.',
    teach: [
      {
        icon: '•',
        title: 'The dit',
        body: 'A dit is the short signal. Say it as “dit”. We draw it as a dot: •',
        morse: [{ symbol: 'dit', pattern: '.', say: 'dit', hint: 'The short signal' }],
      },
      {
        icon: '▬',
        title: 'The dah',
        body: 'A dah is the long signal — about three times as long as a dit. Say it as “dah”. We draw it as a dash: ▬',
        morse: [{ symbol: 'dah', pattern: '-', say: 'dah', hint: 'The long signal' }],
      },
      {
        icon: '🔤',
        title: 'Signals build characters',
        body: 'Every letter and number is a short chain of dits and dahs. When you say a character out loud, every dit except the last one is said “di”, and the last dit is said “dit”. So A, a dit followed by a dah, sounds like “di-dah”.',
        morse: [
          { symbol: 'E', pattern: '.', say: 'dit', hint: 'One dit' },
          { symbol: 'T', pattern: '-', say: 'dah', hint: 'One dah' },
          { symbol: 'A', pattern: '.-', say: 'di-dah', hint: 'A dit, then a dah' },
        ],
      },
    ],
    quiz: [
      choice({
        prompt: 'What kind of signal is this?',
        morse: '.',
        mode: 'listen',
        options: ['A dit (short)', 'A dah (long)', 'A pause'],
        answer: 'A dit (short)',
        explanation: 'A dit is the short signal.',
      }),
      choice({
        prompt: 'What kind of signal is this?',
        morse: '-',
        mode: 'listen',
        options: ['A dit (short)', 'A dah (long)', 'A pause'],
        answer: 'A dah (long)',
        explanation: 'A dah is the long signal, about three times as long as a dit.',
      }),
      choice({
        prompt: 'Which tune is this?',
        morse: '.-',
        mode: 'listen',
        options: ['di-dah', 'dah-dit', 'di-dit', 'dah-dah'],
        answer: 'di-dah',
        explanation: 'A dit followed by a dah is said “di-dah”.',
      }),
      choice({
        prompt: 'Which tune is this?',
        morse: '-.',
        mode: 'listen',
        options: ['di-dah', 'dah-dit', 'di-dit', 'dah-dah'],
        answer: 'dah-dit',
        explanation: 'A dah followed by a dit is said “dah-dit”.',
      }),
      choice({
        prompt: 'How do you say this pattern out loud?',
        morse: '..-',
        mode: 'read',
        options: ['di-di-dah', 'dah-di-dit', 'di-dah-dit', 'dah-dah-dit'],
        answer: 'di-di-dah',
        explanation: 'Two dits and a dah: “di-di-dah”. Only the last dit of a character is said “dit”.',
      }),
      tapPattern('one dit', '.', 'A dit is a single short signal: •'),
      tapPattern('one dah', '-', 'A dah is a single long signal: ▬'),
      tapPattern('dit-dah', '.-', 'First the short signal, then the long one: •▬'),
    ],
    match: [
      ['dit', '•'],
      ['dah', '▬'],
      ['di-dah', '•▬'],
      ['dah-dit', '▬•'],
    ],
    vocabulary: [
      { target: 'dit', translation: 'the short signal •' },
      { target: 'dah', translation: 'the long signal ▬' },
      { target: 'di-dah', translation: 'the tune of •▬' },
    ],
  },

  rhythm: {
    title: 'Rhythm: signals and silence',
    subtitle: 'One unit of time and the gaps between',
    xpReward: 20,
    tip: 'If you ever cannot tell where a letter ends, listen for the longer silence — the gaps carry as much meaning as the signals.',
    teach: [
      {
        icon: '⏱️',
        title: 'One unit of time',
        body: 'Morse code is built on one tiny unit of time. A dit lasts 1 unit. A dah lasts 3 units. The faster the sender, the shorter the unit — but the proportions never change.',
      },
      {
        icon: '🤫',
        title: 'Silence matters too',
        bullets: [
          'Between the signals inside one character: 1 unit of silence.',
          'Between two characters: 3 units of silence.',
          'Between two words: 7 units of silence.',
        ],
        note: 'Without the longer gaps you could not tell where one letter ends and the next begins.',
      },
      {
        icon: '🎼',
        title: 'Hear the difference',
        body: 'Press play. First you hear two separate characters (a dit, a pause, a dit). Then you hear one character made of two dits.',
        morse: [
          { symbol: 'E E', pattern: '. .', say: 'dit … dit', hint: 'Two characters with a 3-unit gap' },
          { symbol: 'I', pattern: '..', say: 'di-dit', hint: 'One character with a 1-unit gap' },
        ],
      },
    ],
    quiz: [
      choice({
        prompt: 'How long is a dah compared with a dit?',
        options: ['3 times as long', '2 times as long', 'The same length', '10 times as long'],
        answer: '3 times as long',
        explanation: 'A dit is 1 unit and a dah is 3 units.',
      }),
      choice({
        prompt: 'How much silence is there between two characters?',
        options: ['3 units', '1 unit', '7 units', 'No silence'],
        answer: '3 units',
        explanation: 'The gap between characters is 3 units.',
      }),
      choice({
        prompt: 'How much silence is there between two words?',
        options: ['7 units', '3 units', '1 unit', '5 units'],
        answer: '7 units',
        explanation: 'The gap between words is the longest one: 7 units.',
      }),
      choice({
        prompt: 'What did you hear?',
        morse: '. .',
        mode: 'listen',
        options: ['Two characters, dit … dit', 'One character, di-dit', 'One dah', 'Three dits'],
        answer: 'Two characters, dit … dit',
        explanation: 'The longer 3-unit silence in the middle splits it into two separate characters.',
      }),
      choice({
        prompt: 'What did you hear?',
        morse: '..',
        mode: 'listen',
        options: ['Two characters, dit … dit', 'One character, di-dit', 'One dah', 'Three dits'],
        answer: 'One character, di-dit',
        explanation: 'Only a 1-unit gap between the dits, so they belong to the same character.',
      }),
    ],
    match: [
      ['A dit', '1 unit of tone'],
      ['A dah', '3 units of tone'],
      ['Gap inside a character', '1 unit of silence'],
      ['Gap between characters', '3 units of silence'],
      ['Gap between words', '7 units of silence'],
    ],
    vocabulary: [
      { target: 'unit', translation: 'the basic length of time in Morse; a dit is 1 unit' },
      { target: 'character gap', translation: '3 units of silence between characters' },
      { target: 'word gap', translation: '7 units of silence between words' },
    ],
  },

  byEar: {
    title: 'Learn by ear, not by counting dots',
    subtitle: 'Hear whole characters as little tunes',
    xpReward: 20,
    tip: 'Short daily sessions beat one long session. Ten calm minutes a day will take you further than an hour once a week.',
    teach: [
      {
        icon: '👂',
        title: 'Hear the tune',
        body: 'Experienced operators never count dots and dashes. They hear each character as one small tune: “di-dah”, “dah-di-di-dit”. Say the tune out loud as you listen, and your brain will remember the whole shape.',
      },
      {
        icon: '🐢',
        title: 'Fast characters, slow gaps',
        body: 'When the speed is low this app plays each character at a comfortable fast speed and stretches the silence between characters instead (the Farnsworth method). That gives you time to recognise each tune without turning it into counting.',
      },
      {
        icon: '🌳',
        title: 'The Morse tree',
        body: 'Every letter is another letter plus one more signal. Start with E (•) and add a dit to get I (••), then another to get S (•••) and H (••••). Add a dah instead and you get a different branch. Learning in this order means each new character is something you almost know already.',
        bullets: [
          'One signal: E T',
          'Two signals: I A N M',
          'Three signals: S U R W D K G O',
          'Four signals: H V F L P J B X C Y Z Q',
        ],
      },
    ],
    quiz: [
      choice({
        prompt: 'What is the best way to learn Morse code?',
        options: [
          'Listen to whole characters as little tunes',
          'Count the dots and dashes one by one',
          'Only read a printed chart',
          'Wait until you can go fast',
        ],
        answer: 'Listen to whole characters as little tunes',
        explanation: 'Hearing characters as tunes is what makes reading Morse fast and relaxed.',
      }),
      choice({
        prompt: 'Which tune is this?',
        morse: '..',
        mode: 'listen',
        options: ['di-dit', 'dah-dit', 'di-dah', 'dah-dah'],
        answer: 'di-dit',
        explanation: 'Two dits: “di-dit”.',
      }),
      choice({
        prompt: 'Which tune is this?',
        morse: '-..',
        mode: 'listen',
        options: ['dah-di-dit', 'di-di-dah', 'dah-dah-dit', 'di-dah-dit'],
        answer: 'dah-di-dit',
        explanation: 'A dah followed by two dits: “dah-di-dit”.',
      }),
      choice({
        prompt: 'Add one dit to the end of this pattern. What do you get?',
        morse: '..',
        mode: 'read',
        options: ['•••', '••▬', '▬▬', '•'],
        answer: '•••',
        explanation: 'Two dits plus one more dit makes three dits (•••) — the letter S.',
      }),
      choice({
        prompt: 'Why does the app stretch the silence between characters at slow speeds?',
        options: [
          'So your brain can recognise each character as a whole',
          'To make the lesson last longer',
          'Because dahs are longer at slow speeds',
          'Because Morse needs long silences',
        ],
        answer: 'So your brain can recognise each character as a whole',
        explanation: 'The characters stay at a fast, natural rhythm; only the silence grows, which is the Farnsworth method.',
      }),
    ],
    match: [
      ['Dit', 'the short signal'],
      ['Dah', 'the long signal'],
      ['Farnsworth', 'fast characters with long gaps'],
      ['Head copy', 'reading in your head without writing'],
      ['Morse tree', 'each letter is an earlier letter plus one signal'],
    ],
    vocabulary: [
      { target: 'Farnsworth', translation: 'fast characters with extra-long gaps for beginners' },
      { target: 'head copy', translation: 'understanding Morse in your head without writing it down' },
      { target: 'Morse tree', translation: 'each letter is an earlier letter plus one more signal' },
    ],
  },

  keys: {
    title: 'Tapping Morse: your key',
    subtitle: 'Send your first signals with the dit and dah buttons',
    xpReward: 20,
    tip: 'Your taps make a sound and flash the lamp, so you always get feedback. Slow, steady taps beat fast, sloppy ones.',
    teach: [
      {
        icon: '🖱️',
        title: 'Two ways to send',
        body: 'In a tapping exercise you build a pattern by pressing the big • dit and ▬ dah buttons. You can also press and hold the key pad: a short press makes a dit and a long press makes a dah.',
      },
      {
        icon: '🔊',
        title: 'Sound, lamp and settings',
        body: 'Every signal plays a tone and flashes the signal lamp, so you can learn with the sound off. The sound switch, speed and pitch controls sit at the top of every lesson.',
      },
      {
        icon: '✅',
        title: 'Checking your answer',
        body: 'When your pattern is ready, press Check. If it is not right, press Clear and try again — nothing is counted until you check.',
      },
    ],
    quiz: [
      choice({
        prompt: 'On the key pad, which kind of press makes a dah?',
        options: ['A long press', 'A short press', 'A double click', 'Letting go'],
        answer: 'A long press',
        explanation: 'A short press is a dit and a long press is a dah.',
      }),
      tapPattern('a dah', '-', 'One long signal: ▬'),
      tapPattern('dah-dit', '-.', 'A long signal then a short one: ▬•'),
      tapPattern('dit-dah-dit', '.-.', 'Short, long, short: •▬•'),
      tapPattern('dit-dit-dit', '...', 'Three short signals: •••'),
    ],
    match: [
      ['Dit button', '•'],
      ['Dah button', '▬'],
      ['Short press', 'dit'],
      ['Long press', 'dah'],
    ],
    vocabulary: [
      { target: 'key', translation: 'the button or lever used to send Morse' },
      { target: 'short press', translation: 'a dit' },
      { target: 'long press', translation: 'a dah' },
    ],
  },

  numbersInUse: {
    title: 'Numbers in real messages',
    subtitle: 'Years, times and signal reports',
    xpReward: 25,
    tip: 'Say each digit’s tune out loud as you hear it. Long numbers are easier when you group them in twos.',
    teach: [
      {
        icon: '🔢',
        title: 'Digit by digit',
        body: 'Numbers are sent one digit at a time with the same 3-unit gap that separates letters. Years, times, frequencies and telephone numbers all use the same ten characters you just learned.',
      },
      {
        icon: '✂️',
        title: 'Cut numbers',
        body: 'Radio operators often shorten a long digit when sending numbers: 9 becomes N (dah-dit) and 0 becomes T (dah). The famous signal report 599 is therefore sent as 5NN.',
      },
    ],
    quiz: [
      numberChoice('42', ['42', '24', '43', '52'], 0, 'listen'),
      numberChoice('2026', ['2026', '2062', '2036', '2626'], 1, 'listen'),
      numberChoice('1969', ['1969', '1996', '1959', '1869'], 2, 'read'),
      numberChoice('0715', ['0715', '0751', '0815', '7015'], 3, 'listen'),
      choice({
        prompt: 'With cut numbers, how is 599 sent?',
        options: ['5NN', '5TT', '5AA', '5EE'],
        answer: '5NN',
        explanation: 'The digit 9 is shortened to N, so 599 becomes 5NN.',
      }),
      choice({
        prompt: 'With cut numbers, which letter stands for 0?',
        options: ['T', 'N', 'O', 'Z'],
        answer: 'T',
        explanation: 'A zero is five dahs, so a single dah (T) is used in its place.',
      }),
    ],
    match: [
      ['42', '....- ..---'],
      ['911', '----. .---- .----'],
      ['2026', '..--- ----- ..--- -....'],
      ['5NN', '..... -. -.'],
    ].map(([value, pattern]) => [value, pattern.replace(/\./g, '•').replace(/-/g, '▬')]),
    vocabulary: [
      { target: '5NN', translation: 'cut-number form of the signal report 599' },
      { target: 'cut numbers', translation: 'shortened digits such as N for 9 and T for 0' },
    ],
  },

  wpm: {
    title: 'Speed: words per minute',
    subtitle: 'What 12 WPM actually means',
    xpReward: 30,
    tip: 'Accuracy first, speed later. Speed arrives on its own once the characters sound like single tunes.',
    teach: [
      {
        icon: '⏱️',
        title: 'Words per minute',
        body: 'Morse speed is measured in words per minute (WPM). The standard “word” is PARIS, which takes exactly 50 units of time to send. At 12 WPM one unit lasts 100 milliseconds (1200 ÷ 12).',
      },
      {
        icon: '🧮',
        title: 'The formula',
        bullets: [
          'One unit = 1200 ÷ WPM milliseconds.',
          'A dit is 1 unit and a dah is 3 units.',
          'Gaps: 1 unit inside a character, 3 between characters, 7 between words.',
        ],
        note: 'At 20 WPM one unit lasts only 60 milliseconds. Below 15 WPM this app keeps each character at a fast 15 WPM and stretches only the gaps (the Farnsworth method), so the overall speed still matches your setting.',
      },
      {
        icon: '🐢',
        title: 'Start slow, stay accurate',
        body: 'Most beginners work at 5–10 WPM. Use the speed control at the top of any lesson to practise slower or faster whenever you like.',
      },
    ],
    quiz: [
      choice({
        prompt: 'How many units of time does the word PARIS take to send?',
        options: ['50', '31', '100', '12'],
        answer: '50',
        explanation: 'P-A-R-I-S together with the gaps between the letters and the word gap add up to exactly 50 units.',
      }),
      choice({
        prompt: 'At 12 WPM, how long is one unit?',
        options: ['100 ms', '12 ms', '1 second', '250 ms'],
        answer: '100 ms',
        explanation: '1200 ÷ 12 = 100 milliseconds.',
      }),
      choice({
        prompt: 'At 20 WPM, how long is one unit?',
        options: ['60 ms', '120 ms', '20 ms', '200 ms'],
        answer: '60 ms',
        explanation: '1200 ÷ 20 = 60 milliseconds.',
      }),
      choice({
        prompt: 'What happens to every unit when the speed doubles?',
        options: ['It becomes half as long', 'It becomes twice as long', 'Only the dahs change', 'Nothing'],
        answer: 'It becomes half as long',
        explanation: 'More words per minute means each unit of time is shorter.',
      }),
      wordChoice('PARIS', ['PARIS', 'PAIRS', 'PRIMS', 'SPAIR'], 1, 'listen'),
    ],
    match: [
      ['WPM', 'words per minute'],
      ['PARIS', 'the standard word, 50 units'],
      ['Unit', 'the length of one dit'],
      ['12 WPM', '100 ms per unit'],
    ],
    vocabulary: [
      { target: 'WPM', translation: 'words per minute' },
      { target: 'PARIS', translation: 'the standard test word: exactly 50 units' },
    ],
  },

  phonetic: {
    title: 'The phonetic alphabet and call signs',
    subtitle: 'Spelling clearly over a noisy radio',
    xpReward: 30,
    tip: 'You do not need to memorise the whole list today — you will meet these words again every time you listen to radio traffic.',
    teach: [
      {
        icon: '🗣️',
        title: 'Why spell with words?',
        body: 'On a crackly radio “B”, “D” and “P” sound alike. So operators spell with the international phonetic alphabet: one clear word for each letter. Every call sign — the name of a radio station — is spelled this way, such as K1ABC: Kilo One Alfa Bravo Charlie.',
      },
      {
        icon: '🔤',
        title: 'A to M',
        terms: [
          { term: 'A', meaning: 'Alfa' },
          { term: 'B', meaning: 'Bravo' },
          { term: 'C', meaning: 'Charlie' },
          { term: 'D', meaning: 'Delta' },
          { term: 'E', meaning: 'Echo' },
          { term: 'F', meaning: 'Foxtrot' },
          { term: 'G', meaning: 'Golf' },
          { term: 'H', meaning: 'Hotel' },
          { term: 'I', meaning: 'India' },
          { term: 'J', meaning: 'Juliett' },
          { term: 'K', meaning: 'Kilo' },
          { term: 'L', meaning: 'Lima' },
          { term: 'M', meaning: 'Mike' },
        ],
      },
      {
        icon: '🔤',
        title: 'N to Z',
        terms: [
          { term: 'N', meaning: 'November' },
          { term: 'O', meaning: 'Oscar' },
          { term: 'P', meaning: 'Papa' },
          { term: 'Q', meaning: 'Quebec' },
          { term: 'R', meaning: 'Romeo' },
          { term: 'S', meaning: 'Sierra' },
          { term: 'T', meaning: 'Tango' },
          { term: 'U', meaning: 'Uniform' },
          { term: 'V', meaning: 'Victor' },
          { term: 'W', meaning: 'Whiskey' },
          { term: 'X', meaning: 'X-ray' },
          { term: 'Y', meaning: 'Yankee' },
          { term: 'Z', meaning: 'Zulu' },
        ],
      },
    ],
    quiz: [
      choice({
        prompt: 'Which word stands for the letter K?',
        options: ['Kilo', 'King', 'Karl', 'Kodak'],
        answer: 'Kilo',
        explanation: 'K is Kilo.',
      }),
      choice({
        prompt: 'Which word stands for the letter Q?',
        options: ['Quebec', 'Queen', 'Quartz', 'Quiet'],
        answer: 'Quebec',
        explanation: 'Q is Quebec.',
      }),
      choice({
        prompt: 'How do you spell K1ABC out loud?',
        options: [
          'Kilo One Alfa Bravo Charlie',
          'King One Apple Bravo Charlie',
          'Kilo Won Alfa Baker Charlie',
          'Kilo One Alfa Charlie Bravo',
        ],
        answer: 'Kilo One Alfa Bravo Charlie',
        explanation: 'K = Kilo, 1 = One, A = Alfa, B = Bravo, C = Charlie.',
      }),
      {
        ...wordChoice('K1ABC', ['K1ABC', 'K1ACB', 'K7ABC', 'N1ABC'], 2, 'listen'),
        prompt: 'Which call sign do you hear?',
      },
      choice({
        prompt: 'Which letter does the word Whiskey stand for?',
        options: ['W', 'V', 'Y', 'X'],
        answer: 'W',
        explanation: 'Whiskey is W.',
      }),
    ],
    match: [
      ['A', 'Alfa'],
      ['K', 'Kilo'],
      ['Q', 'Quebec'],
      ['W', 'Whiskey'],
      ['X', 'X-ray'],
    ],
    vocabulary: [
      { target: 'call sign', translation: 'the name of a radio station, such as K1ABC' },
      { target: 'phonetic alphabet', translation: 'one clear word for each letter' },
    ],
  },

  conversation: {
    title: 'Reading a radio conversation',
    subtitle: 'A QSO from first call to goodbye',
    xpReward: 30,
    tip: 'Real contacts follow the same script almost every time, so after a few of them you will be able to predict what comes next.',
    teach: [
      {
        icon: '📻',
        title: 'The script of a contact',
        body: 'A QSO is a two-way contact between two stations. Someone calls CQ, another station answers, they swap signal reports, names and locations, and they sign off with 73 and SK. The sample calls below use made-up call signs.',
      },
      {
        icon: '💬',
        title: 'A sample QSO',
        terms: [
          { term: 'CQ CQ DE K1ABC K', meaning: '“Calling anyone — this is K1ABC — go ahead.”' },
          { term: 'K1ABC DE N0CALL K', meaning: '“K1ABC, this is N0CALL — go ahead.”' },
          { term: 'UR RST 599 QTH OSLO K', meaning: '“Your report is 599 (perfect) and my location is Oslo — go ahead.”' },
          { term: 'TNX QSO 73 SK', meaning: '“Thanks for the contact, best regards, end of contact.”' },
        ],
      },
    ],
    quiz: [
      choice({
        prompt: 'What does this message mean?',
        morse: encodeMorse('CQ CQ DE K1ABC K'),
        mode: 'read',
        options: [
          'K1ABC is calling any station and is ready to listen',
          'K1ABC says goodbye',
          'K1ABC is asking for help',
          'K1ABC is changing frequency',
        ],
        answer: 'K1ABC is calling any station and is ready to listen',
        explanation: 'CQ calls any station, DE means “from”, and K means “go ahead”.',
      }),
      choice({
        prompt: 'What does this message mean?',
        morse: encodeMorse('K1ABC DE N0CALL R TNX K'),
        mode: 'read',
        options: [
          'N0CALL answers K1ABC, says received and thanks, and hands over',
          'N0CALL calls any station',
          'K1ABC is signing off',
          'N0CALL asks K1ABC to wait',
        ],
        answer: 'N0CALL answers K1ABC, says received and thanks, and hands over',
        explanation: 'R means received, TNX means thanks and K means go ahead.',
      }),
      choice({
        prompt: 'What does this message mean?',
        morse: encodeMorse('UR RST 599 QTH OSLO K'),
        mode: 'listen',
        options: [
          'Your report is 599 and my location is Oslo',
          'Your name is Oslo and you sent 599 words',
          'Please send slower from Oslo',
          'There is interference near Oslo',
        ],
        answer: 'Your report is 599 and my location is Oslo',
        explanation: 'UR is your, RST 599 is a perfect signal report and QTH means my location.',
      }),
      choice({
        prompt: 'What does this message mean?',
        morse: encodeMorse('TNX QSO 73 <SK>'),
        mode: 'listen',
        options: [
          'Thanks for the contact, best regards, end of contact',
          'Please call again tomorrow',
          'Wait, I need to change frequency',
          'I did not understand your message',
        ],
        answer: 'Thanks for the contact, best regards, end of contact',
        explanation: 'TNX is thanks, QSO is the contact, 73 is best regards and SK ends the contact.',
      }),
    ],
    match: [
      ['CQ', 'calling any station'],
      ['DE', 'from'],
      ['K', 'go ahead'],
      ['73', 'best regards'],
      ['SK', 'end of contact'],
    ],
    vocabulary: [
      { target: 'QSO', translation: 'a two-way radio contact' },
      { target: 'RST', translation: 'a signal report: readability, strength, tone' },
    ],
  },

  realWorld: {
    title: 'Morse in the real world',
    subtitle: 'Distress calls, beacons, lamps and assistive tech',
    xpReward: 30,
    tip: 'Morse survives because it is so simple: anything that can switch on and off can carry it.',
    teach: [
      {
        icon: '🆘',
        title: 'SOS',
        body: 'SOS is sent as one run-together signal: ···▬▬▬··· . It does not stand for “Save Our Souls” — it was chosen because the pattern is simple and unmistakable. It became the international distress signal in 1906, and the Titanic’s radio operators used it in 1912.',
        morse: [{ symbol: 'SOS', pattern: '...---...', say: 'di-di-dit dah-dah-dah di-di-dit', hint: 'Distress signal' }],
      },
      {
        icon: '✈️',
        title: 'Beacons in the sky',
        body: 'Many aircraft navigation beacons identify themselves with two or three letters in Morse. Pilots listen to the signal to be sure they tuned the right beacon.',
      },
      {
        icon: '💡',
        title: 'Light and touch',
        body: 'Morse can be flashed with a lamp or torch, tapped on a pipe, or blinked with the eyes. In 1966 the prisoner of war Jeremiah Denton blinked the word TORTURE in Morse during a television interview to tell the world the truth.',
      },
      {
        icon: '♿',
        title: 'Assistive technology',
        body: 'Because Morse needs just one or two switches, some phone keyboards and communication devices offer a Morse mode for people with limited movement.',
      },
    ],
    quiz: [
      choice({
        prompt: 'What does SOS stand for?',
        options: [
          'Nothing — it is just an easy, clear pattern',
          'Save Our Souls',
          'Send Out Ships',
          'Signal Of Seas',
        ],
        answer: 'Nothing — it is just an easy, clear pattern',
        explanation: 'SOS is not an abbreviation. The three-dit, three-dah, three-dit pattern was chosen because it is easy to recognise.',
      }),
      choice({
        prompt: 'What is this signal?',
        morse: MORSE_PROSIGNS.SOS,
        mode: 'listen',
        options: ['SOS (distress)', 'AR (end of message)', 'SK (end of contact)', 'HH (error)'],
        answer: 'SOS (distress)',
        explanation: 'Three dits, three dahs and three dits, sent as one signal, is the distress call.',
      }),
      choice({
        prompt: 'How can someone send Morse without any sound?',
        options: ['By flashing a light', 'By typing letters', 'It is impossible', 'Only on paper'],
        answer: 'By flashing a light',
        explanation: 'Any on/off signal works: a lamp, a torch, a mirror, or even blinking.',
      }),
      choice({
        prompt: 'Which of these is a real use of Morse today?',
        options: [
          'Navigation beacons that broadcast their name',
          'Delivering the post',
          'Printing newspapers',
          'Cooking timers',
        ],
        answer: 'Navigation beacons that broadcast their name',
        explanation: 'Aircraft navigation beacons still identify themselves in Morse.',
      }),
    ],
    match: [
      ['SOS', 'international distress signal'],
      ['Beacon', 'a station that broadcasts its name in Morse'],
      ['Lamp', 'flashes Morse as light'],
      ['Switch', 'lets people with limited movement send Morse'],
    ],
    vocabulary: [
      { target: 'SOS', translation: 'the international distress signal ···▬▬▬···' },
      { target: 'beacon', translation: 'a station that broadcasts its name in Morse' },
    ],
  },

  capstone: {
    title: 'Morse master',
    subtitle: 'The final challenge',
    xpReward: 50,
    tip: 'You started with a single dit. Now you can read and send messages by sound, light and touch — keep practising and the speed will come.',
    teach: [
      {
        icon: '🏆',
        title: 'The final challenge',
        body: 'Everything you learned comes together here: characters, numbers, punctuation, prosigns, whole messages and the radio abbreviations. Take your time — the sound is optional and the lamp shows every signal.',
      },
      {
        icon: '🧭',
        title: 'Quick recap',
        bullets: [
          'A dit is 1 unit, a dah is 3 units.',
          'Gaps: 1 unit inside a character, 3 between characters, 7 between words.',
          'Listen to whole characters as tunes instead of counting dots.',
          'Prosigns such as AR, SK and SOS are sent as one run-together character.',
        ],
      },
    ],
    quiz: [
      wordChoice('SIGNAL', ['SIGNAL', 'SINGLE', 'SIGNED', 'SINGAL'], 0, 'listen'),
      wordChoice('MESSAGE', ['MESSAGE', 'MASSAGE', 'MESSAGES', 'PASSAGE'], 1, 'listen'),
      {
        ...wordChoice('HELP ME', ['HELP ME', 'HELP US', 'HOLD ME', 'HEAR ME'], 2, 'listen'),
        prompt: 'What does this message say?',
      },
      numberChoice('1844', ['1844', '1848', '1744', '1884'], 3, 'listen'),
      choice({
        prompt: 'What does this signal mean?',
        morse: MORSE_PROSIGNS.SK,
        mode: 'listen',
        options: ['End of contact', 'Distress', 'Wait', 'Error'],
        answer: 'End of contact',
        explanation: 'SK (dit-dit-dit-dah-dit-dah) ends a contact.',
      }),
      choice({
        prompt: 'What does QTH mean?',
        options: ['My location', 'Send slower', 'Interference', 'Change frequency'],
        answer: 'My location',
        explanation: 'QTH means “my location” (or, as a question, “what is your location?”).',
      }),
      tapPattern('SOS', MORSE_PROSIGNS.SOS, 'SOS is one run-together signal: three dits, three dahs, three dits.'),
      tapPattern('the letter Q', '--.-', 'Q is dah-dah-dit-dah.'),
      tapPattern('the digit 7', '--...', '7 is two dahs followed by three dits.'),
    ],
    match: [
      ['AR', 'end of message'],
      ['SK', 'end of contact'],
      ['K', 'go ahead'],
      ['73', 'best regards'],
      ['SOS', 'distress'],
    ],
    vocabulary: [
      { target: 'prosign', translation: 'a procedural signal sent as one run-together character' },
      { target: 'QTH', translation: 'my location' },
    ],
  },
});

/** Meaning-based levels: a code (or prosign) paired with what it means. */
export const MEANING_LEVELS = Object.freeze({
  prosigns: {
    title: 'Prosigns: signals with a job',
    subtitle: 'AR, SK, BT, KN and AS',
    xpReward: 25,
    intro:
      'Prosigns are procedural signals. Each is sent as one run-together character, with no gap between its letters, and each tells the other operator what to do.',
    tip: 'Context tells the receiver whether AR, AS, BT or KN is a prosign or a punctuation mark, because they share a signal.',
    tapCodes: ['AR', 'SK'],
    also: {
      title: 'Prosigns that double as punctuation',
      body: 'Four prosigns have exactly the same signal as a punctuation mark: AR is +, AS is &, BT is = and KN is ( .',
      symbols: ['+', '&', '='],
      hints: {
        '+': 'Same signal as AR (end of message)',
        '&': 'Same signal as AS (wait)',
        '=': 'Same signal as BT (break)',
      },
    },
    items: [
      { code: 'AR', pattern: MORSE_PROSIGNS.AR, meaning: 'End of message', hint: 'A and R run together' },
      { code: 'SK', pattern: MORSE_PROSIGNS.SK, meaning: 'End of contact', hint: 'S and K run together' },
      { code: 'BT', pattern: MORSE_PROSIGNS.BT, meaning: 'Break — new paragraph', hint: 'B and T run together' },
      { code: 'KN', pattern: MORSE_PROSIGNS.KN, meaning: 'Go ahead, only the station I called', hint: 'K and N run together' },
      { code: 'AS', pattern: MORSE_PROSIGNS.AS, meaning: 'Wait — stand by', hint: 'A and S run together' },
    ],
  },
  alarms: {
    title: 'Distress, error and attention',
    subtitle: 'SOS, HH and CT',
    xpReward: 25,
    intro:
      'Three more run-together signals. SOS is the famous call for help, HH is eight dits that tell the listener “I made a mistake”, and CT announces that a message is about to begin.',
    tip: 'SOS is not three letters, it is one continuous signal. If you tap it, do not leave gaps.',
    tapCodes: ['SOS', 'CT'],
    items: [
      { code: 'SOS', pattern: MORSE_PROSIGNS.SOS, meaning: 'Distress — I need help', hint: 'Three dits, three dahs, three dits' },
      { code: 'HH', pattern: MORSE_PROSIGNS.HH, meaning: 'Error — I will correct it', hint: 'Eight dits in a row' },
      { code: 'CT', pattern: MORSE_PROSIGNS.CT, meaning: 'Start of message — attention', hint: 'Dah-dit-dah-dit-dah' },
    ],
    pool: ['prosigns'],
  },
  radioBasics: {
    title: 'Radio talk: CQ, DE, K, R and 73',
    subtitle: 'The words every operator says',
    xpReward: 30,
    intro:
      'Operators keep messages short with abbreviations. These five are used in almost every contact. You already know the letters and digits they are made from.',
    tip: 'Abbreviations are sent as ordinary characters with the usual 3-unit gaps between them.',
    items: [
      { code: 'CQ', meaning: 'Calling any station', hint: 'A general call to everyone listening' },
      { code: 'DE', meaning: 'From — “this is”', hint: 'Used before your own call sign' },
      { code: 'K', meaning: 'Go ahead — over to you', hint: 'Invites the other station to send' },
      { code: 'R', meaning: 'Received — message understood', hint: 'Short for “roger”' },
      { code: '73', meaning: 'Best regards', hint: 'A friendly goodbye' },
      { code: '88', meaning: 'Love and kisses', hint: 'A warm goodbye between friends' },
    ],
  },
  qCodes: {
    title: 'Q-codes',
    subtitle: 'QTH, QSO, QSL, QRM, QRN and QRS',
    xpReward: 30,
    intro:
      'Q-codes are three-letter abbreviations that start with Q. Each one is a short question or answer, so operators who speak different languages can still understand each other.',
    tip: 'Also worth knowing: QSY (change frequency), QRZ (who is calling me?) and QRP (low power).',
    items: [
      { code: 'QTH', meaning: 'My location', hint: 'Where the station is' },
      { code: 'QSO', meaning: 'A two-way contact', hint: 'A conversation on the radio' },
      { code: 'QSL', meaning: 'I confirm — message received', hint: 'Also the name of a confirmation card' },
      { code: 'QRM', meaning: 'Interference from other stations', hint: 'Man-made noise' },
      { code: 'QRN', meaning: 'Static from nature', hint: 'Natural noise such as thunderstorms' },
      { code: 'QRS', meaning: 'Please send more slowly', hint: 'The beginner’s friend' },
    ],
  },
  everydayAbbreviations: {
    title: 'Everyday abbreviations',
    subtitle: 'TNX, ES, UR, FB, PSE and AGN',
    xpReward: 30,
    intro:
      'To save time operators shorten ordinary words. You will see these in almost every conversation on the air.',
    tip: 'Also common: GM (good morning), GL (good luck), WX (weather) and HI (the radio way of laughing).',
    items: [
      { code: 'TNX', meaning: 'Thanks', hint: 'Short for “thanks”' },
      { code: 'ES', meaning: 'And', hint: 'Radio shorthand for “and”' },
      { code: 'UR', meaning: 'Your or you are', hint: 'Short for “your”' },
      { code: 'FB', meaning: 'Fine business — excellent', hint: 'High praise from an operator' },
      { code: 'PSE', meaning: 'Please', hint: 'Short for “please”' },
      { code: 'AGN', meaning: 'Again — please repeat', hint: 'Short for “again”' },
    ],
  },
});

/** Word levels: decode whole words and phrases. */
export const WORD_LEVELS = Object.freeze({
  shortWords: {
    title: 'Short words',
    subtitle: 'Three and four letters at a time',
    xpReward: 25,
    intro:
      'You can now read every letter. Time to join them into words: send each letter with a 3-unit gap, and each word with a 7-unit gap.',
    tip: 'Do not decode letter by letter in your head. Try to hear the whole word as one longer tune.',
    words: ['CAT', 'DOG', 'SUN', 'MAP', 'BOX', 'KEY', 'FOX', 'ZIP', 'JOY', 'HAT', 'BED', 'PEN', 'WAX', 'VAN'],
    listen: ['CAT', 'SUN', 'KEY', 'ZIP'],
    read: ['BOX', 'JOY'],
    match: ['DOG', 'MAP', 'FOX', 'HAT'],
  },
  everydayWords: {
    title: 'Everyday words',
    subtitle: 'Longer words you meet every day',
    xpReward: 25,
    intro:
      'Longer words are just short ones strung together. Listen for the 3-unit gaps between letters and keep going until the 7-unit gap tells you the word is over.',
    tip: 'If you miss a letter, let it go and keep listening. Catching the next letter matters more than getting stuck.',
    words: ['HELLO', 'WATER', 'FRIEND', 'THANKS', 'WELCOME', 'MORNING', 'COFFEE', 'LISTEN', 'GARDEN', 'WINDOW', 'BRIDGE', 'MESSAGE', 'SIGNAL', 'RADIO'],
    listen: ['HELLO', 'WATER', 'FRIEND', 'GARDEN'],
    read: ['WELCOME', 'COFFEE'],
    match: ['THANKS', 'WINDOW', 'BRIDGE', 'RADIO'],
  },
  sentences: {
    title: 'Sentences and word gaps',
    subtitle: 'The long silence between words',
    noun: 'sentence',
    xpReward: 30,
    intro:
      'In a sentence the 7-unit word gap is what keeps the words apart. Listen for the longer silence and you will always know where a new word starts.',
    tip: 'When you decode a sentence, say each word out loud once you have it. It keeps your place.',
    words: ['SEE YOU SOON', 'HELLO WORLD', 'GOOD MORNING', 'HOW ARE YOU', 'THANK YOU', 'I LOVE MORSE', 'WELL DONE', 'COME HERE'],
    listen: ['SEE YOU SOON', 'HELLO WORLD', 'HOW ARE YOU'],
    read: ['GOOD MORNING', 'I LOVE MORSE'],
    match: ['YOU', 'SEE', 'ARE', 'HOW'],
    matchPrompt: 'Match the small words from these sentences with their patterns',
  },
  messages: {
    title: 'Messages with numbers and punctuation',
    subtitle: 'Times, room numbers and questions',
    noun: 'message',
    xpReward: 30,
    intro:
      'Real messages mix letters, digits and punctuation. Punctuation marks are ordinary characters with their own patterns, so they get the same 3-unit gaps.',
    tip: 'A question mark at the end is your clue that the sender is asking, not telling.',
    words: ['MEET AT 5 PM', 'ROOM 42 IS OPEN', 'CALL ME AT 0900', 'WHERE ARE YOU?', 'IT COSTS 12.50', 'BUS 7 IS LATE', 'SEE YOU AT 8', 'ALL IS WELL'],
    listen: ['MEET AT 5 PM', 'ROOM 42 IS OPEN', 'WHERE ARE YOU?'],
    read: ['CALL ME AT 0900', 'IT COSTS 12.50'],
    match: ['AT', 'PM', '?', '.'],
    matchPrompt: 'Match the small pieces of these messages with their patterns',
  },
});
