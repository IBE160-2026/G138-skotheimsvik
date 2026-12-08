/**
 * Code & Logic — FOUNDATIONS (levels that come BEFORE the legacy 80-level bank).
 *
 * AUDIENCE: a complete beginner who has never seen code, a terminal or a code editor.
 * Nothing may be assumed: define every term the first time it is used, use everyday analogies
 * (recipes, instructions, light switches), keep sentences short, never use jargon you have not taught.
 *
 * EXPORTS (consumed by `lp-curriculum.js`, do not rename):
 *  - CODE_FOUNDATIONS     array of foundation specs (8-10), taught in this order, before legacy level 1
 *  - CODE_LEVEL_ORDER     legacy level numbers (1-80) in the order they should be taught AFTER the foundations
 *  - CODE_DROPPED_LEVELS  { [legacyLevelNumber]: 'why it is dropped' } — only true near-duplicates
 *    (CODE_LEVEL_ORDER + CODE_DROPPED_LEVELS must cover every number 1-80 exactly once)
 *
 * FOUNDATION SPEC:
 * {
 *   key: 'what-is-a-computer',              // unique kebab-case id
 *   title: 'What is a computer?',
 *   subtitle: 'One line shown under the title',
 *   tip: 'One memorable takeaway sentence',
 *   xpReward: 20,                           // optional (default 20)
 *   teach: [                                // 2-4 cards shown BEFORE any question
 *     { icon: '💡', title: 'Card title', body: 'Plain language, \n separates paragraphs',
 *       bullets: ['optional', 'short list'],
 *       code: 'one snippet'  |  { python: '...', javascript: '...', 'html-css': '...', csharp: '...', java: '...', cpp: '...' },
 *       terms: [{ term: 'Bug', meaning: 'A mistake in a program' }],      // optional mini glossary
 *       note: 'optional small italic note' },
 *   ],
 *   vocabulary: [{ target: 'Program', translation: 'A list of instructions a computer follows' }, ... ], // 3-5, feeds the final match game
 *   quiz: [ exercise | (langId, vars) => exercise, ... ],                // 2-4 practice exercises (multiple-choice / fill-blank / word-bank / match-pairs)
 * }
 *
 * PLACEHOLDERS (resolved for the chosen language, usable in ANY string — title, body, code, options...):
 *   {lang} = Python | JavaScript | HTML & CSS | C# | Java | C++      {ext} = .py | .js | .html | .cs | .java | .cpp
 *   {file} = hello.py | app.js | index.html | Program.cs | Main.java | main.cpp      {runCmd} = how that language is run
 *   ({runCmd} values: 'python hello.py' | 'node app.js' | 'Open index.html in browser (or VS Code Live Server)' |
 *    'dotnet run' | 'java Main.java' | 'g++ main.cpp -o main && ./main')
 * Use `code: { python: ..., javascript: ... }` (all 6 languages) wherever a snippet differs per language.
 * The builder appends a vocabulary match-pairs step automatically — do NOT add one to `quiz`.
 *
 * SUPPORTED QUIZ EXERCISES (exact shapes; each quiz item may also be a function `(langId, vars) => exercise`
 * when the content differs per language — `langId` is one of python|javascript|html-css|csharp|java|cpp, and
 * `vars` is { lang, file, runCmd, ext }):
 *  - 'multiple-choice' { type, prompt, sourcePhrase?, options:[3-4 UNIQUE strings], answer (must equal one option), explanation }
 *  - 'fill-blank'      { type, prompt, sentenceBefore, sentenceAfter, translationHint?, options:[3-4 unique], answer (one of options), explanation }
 *  - 'word-bank'       { type, prompt, sourcePhrase?, tokens:[strings incl. 1-3 distractors], answerTokens:[ordered subset of tokens], explanation }
 *  - 'match-pairs'     { type, prompt, pairs:[{left,right}] (3+, all lefts unique, all rights unique), explanation? }
 * Mix the types so a level feels varied; every foundation needs at least 2 quiz items.
 */

/* ------------------------------------------------------------------ */
/* Helpers and per-language snippets                                   */
/* ------------------------------------------------------------------ */

const lines = (...rows) => rows.join('\n');

/** How each language shows a message (HTML & CSS shows it as a heading). */
const SHOW = {
  python: (text) => `print("${text}")`,
  javascript: (text) => `console.log("${text}");`,
  'html-css': (text) => `<h1>${text}</h1>`,
  csharp: (text) => `Console.WriteLine("${text}");`,
  java: (text) => `System.out.println("${text}");`,
  cpp: (text) => `std::cout << "${text}" << std::endl;`,
};

const LANGUAGE_IDS = Object.keys(SHOW);
const perLanguage = (build) => Object.fromEntries(LANGUAGE_IDS.map((id) => [id, build(id)]));
const showEach = (text) => perLanguage((id) => SHOW[id](text));

/** The smallest complete program ("Hello, World!") for each language. */
const HELLO_PROGRAM = {
  python: SHOW.python('Hello, World!'),
  javascript: SHOW.javascript('Hello, World!'),
  'html-css': lines(
    '<!DOCTYPE html>',
    '<html>',
    '  <body>',
    `    ${SHOW['html-css']('Hello, World!')}`,
    '  </body>',
    '</html>',
  ),
  csharp: SHOW.csharp('Hello, World!'),
  java: lines(
    'public class Main {',
    '    public static void main(String[] args) {',
    `        ${SHOW.java('Hello, World!')}`,
    '    }',
    '}',
  ),
  cpp: lines(
    '#include <iostream>',
    '',
    'int main() {',
    `    ${SHOW.cpp('Hello, World!')}`,
    '    return 0;',
    '}',
  ),
};

/** The message line with one small slip: a closing quotation mark, or the slash of a closing tag. */
const BROKEN_LINE = {
  python: 'print("Hello, World!)',
  javascript: 'console.log("Hello, World!);',
  'html-css': '<h1>Hello, World!<h1>',
  csharp: 'Console.WriteLine("Hello, World!);',
  java: 'System.out.println("Hello, World!);',
  cpp: 'std::cout << "Hello, World! << std::endl;',
};

/** Run instructions per language, used for wrong-answer options (the real one comes from `vars.runCmd`). */
const RUN_COMMANDS = {
  python: 'python hello.py',
  javascript: 'node app.js',
  'html-css': 'Open index.html in browser (or VS Code Live Server)',
  csharp: 'dotnet run',
  java: 'java Main.java',
  cpp: 'g++ main.cpp -o main && ./main',
};

const COMMENT_LINE = {
  python: '# Show a greeting',
  javascript: '// Show a greeting',
  'html-css': '<!-- Show a greeting -->',
  csharp: '// Show a greeting',
  java: '// Show a greeting',
  cpp: '// Show a greeting',
};

const TRUE_WORD = (langId) => (langId === 'python' ? 'True' : 'true');

