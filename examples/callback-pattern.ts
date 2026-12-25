type Potter = { name: string };

class Kiln {
  // The kiln accepts code to run later; it knows nothing about bells or Ada.
  fire(bowls: string[], onCool: () => void): void {
    const readings = [20, 1240, 600, 90];
    console.log(`Firing ${bowls.length} bowls`);

    const timer = setInterval(() => {
      const degrees = readings.shift();
      console.log(`Kiln at ${degrees}°`);
      if (readings.length > 0) return;

      clearInterval(timer);
      onCool(); // The kiln picks the moment and runs the code it was given.
    }, 500);
  }
}

const ring = (potter: Potter): void => {
  console.log(`Ding! ${potter.name}, your bowls are cool.`);
};

const ada: Potter = { name: "Ada" };
const kiln = new Kiln();

// Ada passes the function itself; nothing rings yet.
kiln.fire(["celadon", "oxblood"], () => ring(ada));

console.log("Ada keeps throwing bowls");
