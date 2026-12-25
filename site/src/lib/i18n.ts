export type Lang = "en" | "zh";
export const LANGS: Lang[] = ["en", "zh"];

/** English lives at the root, Chinese under /zh/, as on ethanhbzhou.com. */
export const href = (lang: Lang, path = "/") => (lang === "zh" ? "/zh" : "") + path;
export const say = (lang: Lang) => (zh: string, en: string) => (lang === "zh" ? zh : en);
export const langParams = () => LANGS.map((lang) => ({ params: { lang: lang === "zh" ? "zh" : undefined }, props: { lang } }));

export const REPO = "https://github.com/ethannortharc/motjuste";
/** How to contribute, in the reader's language. */
export const GUIDE = (lang: Lang) => `${REPO}/blob/main/CONTRIBUTING${lang === "zh" ? "" : ".en"}.md`;
