type Print = { roll: number; subject: string };

function develop(roll: number, exposed: boolean): Promise<Print> {
  // The ticket is returned at once, still pending
  return new Promise<Print>((resolve, reject) => {
    setTimeout(() => {
      if (exposed) {
        resolve({ roll, subject: "boat on the lake" }); // the print fills the ticket
      } else {
        reject(new Error(`Roll ${roll} came out blank`)); // failure uses the same ticket
      }
    }, 4000);
  });
}

function hangUp(print: Print): void {
  console.log(`Hanging up roll ${print.roll}: ${print.subject}`);
}

function reshoot(reason: unknown): void {
  console.error("Reshoot needed:", reason);
}

const ticket = develop(27, true);

console.log("Next customer, please");

// Attached after the work began; runs once the ticket is settled
ticket.then(hangUp).catch(reshoot);
