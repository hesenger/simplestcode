/** The pages of the app exist in the languages of the app. English keeps the address used by the App Store. */
export const LANGUAGES = {
  en: { label: "English", tag: "en", prefix: "", name: "Sail Weather" },
  pt: { label: "Português", tag: "pt-BR", prefix: "/pt", name: "Vela e Tempo" },
  es: { label: "Español", tag: "es", prefix: "/es", name: "Vela y Tiempo" },
} as const;

export type Language = keyof typeof LANGUAGES;

export const pageURL = (language: Language, page = "") =>
  `${LANGUAGES[language].prefix}/sail-weather/${page}`;
