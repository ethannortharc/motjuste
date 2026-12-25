/**
 * What a page may tell about its use: the events, what goes with each, and the
 * only form each thing may have. The page says it (scripts/use.ts), the Worker
 * passes on nothing else (worker/index.ts), and the about page names all of it
 * (ADR-0020): a change here is a change there too.
 */
const SLUG = /^[a-z0-9-]{1,80}$/;
/** A site by the name the world knows it by: no bare number, and none of the usual names inside a house or a firm. */
const SITE = /^(?:\$direct|(?!.*\.(?:local|localhost|localdomain|localnet|lan|home|internal|intranet|intra|corp|corpnet|private|test|arpa)$)(?:[a-z0-9_-]{1,63}\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59}))$/;
/** Words, and little else: what could be an address or a number of somebody's does not fit. At most three digits, Chinese ones too. */
const DIGIT = "\\p{Nd}零〇一二三四五六七八九幺壹贰叁肆伍陆柒捌玖";
const WORDS = new RegExp(`^(?=.{1,60}$)(?!(?:[^${DIGIT}]*[${DIGIT}]){4})[\\p{L}\\p{M}\\p{Nd} ,、!?'’&+#-]+。?$`, "u");

export const EVENTS = {
  $pageview: { from: SITE },
  $pageleave: { seconds: /^\d{1,6}$/ },
  copied: { what: /^(?:brief|home-brief|css|markup|whole|example)$/ },
  searched: { chosen: SLUG, place: /^\d{1,2}$/ },
  "found nothing": { text: WORDS },
  "look chosen": { look: SLUG },
  "went to github": {},
};
/** What goes with all of them. Of the address only what stands before ? and #. */
export const ALWAYS = { page: /^[a-z0-9:-]{1,80}$/, path: /^\/(?:[a-z0-9-]{1,80}\/){0,4}$/, language: /^(?:en|zh)$/, zone: /^[\w+/-]{1,40}$/ };

export type Event = keyof typeof EVENTS;
export type With<E extends Event> = { [K in keyof (typeof EVENTS)[E]]?: string | number };
