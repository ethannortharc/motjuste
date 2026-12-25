interface Command {
  execute(): void;
  undo(): void;
}

class Moon {
  height = 1;
}

class RaiseMoon implements Command {
  private before = 0;
  constructor(private readonly moon: Moon, private readonly to: number) {}

  execute(): void {
    this.before = this.moon.height; // save the state that undo will need
    this.moon.height = this.to;
  }
  undo(): void {
    this.moon.height = this.before; // reverse from the saved state
  }
}

class CueDesk {
  private readonly done: Command[] = [];
  constructor(private readonly waiting: Command[]) {}

  go(): void {
    const cue = this.waiting.shift();
    if (!cue) return;
    cue.execute(); // the desk never knows what the cue does
    this.done.push(cue);
  }
  undo(): void {
    const cue = this.done.pop();
    if (!cue) return;
    cue.undo();
    this.waiting.unshift(cue); // same object, ready to run again
  }
}

const moon = new Moon();
const desk = new CueDesk([new RaiseMoon(moon, 6)]); // a request, stored for later
desk.go(); // moon.height === 6
desk.undo(); // moon.height === 1
