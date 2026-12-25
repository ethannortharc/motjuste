// One page, one language: what stands on a built page in the other one.
const HAN = /\p{Script=Han}/u, WORDS = (n) => new RegExp(Array(n).fill("[A-Za-z]{2,}").join(" "));
const read = (s) => s.replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, x, n) => String.fromCodePoint(parseInt(x ?? n, x ? 16 : 10)));
/** Elements that stand inside a line and do not end it. */
const INLINE = /<\/?(?:a|abbr|b|bdi|cite|del|em|i|ins|kbd|mark|q|s|small|span|strong|sub|sup|time|u|var|wbr)\b[^>]*>/g;
/**
 * Left out: the switch between the two languages, code, and people's names, which stand as they are written.
 * On a Chinese page also sources, the titles of works that a link leads to, and whatever is marked as English, such as the English name of a word;
 * in the rest, four English words in a row are a sentence when no Chinese stands in the same line.
 */
export function foreign(html, chinese) {
  const page = read(html).replace(/<(pre|code)\b[\s\S]*?<\/\1>|<nav class="lang"[\s\S]*?<\/nav>|<link [^>]*>|<span class="by"[^>]*>[^<]*<\/span>/g, " ");
  if (!chinese) { const m = page.match(/.{0,40}\p{Script=Han}+.{0,20}/u); return m ? [`Chinese on an English page: ${m[0]}`] : []; }
  const found = [], say = (s) => found.push(`English on a Chinese page: ${s}`);
  // what programs read out, and what is put on the page later: two words are enough there
  for (const [, what, words] of page.replace(/<(\w+)[^>]* lang="en"[^>]*>/g, "").matchAll(/\s(aria-label|title|placeholder|data-done|data-fail|data-none)="([^"]*)"/g)) if (WORDS(2).test(words) && !HAN.test(words)) say(`${what}="${words.slice(0, 80)}"`);
  for (const [, words] of page.matchAll(/<meta (?:name="description"|property="og:(?:title|description)")[^>]* content="([^"]*)"/g)) if (!HAN.test(words) && / /.test(words)) say(words.slice(0, 80));
  const text = page.replace(/<(script|style)\b[\s\S]*?<\/\1>|<p class="origin"[\s\S]*?<\/p>|<ul class="works"[\s\S]*?<\/ul>|<(\w+)[^>]* lang="en"[^>]*>[\s\S]*?<\/\2>|<a href="https:[^>]*>[\s\S]*?<\/a>/g, " ");
  for (const line of text.replace(INLINE, "").split(/<[^>]*>/)) if (WORDS(4).test(line) && !HAN.test(line)) say(line.trim().replace(/\s+/g, " ").slice(0, 80));
  return found;
}
