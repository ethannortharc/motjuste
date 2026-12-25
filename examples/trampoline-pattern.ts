type Step = number | (() => Step);

const receipts: number[] = [4, 7, 2, ...Array<number>(99_997).fill(5)];

function total(i: number, sum: number): Step {
  if (i === receipts.length) return sum;
  // Return the next step unexecuted; this frame ends here.
  return () => total(i + 1, sum + receipts[i]);
}

function run(first: Step): number {
  let step = first;
  // Bounce: run each returned step until a plain value comes back.
  while (typeof step === "function") step = step();
  return step;
}

console.log(run(total(0, 0))); // 499998, with a constant stack depth
