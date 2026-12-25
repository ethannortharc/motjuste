type State = "open" | "shut" | "firing" | "cooling";
type KilnEvent = "door" | "start" | "at1240" | "at60";
type Decision = { go: State } | { stay: "refused" | "ignored" | "logged" };

const go = (state: State): Decision => ({ go: state });
const refused: Decision = { stay: "refused" };
const ignored: Decision = { stay: "ignored" };
const logged: Decision = { stay: "logged" };

// Record over both unions: a missing cell is a compile error, not a default.
const table: Record<State, Record<KilnEvent, Decision>> = {
  open:    { door: go("shut"), start: refused,      at1240: logged,        at60: ignored },
  shut:    { door: go("open"), start: go("firing"), at1240: logged,        at60: ignored },
  firing:  { door: refused,    start: ignored,      at1240: go("cooling"), at60: ignored },
  cooling: { door: refused,    start: refused,      at1240: ignored,       at60: go("shut") },
};

function next(state: State, event: KilnEvent): State {
  const decision = table[state][event]; // state + event pick exactly one cell
  if ("go" in decision) return decision.go;
  console.log(`${event} while ${state}: ${decision.stay}`);
  return state; // not allowed here: the kiln stays where it is
}

const firingDay: KilnEvent[] = ["door", "start", "door", "at1240", "at60", "door"];
const end = firingDay.reduce<State>(next, "open");
console.log(end); // "open", after one refused door press while firing
