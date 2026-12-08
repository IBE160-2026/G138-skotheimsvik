/**
 * "Learn it first" teach cards. Every level starts with one of these, so a learner meets the idea
 * before being asked about it. A card can hold text, bullet points, a code block, a glossary,
 * phrases to listen to, a chess diagram or Morse patterns; whatever a card does not have is skipped.
 */
import { el } from './dom.js';
import { buildMorseEntries } from './morse-ui.js';

const SPEECH_LOCALES = Object.freeze({
  en: 'en-GB',
  no: 'nb-NO',
  fr: 'fr-FR',
  es: 'es-ES',
  de: 'de-DE',
  it: 'it-IT',
  pt: 'pt-PT',
  sv: 'sv-SE',
  da: 'da-DK',
  nl: 'nl-NL',
  pl: 'pl-PL',
  ar: 'ar-SA',
});

export function canSpeak() {
  return (
    typeof globalThis.speechSynthesis !== 'undefined' &&
    typeof globalThis.SpeechSynthesisUtterance !== 'undefined'
  );
}

/** Reads `text` aloud in the language `langId` (one of the Language Learning ids). */
export function speakText(text, langId) {
  if (!canSpeak() || !text) return false;
  try {
    const synth = globalThis.speechSynthesis;
    synth.cancel();
    const utterance = new globalThis.SpeechSynthesisUtterance(String(text));
    utterance.lang = SPEECH_LOCALES[langId] ?? langId ?? 'en-GB';
    utterance.rate = 0.9;
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function speechLocale(langId) {
  return SPEECH_LOCALES[langId] ?? null;
}

export function stopSpeaking() {
  if (!canSpeak()) return;
  try {
    globalThis.speechSynthesis.cancel();
  } catch {
    /* nothing is speaking */
  }
}

/** A 🔊 button that reads `text` aloud (null when the browser has no speech synthesis). */
export function buildSpeakButton(text, langId, { label = null } = {}) {
  if (!canSpeak()) return null;
  return el('button', {
    type: 'button',
    class: 'ghost small lp-speak-btn',
    'aria-label': `Hear “${text}”`,
    title: 'Listen',
    text: label ? `🔊 ${label}` : '🔊',
    onClick: () => speakText(text, langId),
  });
}

function paragraphs(text) {
  return String(text)
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => el('p', { class: 'lp-teach-text', text: part }));
}

function buildPhrases(phrases) {
  return el(
    'ul',
    { class: 'lp-teach-phrases' },
    phrases.map((phrase) =>
      el('li', { class: 'lp-teach-phrase' }, [
        phrase.icon ? el('span', { class: 'lp-teach-phrase-icon', 'aria-hidden': 'true', text: phrase.icon }) : null,
        el('div', { class: 'lp-teach-phrase-text' }, [
          el('strong', { lang: speechLocale(phrase.lang) ?? undefined, text: phrase.target }),
          el('span', { class: 'muted', text: phrase.translation }),
        ]),
        buildSpeakButton(phrase.target, phrase.lang),
      ]),
    ),
  );
}

function buildTerms(terms) {
  return el(
    'dl',
    { class: 'lp-teach-terms' },
    terms.flatMap((item) => [
      el('dt', { text: item.term }),
      el('dd', { text: item.meaning }),
    ]),
  );
}

function buildCard(card, { morseSession = null, renderBoard = null }) {
  return el(
    'article',
    { class: 'lp-teach-card' },
    [
      card.icon || card.title
        ? el('header', { class: 'lp-teach-card-head' }, [
            card.icon ? el('span', { class: 'lp-teach-icon', 'aria-hidden': 'true', text: card.icon }) : null,
            card.title ? el('h3', { class: 'lp-teach-title', text: card.title }) : null,
          ])
        : null,
      card.body ? paragraphs(card.body) : null,
      card.morse?.length && morseSession ? buildMorseEntries(card.morse, morseSession) : null,
      card.board && renderBoard ? renderBoard(card.board, card.highlight ?? []) : null,
      card.phrases?.length ? buildPhrases(card.phrases) : null,
      card.terms?.length ? buildTerms(card.terms) : null,
      card.bullets?.length
        ? el(
            'ul',
            { class: 'lp-teach-bullets' },
            card.bullets.map((bullet) => el('li', { text: bullet })),
          )
        : null,
      card.code ? el('pre', { class: 'lp-teach-code' }, [el('code', { text: card.code })]) : null,
      card.note ? el('p', { class: 'muted small lp-teach-note', text: card.note }) : null,
    ].flat(),
  );
}

/**
 * @param {{ cards: object[] }} step a `teach` exercise
 * @param {{ morseSession?: object|null, renderBoard?: ((board: object, highlight: string[]) => Node)|null }} context
 */
export function buildTeachBody(step, context = {}) {
  return el(
    'div',
    { class: 'lp-exercise-body lp-teach-body' },
    (step.cards ?? []).map((card) => buildCard(card, context)),
  );
}
