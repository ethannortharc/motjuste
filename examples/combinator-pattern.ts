type Button = { color: "red" | "blue" | "yellow"; chipped: boolean };
type Test = (button: Button) => boolean;

const isRed: Test = (button) => button.color === "red";
const isBlue: Test = (button) => button.color === "blue";
const isChipped: Test = (button) => button.chipped;

// Each operator takes tests and returns a new test.
const or = (a: Test, b: Test): Test => (button) => a(button) || b(button);
const and = (a: Test, b: Test): Test => (button) => a(button) && b(button);
const not = (a: Test): Test => (button) => !a(button);

// The results are tests too, so they can be joined again.
const redOrBlue = or(isRed, isBlue);
const notChipped = not(isChipped);
const fitsTheCoat = and(redOrBlue, notChipped);

const buttonBox: Button[] = [
  { color: "red", chipped: false },
  { color: "blue", chipped: true },
  { color: "yellow", chipped: false },
  { color: "blue", chipped: false },
  { color: "red", chipped: true },
  { color: "yellow", chipped: true },
  { color: "blue", chipped: false },
  { color: "red", chipped: false },
];

const forTheCoat = buttonBox.filter(fitsTheCoat);
console.log(forTheCoat.length); // 4
