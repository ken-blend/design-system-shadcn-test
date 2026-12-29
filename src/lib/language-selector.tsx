// Stand-in for the docs site's language selector, so the shadcn RTL examples
// run here. It resolves a translation set for a language and returns its text
// direction plus its strings.
export type TranslationSet = {
  dir: "ltr" | "rtl"
  values: Record<string, string>
}

export type Translations = Record<string, TranslationSet>

export function useTranslation(translations: Translations, lang: string) {
  const entry = translations[lang] ?? translations.en
  return { dir: entry.dir, t: entry.values }
}
