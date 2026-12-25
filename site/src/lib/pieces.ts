/** The parts of a demo that are made to be copied, as the site and the checks read them: each stands exactly once. */
const once = (html: string, from: string, to: string) => {
  const parts = html.split(from);
  return parts.length === 2 && parts[1].includes(to) ? parts[1].slice(0, parts[1].indexOf(to)) : "";
};
export const coreOf = (html: string) => once(html, '<style id="core">', "</style>");
export const useOf = (html: string) => (html.split("<!-- use:end -->").length === 2 ? once(html, "<!-- use:start -->", "<!-- use:end -->") : "");
/** Who made a demo, when it was not the model: <meta name="author" content="…"> above the body, in any order and with any quotes. "" for one that says nothing. */
export const authorsOf = (html: string): string[] =>
  (html.replace(/<!--[\s\S]*?-->/g, "").split(/<body[\s>]/i)[0].match(/<meta\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi) ?? []).filter((t) => /\sname\s*=\s*["']?author["'\s/>]/i.test(t)).map((tag) => {
    const [, a, b, c] = tag.match(/\scontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i) ?? [];
    const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
    return (a ?? b ?? c ?? "").replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, x, n, w) => (w ? named[w.toLowerCase()] ?? all : String.fromCodePoint(parseInt(x ?? n, x ? 16 : 10)))).replace(/\s+/g, " ").trim();
  });
export const authorOf = (html: string): string | undefined => authorsOf(html)[0];
/** Words that name an idea get a picture of it, with nothing to copy. */
export const IDEAS = ["code-pattern", "methodology", "protocol", "writing"];
