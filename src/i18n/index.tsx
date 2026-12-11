import { getLocales } from 'expo-localization';
import Storage from 'expo-sqlite/kv-store';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { en, type Strings } from './en';
import { si } from './si';
import { ta } from './ta';

export type Lang = 'en' | 'si' | 'ta';

export const LANGS: { code: Lang; short: string }[] = [
  { code: 'en', short: 'EN' },
  { code: 'si', short: 'සිං' },
  { code: 'ta', short: 'த' },
];

const DICTS: Record<Lang, Strings> = { en, si, ta };
const KEY = 'language';

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'si' || v === 'ta';

/** The saved choice, or the phone's language if it is Sinhala or Tamil, otherwise English. */
function initialLang(): Lang {
  const saved = Storage.getItemSync(KEY);
  if (isLang(saved)) return saved;
  const phone = getLocales()[0]?.languageCode;
  return isLang(phone) ? phone : 'en';
}

type LanguageContext = { lang: Lang; setLang: (l: Lang) => void; t: Strings };

const Ctx = createContext<LanguageContext>({ lang: 'en', setLang: () => {}, t: en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = (l: Lang) => {
    Storage.setItemSync(KEY, l);
    setLangState(l);
  };

  return <Ctx.Provider value={{ lang, setLang, t: DICTS[lang] }}>{children}</Ctx.Provider>;
}

/** Current language, a setter, and `t`: all the app's text in that language. */
export const useLanguage = () => useContext(Ctx);