/** One true sentence and three false ones about each language ({lang} is filled in by the builder). */
const LANGUAGE_FACTS = {
  python: {
    truth: '{lang} is easy to read and is popular for science and AI.',
    lies: [
      '{lang} is only used to design how web pages look.',
      '{lang} is only a different name for JavaScript.',
      '{lang} code looks exactly the same as HTML code.',
    ],
    explanation:
      '{lang} is easy to read and can do many different jobs. It is not only for web pages, and it is not the same as JavaScript.',
  },
  javascript: {
    truth: '{lang} makes web pages react to clicks and typing.',
    lies: [
      '{lang} is just a shorter name for Java.',
      '{lang} only chooses colours and fonts on a page.',
      '{lang} cannot be used on web pages.',
    ],
    explanation:
      '{lang} brings web pages to life. It is a different language from Java, and CSS (not {lang}) chooses colours and fonts.',
  },
  'html-css': {
    truth: '{lang} describe web pages: HTML says what is on the page and CSS says how it looks.',
    lies: [
      '{lang} give step-by-step orders, just like a recipe.',
      'In {lang}, CSS decides which words are on the page and HTML picks the colours.',
      '{lang} are only used to build games for game consoles.',
    ],
    explanation:
      'HTML says what is on the page and CSS says how it looks. They describe pages instead of giving step-by-step orders.',
  },
  csharp: {
    truth: '{lang} is often used to build apps, websites and games.',
    lies: [
      '{lang} is just another name for C++.',
      '{lang} is only used to colour web pages.',
      '{lang} has no rules, so you can write anything you like.',
    ],
    explanation:
      '{lang} is used for apps, websites and games. It is a different language from C++, and like every language it has strict rules.',
  },
  java: {
    truth: '{lang} is often used for big business systems and Android apps.',
    lies: [
      '{lang} is just a longer name for JavaScript, so they are the same.',
      '{lang} is only used to choose fonts and colours on web pages.',
      '{lang} programs only work inside a web browser window.',
    ],
    explanation:
      '{lang} powers big business systems and Android apps. It is a different language from JavaScript, and it is not limited to browsers.',
  },
  cpp: {
    truth: '{lang} is very fast, so it is often used for games.',
    lies: [
      '{lang} is too slow to be used for making games.',
      '{lang} is just another name for the C# language.',
      '{lang} can only describe how a web page looks.',
    ],
    explanation:
      '{lang} is very fast, which is why many games use it. It is a different language from C#.',
  },
};

/* ------------------------------------------------------------------ */
/* 1. What is a computer?                                              */
/* ------------------------------------------------------------------ */

