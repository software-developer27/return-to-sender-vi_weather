// The voice that reads aloud. Only voices that work on the device itself: some others send the text over the internet, and my words stay here.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useApp } from '../state/app';

const language = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-');

/** English voices of this device, British ones first. */
export function ownVoices(): SpeechSynthesisVoice[] {
  if (!('speechSynthesis' in window)) return [];
  const first = (v: SpeechSynthesisVoice) => (language(v).startsWith('en-gb') ? 0 : 1);
  return speechSynthesis.getVoices().filter((v) => v.localService === true && /^en(-|$)/.test(language(v)))
    .sort((a, b) => first(a) - first(b) || Number(b.default) - Number(a.default) || a.name.localeCompare(b.name));
}

export function useVoices(): SpeechSynthesisVoice[] {
  const [list, setList] = useState(ownVoices);
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const on = () => setList(ownVoices());
    on(); // some browsers find their voices only after the first look
    speechSynthesis.addEventListener('voiceschanged', on);
    return () => speechSynthesis.removeEventListener('voiceschanged', on);
  }, []);
  return list;
}

/** Reads a sentence, a little slower than normal. onEnd is also called if it could not be read. */
export function speak(voice: SpeechSynthesisVoice, text: string, onEnd?: () => void) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice; u.lang = voice.lang; u.rate = 0.9;
  if (onEnd) { let done = false; const end = () => { if (!done) { done = true; onEnd(); } }; u.onend = end; u.onerror = end; }
  speechSynthesis.speak(u);
}
export const hush = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };

/** The voice I have chosen, or the first one that fits. null = the words stand in large letters. */
export function useVoice(): { voice: SpeechSynthesisVoice | null; voices: SpeechSynthesisVoice[]; say: (text: string, onEnd?: () => void) => void } {
  const { store } = useApp();
  const voices = useVoices(), { voice: chosen, readAloud } = store.settings;
  const voice = readAloud ? voices.find((v) => v.voiceURI === chosen) ?? voices[0] ?? null : null;
  useEffect(() => hush, []); // nothing goes on talking when the page is left
  const say = useCallback((text: string, onEnd?: () => void) => { if (voice) speak(voice, text, onEnd); }, [voice]);
  return useMemo(() => ({ voice, voices, say }), [voice, voices, say]);
}
