type Paper = "straw" | "chalk";
type Ink = "cobalt" | "cherry";
type Poster = { paper: Paper; ink: Ink; sheet: number };

function printPosters(paper: Paper, ink: Ink, copies: number): Poster[] {
  return Array.from({ length: copies }, (_, i) => ({
    paper,
    ink,
    sheet: i + 1,
  }));
}

// Three arguments become three nested functions of one argument each.
const poster =
  (paper: Paper) =>
  (ink: Ink) =>
  (copies: number): Poster[] =>
    printPosters(paper, ink, copies);

// One argument in, a specialized function out: the paper is now fixed.
const strawPoster = poster("straw");

// The same saved function is called twice, and each call returns a function.
const cobaltOnStraw = strawPoster("cobalt");
const cherryOnStraw = strawPoster("cherry");

// The last argument arrives, so the posters are finally printed.
const choirRun = cobaltOnStraw(40);
const regattaRun = cherryOnStraw(15);

console.log(choirRun.length, regattaRun.length); // 40 15
