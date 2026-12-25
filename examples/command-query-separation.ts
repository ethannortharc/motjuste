class NumberBoard {
  private current = 7;

  // Command: changes the board, returns nothing.
  callNext(): void {
    this.current = (this.current + 1) % 10;
  }

  // Query: returns the number, changes nothing.
  nowServing(): string {
    return `B${this.current}`;
  }
}

const board = new NumberBoard();

board.callNext();

// The result of the command comes from a separate query.
const customerSees = board.nowServing();

// Asking again, from anywhere, gives the same answer.
const bakerSees = board.nowServing();
console.log(`log: ${board.nowServing()}`);

console.assert(customerSees === "B8");
console.assert(bakerSees === customerSees);
