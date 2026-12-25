import { format } from "prettier";
import { bundledLanguages, codeToTokens, type BundledLanguage, type ThemedToken } from "shiki";

/** One declaration a line, whatever the file looks like. */
export const tidy = async (css: string) => (await format(css, { parser: "css", printWidth: 100 })).trimEnd();

/** Code coloured with classes instead of inline styles, so the page policy can stay strict. */
const KIND: [RegExp, string][] = [
  [/comment/, "n"], [/string|attribute-value|url/, "s"], [/constant\.numeric|keyword\.other\.unit|color/, "u"],
  [/tag|selector|entity\.name/, "t"], [/property|variable|attribute-name|keyword|storage/, "k"]
];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const kind = (tok: ThemedToken) => {
  const scopes = (tok.explanation ?? []).flatMap((e) => e.scopes.map((x) => x.scopeName)).reverse();
  for (const s of scopes) for (const [re, k] of KIND) if (re.test(s)) return k;
  return "";
};
export async function paint(code: string, ext: string): Promise<string> {
  const lang = (ext in bundledLanguages ? ext : "text") as BundledLanguage;
  const { tokens } = await codeToTokens(code, { lang, theme: "github-light", includeExplanation: "scopeName" });
  return tokens.map((line) => {
    let out = "", run = "", last = "";
    const flush = () => { out += last && run.trim() ? `<i class="${last}">${esc(run)}</i>` : esc(run); run = ""; };
    for (const t of line) { const k = kind(t); if (k !== last) { flush(); last = k; } run += t.content; }
    flush();
    return out;
  }).join("\n");
}