const WHAT_IS_A_COMPUTER = {
  key: 'what-is-a-computer',
  title: 'What is a computer?',
  subtitle: 'Meet the machine you are about to talk to',
  tip: 'A computer is very fast, but it only does exactly what it is told.',
  teach: [
    {
      icon: '🖥️',
      title: 'A machine that follows instructions',
      body: 'A computer is a machine that follows instructions.\nAn instruction is one clear order, like “add 2 and 3” or “show this picture”. You give the computer an instruction, and it does exactly that.\nYour phone, a games console and a laptop are all computers. In this course you will learn to write instructions for them yourself.',
      terms: [
        { term: 'Computer', meaning: 'A machine that follows instructions' },
        { term: 'Instruction', meaning: 'One clear order that tells a computer what to do' },
      ],
    },
    {
      icon: '🔌',
      title: 'Hardware: the parts you can touch',
      body: 'Every computer is built from physical parts. Together they are called hardware.',
      bullets: [
        'The screen shows pictures and words.',
        'The keyboard and the mouse let you send instructions in.',
        'The processor is the “brain”. It does the real work, one tiny job after another.',
        'The storage keeps your photos, songs and games, even when the computer is switched off.',
      ],
      note: 'A quick check: if you could drop it on your foot, it is hardware.',
      terms: [
        { term: 'Hardware', meaning: 'The parts of a computer you can touch' },
        { term: 'Processor', meaning: 'The “brain” of the computer that does the work' },
      ],
    },
    {
      icon: '🎹',
      title: 'Software: the instructions inside',
      body: 'A piano is hardware. But it makes no music until somebody follows the sheet music that says which notes to play.\nSoftware is like that sheet music. It is the set of instructions that tells the hardware what to do. Games, music players and the camera app on your phone are all software. You cannot touch software, but you can see what it does.',
      terms: [{ term: 'Software', meaning: 'The instructions that tell the hardware what to do' }],
    },
    {
      icon: '⚡',
      title: 'Very fast, but no common sense',
      body: 'A computer can do millions of tiny jobs every second, and it never gets tired or bored.\nBut it has no common sense. It cannot guess what you meant. If an instruction is unclear, it does the wrong thing, or nothing at all.\nSo a computer only does exactly what it is told. Learning to give clear instructions is the skill you are here to build.',
    },
  ],
  vocabulary: [
    { target: 'Computer', translation: 'A machine that follows instructions' },
    { target: 'Hardware', translation: 'The parts of a computer you can touch' },
    { target: 'Software', translation: 'The instructions that tell the hardware what to do' },
    { target: 'Instruction', translation: 'One clear order for the computer' },
    { target: 'Processor', translation: 'The “brain” that does the work' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'Which of these is hardware?',
      sourcePhrase: '🖥️ Hardware or software?',
      options: ['A music app', 'A keyboard', 'A game', 'A camera app'],
      answer: 'A keyboard',
      explanation:
        'You can touch a keyboard, so it is hardware. Apps and games are software: they are instructions, not objects.',
    },
    {
      type: 'word-bank',
      prompt: 'Tap the words in the right order to answer the question.',
      sourcePhrase: 'What is hardware?',
      tokens: ['touch', 'you', 'The', 'smell', 'part', 'can'],
      answerTokens: ['The', 'part', 'you', 'can', 'touch'],
      explanation: 'Hardware is the part of a computer you can touch.',
    },
    {
      type: 'multiple-choice',
      prompt: 'A computer has no common sense. Which instruction is clear enough for it?',
      sourcePhrase: '🤖 Be exact!',
      options: ['Make it nice', 'Do something sensible', 'Add 2 and 3', 'Do what I mean'],
      answer: 'Add 2 and 3',
      explanation:
        '“Add 2 and 3” says exactly what to do. The other instructions leave the computer guessing, and computers cannot guess.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'A computer has no common sense, so it only does exactly what it is',
      sentenceAfter: 'to do.',
      options: ['feeling', 'told', 'dreaming', 'guessing'],
      answer: 'told',
      explanation: 'A computer follows your instructions exactly. It never guesses what you meant.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 2. What is a program?                                               */
/* ------------------------------------------------------------------ */

const WHAT_IS_A_PROGRAM = {
  key: 'what-is-a-program',
  title: 'What is a program?',
  subtitle: 'A list of clear steps, in the right order',
  tip: 'A program is a list of clear instructions in the right order.',
  teach: [
    {
      icon: '📋',
      title: 'A program is a list of instructions',
      body: 'One instruction on its own does very little. “Add 2 and 3” gives you 5, and that is all.\nTo do something useful, a computer needs many instructions, one after the other. A list of instructions that a computer follows is called a program.\nSoftware is made of programs. The game on your phone is a program with thousands of instructions inside.',
      terms: [{ term: 'Program', meaning: 'A list of instructions a computer follows' }],
    },
    {
      icon: '🍞',
      title: 'A program is like a recipe',
      body: 'Think about making toast. You follow small steps, one after another. A clear list of steps that solves a problem, like this one, is called an algorithm. A recipe is an algorithm for cooking.',
      bullets: [
        'First, put a slice of bread in the toaster.',
        'Next, push the lever down.',
        'Then wait until the toast pops up.',
        'Last, take the toast out.',
      ],
      note: 'Every program is built from algorithms: clear steps that solve a problem.',
      terms: [
        { term: 'Algorithm', meaning: 'A clear list of steps that solves a problem' },
        { term: 'Step', meaning: 'One small action in a list of instructions' },
      ],
    },
    {
      icon: '🔢',
      title: 'The order matters',
      body: 'Imagine you push the toaster lever down BEFORE you put the bread in. No toast!\nThe order in which the steps happen is called the sequence. A computer goes through its instructions from the first to the last, in exactly the order you wrote them. Change the sequence and you change what happens.',
      terms: [{ term: 'Sequence', meaning: 'The order in which steps happen' }],
    },
    {
      icon: '🤖',
      title: 'The computer takes you literally',
      body: 'Imagine a robot that does exactly what you say. You tell it: “Put peanut butter on the bread.” It puts the whole jar on top of the bread. It did exactly what you said!\nA computer is just like that robot. So good instructions are:',
      bullets: [
        'Exact: say precisely what to do.',
        'Complete: do not skip any step.',
        'In order: put the steps in the right sequence.',
      ],
    },
  ],
  vocabulary: [
    { target: 'Program', translation: 'A list of instructions a computer follows' },
    { target: 'Algorithm', translation: 'A clear list of steps that solves a problem' },
    { target: 'Sequence', translation: 'The order in which steps happen' },
    { target: 'Step', translation: 'One small action in a list of instructions' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'Which of these is an algorithm?',
      sourcePhrase: '🧭 Algorithm or not?',
      options: [
        'A photo of your school building',
        'The word “school” written on a sign',
        'A list of steps for walking to school',
        'A heavy school bag full of books',
      ],
      answer: 'A list of steps for walking to school',
      explanation: 'An algorithm is a clear list of steps that solves a problem, here: how to get to school.',
    },
    {
      type: 'word-bank',
      prompt: 'Put the steps in the right order.',
      sourcePhrase: '👟 Goal: leave the house with your shoes on',
      tokens: ['Tie the laces', 'Walk outside', 'Put on your shoes', 'Eat a pizza', 'Put on your socks'],
      answerTokens: ['Put on your socks', 'Put on your shoes', 'Tie the laces', 'Walk outside'],
      explanation: 'Socks go on before shoes, and the laces get tied before you walk. The order matters!',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'A computer follows the steps one after another, so the',
      sentenceAfter: 'of the steps matters.',
      options: ['colour', 'order', 'sound', 'weight'],
      answer: 'order',
      explanation: 'The order of the steps is called the sequence. A different order can give a different result.',
    },
    {
      type: 'multiple-choice',
      prompt: 'You tell a robot: “Put peanut butter on the bread.” It puts the whole jar on top. Why?',
      sourcePhrase: '🥪 “Put peanut butter on the bread.”',
      options: [
        'The robot is joking and ignored your order',
        'It did exactly what you said, not what you meant',
        'The robot did not hear you say anything',
        'The bread was the wrong size for the jar',
      ],
      answer: 'It did exactly what you said, not what you meant',
      explanation:
        'Computers are just like this robot: they follow your words exactly. That is why instructions must be exact, complete and in order.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 3. What is code and why are there many languages?                   */
/* ------------------------------------------------------------------ */

const WHAT_IS_CODE = {
  key: 'what-is-code',
  title: 'What is code?',
  subtitle: 'Instructions for a computer, and the languages they are written in',
  tip: 'Every language has its own words and rules, but the big ideas stay the same.',
  teach: [
    {
      icon: '💬',
      title: 'Code: instructions people can read',
      body: 'Deep inside, a computer understands only two things: on and off. Writing instructions with on and off would take forever!\nSo people invented special languages that are much easier for humans to read, and the computer translates them for you. Instructions written in such a language are called code. A person who writes code is a programmer.',
      terms: [
        { term: 'Code', meaning: 'Instructions written in a programming language' },
        { term: 'Programmer', meaning: 'A person who writes code' },
      ],
    },
    {
      icon: '🌍',
      title: 'Many languages, one big idea',
      body: 'People speak English, Spanish or Arabic. In the same way, there are many programming languages. Each one has its own words and rules, but they all do the same job: they let a human give instructions to a computer.\nHere are six popular ones:',
      bullets: [
        'Python: easy to read. Popular for science, AI and jobs you want the computer to do for you.',
        'JavaScript: makes web pages come alive, with buttons and menus that react to you.',
        'HTML & CSS: describe web pages. HTML uses tags, which are words in angle brackets like <h1>, to say what is on the page. CSS says how it looks.',
        'C#: apps, websites and games.',
        'Java: big business systems and Android apps.',
        'C++: very fast programs, such as games.',
      ],
      note: 'HTML & CSS are a little different. They do not give step-by-step orders like a recipe. They describe a page, and the browser draws it.',
      terms: [
        { term: 'Programming language', meaning: 'A set of words and rules for writing code' },
        { term: 'Browser', meaning: 'The program you use to visit web pages, like Chrome or Firefox' },
      ],
    },
    {
      icon: '🎯',
      title: 'Your language: {lang}',
      body: 'In this course you will learn {lang}. Here is how one tiny instruction looks in it. Do not worry about every character yet. You will learn what each part means very soon.',
      code: showEach('Hello!'),
      note: 'The big ideas carry over from one language to the next. Once you know one language well, the next one is much easier to learn.',
    },
  ],
  vocabulary: [
    { target: 'Code', translation: 'Instructions written in a programming language' },
    { target: 'Programmer', translation: 'A person who writes code' },
    { target: 'Programming language', translation: 'A set of words and rules for writing code' },
    { target: 'Browser', translation: 'The program you use to visit web pages' },
    { target: '{lang}', translation: 'The language you chose to learn first' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'What is code?',
      sourcePhrase: '💬 Code',
      options: [
        'A secret password for your phone',
        'The metal case around a computer',
        'A special kind of computer screen',
        'Instructions written in a programming language',
      ],
      answer: 'Instructions written in a programming language',
      explanation:
        'Code is a set of instructions written in a language that people can read and a computer can follow.',
    },
    {
      type: 'word-bank',
      prompt: 'Tap the words in the right order to answer the question.',
      sourcePhrase: 'What is a programmer?',
      tokens: ['writes', 'A', 'code', 'draws', 'person', 'who'],
      answerTokens: ['A', 'person', 'who', 'writes', 'code'],
      explanation: 'A programmer is a person who writes code.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'Every programming language has its own words and',
      sentenceAfter: 'for writing code.',
      options: ['batteries', 'rules', 'screens', 'speakers'],
      answer: 'rules',
      explanation: 'Like English, every programming language has its own words and rules.',
    },
    (langId) => {
      const facts = LANGUAGE_FACTS[langId];
      return {
        type: 'multiple-choice',
        prompt: 'Which sentence about {lang} is true?',
        sourcePhrase: '{lang}',
        options: [facts.lies[0], facts.lies[1], facts.truth, facts.lies[2]],
        answer: facts.truth,
        explanation: facts.explanation,
      };
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 4. Files, folders and extensions                                    */
/* ------------------------------------------------------------------ */

const FILES_FOLDERS_EXTENSIONS = {
  key: 'files-folders-extensions',
  title: 'Files, folders and extensions',
  subtitle: 'Where your code will live',
  tip: 'The ending of a file name tells you what is inside: {ext} means {lang} code.',
  teach: [
    {
      icon: '📄',
      title: 'Files: where information lives',
      body: 'A file is a named piece of information stored on a computer. A photo is a file. A song is a file. A school essay is a file.\nEvery file has a name, like holiday.jpg or notes.txt. The instructions you write for a computer are stored in files, too.',
      terms: [{ term: 'File', meaning: 'A named piece of information stored on a computer' }],
    },
    {
      icon: '🗂️',
      title: 'Folders keep files tidy',
      body: 'Think of a filing cabinet. Each drawer holds the papers about one thing. On a computer, a folder is like a drawer: it holds files, and even other folders. Keeping the files of one project together in one folder helps you find them again.',
      bullets: [
        'A folder called Photos can hold holiday.jpg and birthday.jpg.',
        'A folder called Music can hold song.mp3.',
        'A folder can even hold other folders.',
      ],
      terms: [{ term: 'Folder', meaning: 'A place that holds files and other folders' }],
    },
    {
      icon: '🏷️',
      title: 'Extensions tell the type',
      body: 'Look at the end of a file name. After the last dot there is a short ending. It is called the extension, and it tells you (and the computer) what type of file it is.',
      bullets: [
        'photo.jpg: the extension .jpg means a picture.',
        'song.mp3: the extension .mp3 means music.',
        'notes.txt: the extension .txt means a text file.',
      ],
      terms: [{ term: 'Extension', meaning: 'The ending of a file name, such as .jpg, that shows its type' }],
    },
    {
      icon: '✍️',
      title: 'Your first code file: {file}',
      body: 'A code file is a plain text file: it holds only letters, digits and symbols, with no pictures or fancy styling. Its extension shows which language is inside.\nYou are learning {lang}, so your code files end in {ext}. Your first code file will be called:',
      code: '{file}',
      note: 'Other languages use other endings: .py for Python, .js for JavaScript, .html for HTML, .cs for C#, .java for Java and .cpp for C++.',
      terms: [
        {
          term: 'Plain text',
          meaning: 'Writing made of only letters, digits and symbols, with no pictures or fancy styling',
        },
      ],
    },
  ],
  vocabulary: [
    { target: 'File', translation: 'A named piece of information stored on a computer' },
    { target: 'Folder', translation: 'A place that holds files and other folders' },
    { target: 'Extension', translation: 'The ending of a file name that shows its type' },
    { target: 'Plain text', translation: 'Writing made of only letters, digits and symbols' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'What kind of file is {file}?',
      sourcePhrase: '{file}',
      options: ['A photo from a holiday', 'A file with {lang} code', 'A song to listen to', 'A video you can watch'],
      answer: 'A file with {lang} code',
      explanation: 'The extension {ext} shows that this file holds {lang} code.',
    },
    {
      type: 'match-pairs',
      prompt: 'Match each file name with what is inside it.',
      pairs: [
        { left: 'photo.jpg', right: 'A picture' },
        { left: 'song.mp3', right: 'Music' },
        { left: 'notes.txt', right: 'Plain text' },
        { left: '{file}', right: 'A file with {lang} code' },
      ],
      explanation: 'The extension at the end of the name shows the type of file.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which of these holds files and keeps them tidy?',
      sourcePhrase: '🗂️ Keeping files tidy',
      options: ['An extension', 'A screen', 'A folder', 'A keyboard'],
      answer: 'A folder',
      explanation: 'A folder is like a drawer in a filing cabinet. It holds files, and even other folders.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'The last part of a file name, like {ext}, is called its',
      sentenceAfter: 'and shows the type of file.',
      options: ['folder', 'extension', 'password', 'screen'],
      answer: 'extension',
      explanation: 'The extension comes after the last dot in a file name. It tells you what type of file it is.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 5. Your tools: the code editor and the terminal                     */
/* (the course unlocks VS Code Starter Tasks at level 5, so this one   */
/*  must stay the fifth foundation)                                    */
/* ------------------------------------------------------------------ */

const EDITOR_AND_TERMINAL = {
  key: 'editor-and-terminal',
  title: 'Your tools: editor and terminal',
  subtitle: 'Where you write code and how you start it',
  tip: 'Write in the editor, save the file, then run it.',
  teach: [
    {
      icon: '📝',
      title: 'The code editor: a notebook for code',
      body: 'To write code you need a place to type it. Programmers use a code editor: a program made just for writing code. It is like a notebook that helps you. It colours the words so they are easier to read, and it can warn you when something looks wrong.\nA very popular code editor is Visual Studio Code, called VS Code for short. It is free and works on Windows, Mac and Linux. You can download it from code.visualstudio.com.\nWhen you have written something, you must save it. Saving stores your work in the file, so it does not disappear.',
      terms: [
        { term: 'Code editor', meaning: 'A program made for writing code' },
        { term: 'VS Code', meaning: 'A free, popular code editor' },
        { term: 'Save', meaning: 'Store your work in its file' },
      ],
    },
    {
      icon: '⌨️',
      title: 'The terminal: talking to the computer with words',
      body: 'Usually you click icons and buttons. A terminal is another way to talk to the computer: you type a short instruction as a line of text and press the Enter key, and the computer does it. A typed instruction like this is called a command.\nA terminal shows a blinking cursor where you type. For example, the command echo tells the computer to repeat the words after it:',
      code: 'echo Hello',
      note: 'The computer answers by writing a reply on the screen. On Windows a terminal is often called PowerShell or Command Prompt, and VS Code has one built in.',
      terms: [
        { term: 'Terminal', meaning: 'A window where you type commands' },
        { term: 'Command', meaning: 'A typed instruction you send to the computer' },
      ],
    },
    {
      icon: '▶️',
      title: 'Running a program',
      body: 'Writing instructions is not enough: you also have to start them. Telling the computer to start following the instructions of a program is called running the program.\nFor most languages you run a program by typing a command in the terminal. For web pages (HTML & CSS) you simply open the file in a browser, and the browser draws the page.',
      terms: [{ term: 'Run', meaning: 'Tell the computer to start following a program’s instructions' }],
    },
    {
      icon: '🔁',
      title: 'The programmer’s routine',
      body: 'Almost everything a programmer does follows the same four moves. You will repeat them again and again:',
      bullets: [
        'Write: type your code in the editor.',
        'Save: store it in your file.',
        'Run: tell the computer to follow it.',
        'Look: see what happened, then improve your code.',
      ],
      note: 'LearningHub also offers VS Code Starter Tasks: small projects you can try on your own computer when you feel ready.',
    },
  ],
  vocabulary: [
    { target: 'Code editor', translation: 'A program made for writing code' },
    { target: 'VS Code', translation: 'A free, popular code editor' },
    { target: 'Terminal', translation: 'A window where you type commands' },
    { target: 'Command', translation: 'A typed instruction you send to the computer' },
    { target: 'Run', translation: 'Tell the computer to start following a program' },
  ],
  quiz: [
    {
      type: 'multiple-choice',
      prompt: 'Where do programmers write and change their code?',
      sourcePhrase: '📝 Writing code',
      options: ['In a music player', 'In a code editor', 'In a photo album', 'In a calendar'],
      answer: 'In a code editor',
      explanation: 'A code editor is a program made for writing code. VS Code is a popular, free one.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Which sentence describes the terminal?',
      sourcePhrase: '⌨️ Terminal',
      options: [
        'A game that you play with a mouse and a screen',
        'A folder that is full of old family photos',
        'A window where you type commands for the computer',
        'A special ending at the end of a file name',
      ],
      answer: 'A window where you type commands for the computer',
      explanation: 'In the terminal you type a command, press Enter, and the computer does it.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'To',
      sentenceAfter: 'a program means to tell the computer to start following its instructions.',
      options: ['save', 'run', 'delete', 'rename'],
      answer: 'run',
      explanation: 'Running starts the program. Saving only stores your work in the file.',
    },
    {
      type: 'word-bank',
      prompt: 'Put the four moves in the right order.',
      sourcePhrase: '🔁 The programmer’s routine',
      tokens: ['Run the program', 'Look at the result', 'Buy a new keyboard', 'Write your code', 'Save the file'],
      answerTokens: ['Write your code', 'Save the file', 'Run the program', 'Look at the result'],
      explanation: 'Write, save, run, look. Then you improve your code and go round again.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 6. Running your first program (read and run only)                   */
/* ------------------------------------------------------------------ */

const COMMAND_WORD = {
  python: 'print',
  javascript: 'console.log',
  csharp: 'Console.WriteLine',
  java: 'System.out.println',
  cpp: 'std::cout',
};

const RUNNING_YOUR_FIRST_PROGRAM = {
  key: 'running-your-first-program',
  title: 'Running your first program',
  subtitle: 'Read it, run it, see what it does',
  tip: 'The output is what a program shows you after you run it.',
  teach: [
    {
      icon: '👀',
      title: 'Your first program',
      body: 'Time to meet a real program! This tiny one is the traditional first program of every programmer. It shows the message Hello, World! on the screen. Here it is in {lang}, ready to live in your file {file}.\nJust read it for now. You do not have to understand every line yet.',
      code: HELLO_PROGRAM,
      note: 'Some languages need a few extra lines around the important one. Others need none. Both are normal.',
      terms: [{ term: 'Hello, World!', meaning: 'The traditional first message every new programmer shows' }],
    },
    {
      icon: '🔦',
      title: 'The line that does the work',
      body: 'One line of your program makes the message appear. It is the line shown on this card.\nThe message itself is Hello, World! It sits inside quotation marks, so the computer knows exactly where the message starts and ends. (In HTML & CSS it sits between tags instead.)\nShowing a message on the screen is called printing, even though no paper is involved.',
      code: showEach('Hello, World!'),
      terms: [{ term: 'Print', meaning: 'Show text on the screen' }],
    },
    {
      icon: '▶️',
      title: 'Running your program',
      body: 'Now tell the computer to follow the instructions. Most languages use a command that you type in the terminal. Web pages are simply opened in a browser.\nC#, Java and C++ first compile your code: they translate it into a form the computer can follow directly. The command does this for you. Python and JavaScript start following your instructions straight away.\nFor {lang} you do this:',
      code: '{runCmd}',
      note: 'For web pages only: Live Server is a free VS Code add-on that opens your page for you and refreshes it every time you save.',
      terms: [{ term: 'Compile', meaning: 'Translate code into a form the computer can follow directly' }],
    },
    {
      icon: '📣',
      title: 'The output',
      body: 'When the program runs, the computer follows each instruction. Whatever the program shows you is called its output. The output of your first program is:',
      code: 'Hello, World!',
      note: 'In a browser (HTML & CSS) the message appears as a big heading on the page, not as plain text in the terminal.',
      terms: [{ term: 'Output', meaning: 'Whatever a program shows you when it runs' }],
    },
  ],
  vocabulary: [
    { target: 'Output', translation: 'Whatever a program shows you when it runs' },
    { target: 'Print', translation: 'Show text on the screen' },
    { target: 'Compile', translation: 'Translate code into a form the computer can follow' },
    { target: 'Hello, World!', translation: 'The traditional first message of every new programmer' },
  ],
  quiz: [
    (langId) => {
      const markup = langId === 'html-css';
      const answer = markup ? 'A big heading that says Good morning!' : 'Good morning!';
      return {
        type: 'multiple-choice',
        prompt: 'What will this program show when it runs?',
        sourcePhrase: SHOW[langId]('Good morning!'),
        options: markup
          ? ['Hello, World! in small print', 'The letters h1 on the page', answer, 'Nothing at all is shown on the page']
          : ['Hello, World!', COMMAND_WORD[langId], answer, 'Nothing is shown'],
        answer,
        explanation: markup
          ? 'The browser draws the text between the tags as a big heading.'
          : 'The message between the quotation marks is shown exactly as it is written.',
      };
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'The message that appears when a program runs is called the',
      sentenceAfter: 'of the program.',
      options: ['extension', 'folder', 'editor', 'output'],
      answer: 'output',
      explanation: 'Whatever a program shows you when it runs is its output.',
    },
    (langId, vars) => {
      const wrong = Object.values(RUN_COMMANDS).filter((command) => command !== vars.runCmd);
      return {
        type: 'multiple-choice',
        prompt: 'How do you run your first {lang} program?',
        sourcePhrase: '▶️ {file}',
        options: [wrong[0], vars.runCmd, wrong[1], wrong[2]],
        answer: vars.runCmd,
        explanation: 'For {lang} you run it like this: {runCmd}. The other options belong to other languages.',
      };
    },
    {
      type: 'word-bank',
      prompt: 'Tap the words in the right order to answer the question.',
      sourcePhrase: 'What does “print” mean in programming?',
      tokens: ['screen', 'Show', 'paper', 'text', 'on', 'the'],
      answerTokens: ['Show', 'text', 'on', 'the', 'screen'],
      explanation: 'To print means to show text on the screen. Nothing comes out of a paper printer.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 7. Syntax, errors and bugs                                          */
/* ------------------------------------------------------------------ */

const SYNTAX_ERRORS_AND_BUGS = {
  key: 'syntax-errors-and-bugs',
  title: 'Syntax, errors and bugs',
  subtitle: 'Everyone makes mistakes. Here is how to fix them',
  tip: 'An error message is a helper, not a telling-off.',
  teach: [
    {
      icon: '📏',
      title: 'Syntax: the grammar of code',
      body: 'English has grammar rules. “Cat the sat” is wrong, even though every word is real. Code has grammar rules too, and a computer is far stricter than any teacher. The rules for how code must be written are called syntax.\nIf a quotation mark, a bracket or a comma is missing or in the wrong place, the computer cannot read your instruction.',
      terms: [{ term: 'Syntax', meaning: 'The rules for how code must be written' }],
    },
    {
      icon: '🔍',
      title: 'Small slips break programs',
      body: 'Even experts make tiny slips. The code on this card is our message line with one slip in it. Can you spot it? You will check your answer in a moment.\nOther typical slips are a misspelled word, like printt instead of print, or the wrong capital letter, like Print instead of print.',
      code: BROKEN_LINE,
      note: 'In HTML a closing tag has a slash, like </h1>. HTML is forgiving: a browser still tries to show the page, but it may look strange.',
      terms: [
        {
          term: 'Case-sensitive',
          meaning: 'Treating capital and small letters as different. In most languages Print and print are two different words.',
        },
      ],
    },
    {
      icon: '🚨',
      title: 'Error messages are helpers',
      body: 'When the computer cannot follow an instruction, it shows an error message. It is not a telling-off! It is a note that says what went wrong, and often on which line.\nRead it slowly. Look for the line number and for words like “missing” or “unexpected”. They point you towards the slip.',
      note: 'Web pages are different: a browser rarely shows error messages. It draws what it can, so check the page with your own eyes.',
      terms: [{ term: 'Error message', meaning: 'A note from the computer that says what went wrong' }],
    },
    {
      icon: '🐛',
      title: 'Bugs and debugging',
      body: 'A mistake in a program is called a bug. Finding and fixing bugs is called debugging. Every programmer does it every day, even the very best ones.',
      bullets: [
        'Read the error message first.',
        'Change one thing at a time.',
        'Run the program again after every change.',
        'Ask yourself: what did I expect, and what happened instead?',
      ],
      note: 'Fun fact: in 1947 engineers found a real moth stuck inside an early computer. They taped it into their logbook!',
      terms: [
        { term: 'Bug', meaning: 'A mistake in a program' },
        { term: 'Debugging', meaning: 'Finding and fixing bugs' },
      ],
    },
  ],
  vocabulary: [
    { target: 'Syntax', translation: 'The rules for how code must be written' },
    { target: 'Error message', translation: 'A note from the computer that says what went wrong' },
    { target: 'Bug', translation: 'A mistake in a program' },
    { target: 'Debugging', translation: 'Finding and fixing bugs' },
    { target: 'Case-sensitive', translation: 'Treating capital and small letters as different' },
  ],
  quiz: [
    (langId) => {
      const markup = langId === 'html-css';
      const answer = markup ? 'The closing tag is missing its slash' : 'The closing quotation mark is missing';
      return {
        type: 'multiple-choice',
        prompt: 'This line has a slip. What is wrong?',
        sourcePhrase: BROKEN_LINE[langId],
        options: markup
          ? ['The word “Hello” is spelled wrong', answer, 'The line needs a quotation mark', 'There are too many words']
          : ['The word “Hello” is spelled wrong', 'The brackets are the wrong way round', answer, 'There are too many words'],
        answer,
        explanation: markup
          ? `A closing tag needs a slash. The fixed line is ${SHOW[langId]('Hello, World!')}`
          : `Every opening quotation mark needs a closing one. The fixed line is ${SHOW[langId]('Hello, World!')}`,
      };
    },
    {
      type: 'word-bank',
      prompt: 'Put the debugging moves in the right order.',
      sourcePhrase: '🐛 Fixing a bug',
      tokens: ['Run it again', 'Fix one thing', 'Delete everything', 'Read the error message'],
      answerTokens: ['Read the error message', 'Fix one thing', 'Run it again'],
      explanation:
        'Read the message first, change one thing at a time, then run the program again to see whether it helped.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'A mistake in a program is called a',
      sentenceAfter: 'and fixing it is called debugging.',
      options: ['file', 'bug', 'folder', 'tag'],
      answer: 'bug',
      explanation: 'A bug is a mistake in a program. Debugging means finding and fixing bugs.',
    },
    {
      type: 'multiple-choice',
      prompt: 'In most programming languages, are print and Print the same word?',
      sourcePhrase: '🔠 print or Print?',
      options: [
        'No: they are different words, because capital letters count',
        'Yes: capital letters are ignored by the computer',
        'Yes, but only when the word is very short',
        'No, but only when the word sits inside quotes',
      ],
      answer: 'No: they are different words, because capital letters count',
      explanation:
        'Most languages are case-sensitive: capital and small letters count as different letters, so print and Print are not the same word.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 8. Kinds of data: text, numbers and true/false                      */
/* ------------------------------------------------------------------ */

const KINDS_OF_DATA = {
  key: 'kinds-of-data',
  title: 'Kinds of data',
  subtitle: 'Text, numbers and true/false',
  tip: 'Quotation marks turn 5 (a number) into "5" (text).',
  teach: [
    {
      icon: '🧺',
      title: 'Data: what programs work with',
      body: 'Programs work with information: names, scores, prices, ages and messages. All this information is called data. One piece of data, like the name “Sam” or the number 12, is called a value.\nA computer sorts values into kinds, because it treats each kind differently. You can add two numbers, but what would it mean to add two names? The first three kinds you will meet are text, numbers and true/false.',
      terms: [
        { term: 'Data', meaning: 'The information a program works with' },
        { term: 'Value', meaning: 'One piece of data, like “Sam” or 12' },
      ],
    },
    {
      icon: '🔤',
      title: 'Text',
      body: 'Text is made of letters, words and symbols. Programmers call a piece of text a string, like letters threaded on a string of beads. In most languages you put quotation marks around a string, so the computer can see where the text starts and ends.',
      code: perLanguage((id) =>
        id === 'html-css'
          ? lines('<p>Hello</p>', '<p>My name is Sam</p>')
          : lines('"Hello"', '"My name is Sam"'),
      ),
      note: 'In HTML & CSS the text sits between tags instead of inside quotation marks.',
      terms: [{ term: 'String', meaning: 'A piece of text' }],
    },
    {
      icon: '🔢',
      title: 'Numbers',
      body: 'Numbers are for counting and measuring: scores, prices, ages. You write a number WITHOUT quotation marks. Whole numbers like 5 and numbers with a decimal point like 3.14 are both numbers.\nBeware: “5” inside quotation marks is text, not a number. It is just the character 5, like a letter. A computer can do sums with the number 5, but it treats the text “5” like any other word.',
      code: perLanguage((id) =>
        id === 'html-css' ? lines('font-size: 20px;', 'line-height: 1.5;') : lines('5', '3.14', '"5"'),
      ),
      note: 'In HTML & CSS, numbers set sizes and spacing. In font-size: 20px; the number is 20, and px means pixels, the tiny dots on your screen.',
      terms: [{ term: 'Number', meaning: 'A value you can count or measure with' }],
    },
    {
      icon: '💡',
      title: 'True or false',
      body: 'Sometimes a program needs a yes-or-no answer. Is the light on? Is the player alive? Has the user logged in? For this there is a special kind of value that can only be true or false. It is called a boolean, named after the mathematician George Boole.\nA boolean is like a light switch: it is either on (true) or off (false).',
      code: perLanguage((id) =>
        id === 'html-css'
          ? lines('<input type="checkbox" checked>', '<input type="checkbox">')
          : lines(TRUE_WORD(id), id === 'python' ? 'False' : 'false'),
      ),
      note: 'Python writes True and False with a capital first letter. Most other languages use all small letters. In HTML, the word checked switches a checkbox on.',
      terms: [{ term: 'Boolean', meaning: 'A value that is only true or false' }],
    },
  ],
  vocabulary: [
    { target: 'Data', translation: 'The information a program works with' },
    { target: 'Value', translation: 'One piece of data, like “Sam” or 12' },
    { target: 'String', translation: 'A piece of text' },
    { target: 'Number', translation: 'A value you can count or measure with' },
    { target: 'Boolean', translation: 'A value that is only true or false' },
  ],
  quiz: [
    (langId) =>
      langId === 'html-css'
        ? {
            type: 'multiple-choice',
            prompt: 'Which part of this line is the text people will read?',
            sourcePhrase: '<p>Hello</p>',
            options: ['<p>', '</p>', 'Hello'],
            answer: 'Hello',
            explanation:
              'The words between the tags are the text. The tags only tell the browser what to do with the text.',
          }
        : {
            type: 'multiple-choice',
            prompt: 'Which of these is a string, a piece of text?',
            sourcePhrase: '🔤 Which one is text?',
            options: ['42', '3.14', '"Sam"', TRUE_WORD(langId)],
            answer: '"Sam"',
            explanation: `Quotation marks make "Sam" a string. 42 and 3.14 are numbers, and ${TRUE_WORD(langId)} is a true/false value.`,
          },
    (langId) =>
      langId === 'html-css'
        ? {
            type: 'multiple-choice',
            prompt: 'Which part of this line is the number?',
            sourcePhrase: 'font-size: 20px;',
            options: ['20', 'font-size', 'px'],
            answer: '20',
            explanation: 'The number is 20. The px after it tells you what the number counts: pixels, the tiny dots on your screen.',
          }
        : {
            type: 'multiple-choice',
            prompt: 'What is the difference between 5 and "5"?',
            sourcePhrase: '5  or  "5"',
            options: [
              'There is no difference',
              '5 is a number, but "5" is text',
              '5 is text, but "5" is a number',
              'Both are true/false values',
            ],
            answer: '5 is a number, but "5" is text',
            explanation:
              'Without quotation marks, 5 is a number you can count with. With quotation marks, "5" is only the character 5, which makes it text.',
          },
    (langId) =>
      langId === 'html-css'
        ? {
            type: 'match-pairs',
            prompt: 'Match each line with its kind of value.',
            pairs: [
              { left: '<p>Hello</p>', right: 'Text on the page' },
              { left: 'font-size: 20px;', right: 'A size made of a whole number' },
              { left: 'line-height: 1.5;', right: 'A number with a decimal point' },
              { left: '<input type="checkbox" checked>', right: 'A yes/no choice that is switched on' },
            ],
            explanation: 'Text sits between tags, numbers are written plainly, and a checked box means yes.',
          }
        : {
            type: 'match-pairs',
            prompt: 'Match each value with its kind.',
            pairs: [
              { left: '"Hello"', right: 'Text (a string)' },
              { left: '"5"', right: 'Text that only looks like a number' },
              { left: '5', right: 'A number' },
              { left: TRUE_WORD(langId), right: 'A true/false value (a boolean)' },
            ],
            explanation: 'Quotation marks make text. Numbers have none. True and false are a kind of their own.',
          },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'A value that is only ever true or false is called a',
      sentenceAfter: 'value.',
      options: ['string', 'number', 'boolean', 'folder'],
      answer: 'boolean',
      explanation: 'A boolean is like a light switch: it is either on (true) or off (false).',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 9. Thinking like a programmer                                       */
/* ------------------------------------------------------------------ */

const THINKING_LIKE_A_PROGRAMMER = {
  key: 'thinking-like-a-programmer',
  title: 'Thinking like a programmer',
  subtitle: 'Break it down, repeat, decide and test',
  tip: 'Small steps beat one giant leap: break the problem down first.',
  teach: [
    {
      icon: '🧩',
      title: 'Break big problems into small steps',
      body: 'Programmers never solve a huge problem in one go. They break it down into small steps, and then break those steps into even smaller ones, until every step is easy.\n“Make a sandwich” sounds simple, but a robot needs it broken down like this:',
      bullets: [
        'Get two slices of bread.',
        'Spread butter on one slice.',
        'Put cheese on the buttered slice.',
        'Put the second slice on top.',
      ],
      terms: [{ term: 'Break down', meaning: 'Split a big problem into small steps' }],
    },
    {
      icon: '🔁',
      title: 'Repeat: do it again and again',
      body: 'Some jobs need the same steps many times. Washing 30 plates? You do not write 30 separate sets of instructions. You write the steps once and say “repeat this for every plate”.\nA way to repeat steps is called a loop. Computers love loops, because they never get bored or tired.',
      code: lines('repeat for every plate:', '  wash the plate', '  dry the plate'),
      note: 'This is plain English, not real code. Real loops look different in every language, and you will write some soon.',
      terms: [{ term: 'Loop', meaning: 'A way to repeat steps again and again' }],
    },
    {
      icon: '🔀',
      title: 'Decide: if this, then that',
      body: 'Programs often need to choose. “If it is raining, take an umbrella. Otherwise, wear sunglasses.” The program checks something (is it raining?) and then picks one path.\nThe check has only two possible answers: true or false. That is a boolean, from the last lesson! In code, this kind of choice is called if / else.',
      code: lines('if it is raining:', '  take an umbrella', 'otherwise:', '  wear sunglasses'),
      note: 'Again, this is plain English, not real code.',
      terms: [{ term: 'If / else', meaning: 'A way to choose between two paths' }],
    },
    {
      icon: '🧪',
      title: 'Test your idea',
      body: 'Do not trust a plan just because it sounds right. Try it out first and check the result. To test something means to try it and see whether it really works.',
      bullets: [
        'Try your plan on a small example first.',
        'Compare the result with what you expected.',
        'If they differ, find the step that went wrong and fix it.',
      ],
      terms: [{ term: 'Test', meaning: 'Try something to see whether it really works' }],
    },
  ],
  vocabulary: [
    { target: 'Break down', translation: 'Split a big problem into small steps' },
    { target: 'Loop', translation: 'A way to repeat steps again and again' },
    { target: 'If / else', translation: 'A way to choose between two paths' },
    { target: 'Test', translation: 'Try something to see whether it really works' },
  ],
  quiz: [
    {
      type: 'match-pairs',
      prompt: 'Match each situation with the idea that fits it.',
      pairs: [
        { left: 'Wash 30 plates', right: 'Repeat (loop)' },
        { left: 'Umbrella if it rains, sunglasses if not', right: 'Decide (if / else)' },
        { left: 'Cut a huge job into small jobs', right: 'Break down' },
        { left: 'Try your plan on a small example', right: 'Test' },
      ],
      explanation: 'Repeat, decide, break down and test are the four big ideas of every programmer.',
    },
    {
      type: 'multiple-choice',
      prompt: 'Your room is very messy. What is the best first step?',
      sourcePhrase: '🧹 A very messy room',
      options: [
        'Tidy everything at the same time',
        'Break the job into small parts: books, clothes, toys',
        'Pick things up at random and hope for the best',
        'Wait for the mess to tidy itself',
      ],
      answer: 'Break the job into small parts: books, clothes, toys',
      explanation: 'Break a big job down into small, easy parts. Then do them one by one.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'If it is raining, take an umbrella.',
      sentenceAfter: 'wear sunglasses.',
      options: ['Forever', 'Yesterday', 'Otherwise', 'Louder'],
      answer: 'Otherwise',
      explanation: 'If / else gives two paths: one for when the check is true, and “otherwise” for when it is false.',
    },
    {
      type: 'multiple-choice',
      prompt: 'How can you find out whether your plan really works?',
      sourcePhrase: '🧪 Testing a plan',
      options: [
        'Read it once and hope it is right',
        'Make the plan much longer',
        'Ask a friend to guess the result',
        'Try it on a small example and check the result',
      ],
      answer: 'Try it on a small example and check the result',
      explanation: 'Testing means trying your plan on a small example and comparing the result with what you expected.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 10. Comments and readable code (and a short recap)                  */
/* ------------------------------------------------------------------ */

const COMMENT_RULE = {
  python: 'In {lang} a comment starts with #. The computer ignores everything after it on that line.',
  javascript: 'In {lang} a comment starts with //. The computer ignores everything after it on that line.',
  'html-css': 'In {lang} a comment starts with <!-- and ends with -->. The browser does not show it on the page.',
  csharp: 'In {lang} a comment starts with //. The computer ignores everything after it on that line.',
  java: 'In {lang} a comment starts with //. The computer ignores everything after it on that line.',
  cpp: 'In {lang} a comment starts with //. The computer ignores everything after it on that line.',
};

const COMMENTS_AND_READABLE_CODE = {
  key: 'comments-and-readable-code',
  title: 'Comments and readable code',
  subtitle: 'Notes for humans, and a look back at what you know',
  tip: 'Code is read far more often than it is written, so leave notes for your future self.',
  teach: [
    {
      icon: '🗒️',
      title: 'Comments: notes for humans',
      body: 'Sometimes you want to leave a note inside your code, for example to explain what a part does. A note that the computer ignores is called a comment. Comments are for humans only, and every language has its own way to mark one.\nIn {lang}, a comment above our message line looks like this:',
      code: perLanguage((id) => lines(COMMENT_LINE[id], SHOW[id]('Hello, World!'))),
      note: 'The computer skips the comment completely. The program does exactly the same with or without it.',
      terms: [{ term: 'Comment', meaning: 'A note in code that the computer ignores' }],
    },
    {
      icon: '🧹',
      title: 'Write code that people can read',
      body: 'Code is read far more often than it is written, and the reader is often you, weeks later. So make it easy to read:',
      bullets: [
        'Put one instruction on each line.',
        'Leave a blank line between parts that belong together.',
        'Indent: push a line a little to the right with spaces, to show that it belongs inside the line above.',
        'Add a short comment when something is not obvious.',
      ],
      terms: [
        { term: 'Indent', meaning: 'Push a line to the right with spaces' },
        { term: 'Readable code', meaning: 'Code that is easy for people to understand' },
      ],
    },
    {
      icon: '🎓',
      title: 'What you know now',
      body: 'Look how far you have come! Here is what you know now:',
      bullets: [
        'A computer follows instructions. A program is a list of them, in the right order.',
        'Code is written in a programming language. You are learning {lang}.',
        'Your code lives in a file. Yours ends in {ext}, like {file}.',
        'You write in a code editor, save the file, and run it. For {lang}: {runCmd}',
        'Output shows what happened. Error messages and bugs are normal: fix them one step at a time.',
        'Values come in kinds: text, numbers and true/false.',
      ],
      note: 'Next you will write your first real lines of {lang}. Go slowly, run your code often, and be kind to yourself when a bug shows up.',
    },
  ],
  vocabulary: [
    { target: 'Comment', translation: 'A note in code that the computer ignores' },
    { target: 'Indent', translation: 'Push a line to the right with spaces' },
    { target: 'Readable code', translation: 'Code that is easy for people to understand' },
  ],
  quiz: [
    (langId) => ({
      type: 'multiple-choice',
      prompt: 'Which line is a comment in {lang}?',
      sourcePhrase: '🗒️ Spot the comment',
      options: [
        SHOW[langId]('Hello, World!'),
        langId === 'python' || langId === 'html-css' ? '// Show a greeting' : '# Show a greeting',
        COMMENT_LINE[langId],
        'Show a greeting',
      ],
      answer: COMMENT_LINE[langId],
      explanation: COMMENT_RULE[langId],
    }),
    {
      type: 'multiple-choice',
      prompt: 'Why do programmers write comments?',
      sourcePhrase: '🗒️ Comments',
      options: [
        'To make the program run much faster than before',
        'To change the colour of the whole screen',
        'To give the computer a new instruction to follow',
        'To leave notes that help people understand the code',
      ],
      answer: 'To leave notes that help people understand the code',
      explanation: 'Comments are notes for humans. The computer ignores them.',
    },
    {
      type: 'fill-blank',
      prompt: 'Choose the missing word.',
      sentenceBefore: 'A',
      sentenceAfter: 'is a note for humans, so the computer ignores it.',
      options: ['command', 'bug', 'comment', 'file'],
      answer: 'comment',
      explanation: 'A comment is a note inside your code that only people read.',
    },
    (langId, vars) => {
      const run = langId === 'html-css' ? 'Open the file in a browser' : `Run it: ${vars.runCmd}`;
      return {
        type: 'word-bank',
        prompt: 'Put your routine for {lang} in the right order.',
        sourcePhrase: '🔁 Write, save, run, look',
        tokens: [
          'Look at the result',
          run,
          'Switch off the computer',
          'Write your code in the editor',
          'Save the file as {file}',
        ],
        answerTokens: ['Write your code in the editor', 'Save the file as {file}', run, 'Look at the result'],
        explanation: 'Write your code, save it as {file}, run it, then look at the result. Repeat until it works!',
      };
    },
  ],
};

// Options are shown in the order they are written, so each right answer is moved to a chosen slot.
// One row per foundation, one column per quiz item (slots of word-bank and match items are unused).
const ANSWER_SLOTS = [
  [2, 1, 0, 3],
  [1, 2, 3, 0],
  [3, 0, 1, 2],
  [0, 3, 2, 1],
  [2, 0, 3, 1],
  [3, 1, 0, 2],
  [1, 0, 2, 3],
  [0, 3, 2, 1],
  [1, 2, 0, 3],
  [1, 2, 0, 3],
];

function placeAnswer(exercise, slot) {
  const options = exercise?.options;
  if (!Array.isArray(options)) return exercise;
  const rest = options.filter((option) => option !== exercise.answer);
  if (rest.length === options.length) return exercise;
  rest.splice(slot % options.length, 0, exercise.answer);
  return { ...exercise, options: rest };
}

function spreadAnswers(spec, specIndex) {
  const quiz = spec.quiz.map((item, itemIndex) => {
    const slot = ANSWER_SLOTS[specIndex]?.[itemIndex] ?? 0;
    return (langId, vars) => placeAnswer(typeof item === 'function' ? item(langId, vars) : item, slot);
  });
  return { ...spec, quiz };
}

export const CODE_FOUNDATIONS = Object.freeze(
  [
    WHAT_IS_A_COMPUTER,
    WHAT_IS_A_PROGRAM,
    WHAT_IS_CODE,
    FILES_FOLDERS_EXTENSIONS,
    EDITOR_AND_TERMINAL,
    RUNNING_YOUR_FIRST_PROGRAM,
    SYNTAX_ERRORS_AND_BUGS,
    KINDS_OF_DATA,
    THINKING_LIKE_A_PROGRAMMER,
    COMMENTS_AND_READABLE_CODE,
  ].map(spreadAnswers),
);

// Legacy level numbers in teaching order, so that no concept is used before it is taught.
// Moves: 28 (map/filter/reduce) before the levels whose samples call them; 29 + 23 (text parsing,
// JSON) before the levels that parse text; 26 (sets) + 42 (Big-O) before the sorting/search levels
// that quote complexity; 36 (validation) + 37 (pure functions) before 24, which throws/asserts on
// them; 25 after 32 + 37 + 38 because it builds on them; 40 after 57 (state machines/reducers);
// 71 + 72 before 69, and 69 before 70, because security needs HTTP + databases and crypto needs both.
export const CODE_LEVEL_ORDER = Object.freeze([
  // Output, variables, types, decisions, loops, collections, functions, dictionaries, text
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
  // Higher-order functions, patterns, classes, text parsing, JSON, debugging, first capstone
  28, 17, 18, 29, 23, 19, 20,
  // Sets, Big-O, sorting, stacks/queues, recursion, comparators, validation, regex
  26, 42, 21, 27, 22, 34, 36, 30,
  // Testing, pure functions, encapsulation, async, grand capstone
  24, 37, 32, 35, 38, 25,
  // Bitwise, data structures, graphs, dynamic programming, closures, patterns, state machines
  41, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57,
  // Game-engine capstone, concurrency, memory, hashing, advanced algorithms, parsers
  40, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68,
  // HTTP, databases, security, cryptography
  71, 72, 69, 70,
  // Bit tricks, grids, property tests, DAGs, caches, reactivity, optimization, grandmaster synthesis
  73, 74, 75, 76, 77, 78, 79, 80,
]);

export const CODE_DROPPED_LEVELS = Object.freeze({
  31: 'duplicate of legacy level 18 because it teaches the same Player class and constructor example',
  33: 'duplicate of legacy level 22 because it repeats the same factorial and sum-to base-case examples',
  39: 'duplicate of legacy levels 42 and 49 because it only combines Big-O lookups with memoization',
});
