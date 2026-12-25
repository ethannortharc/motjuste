interface State {
  press(watch: Stopwatch): void;
}

class Stopwatch {
  private state: State = new Ready();
  private startedAt = 0;
  elapsedMs = 0;

  press() { this.state.press(this); }            // delegates: no if, no switch
  become(next: State) { this.state = next; }     // swaps the behaviour at runtime

  start() { this.startedAt = Date.now(); }
  stop() { this.elapsedMs = Date.now() - this.startedAt; }
  reset() { this.elapsedMs = 0; }
}

class Ready implements State {
  press(watch: Stopwatch) {
    watch.start();
    watch.become(new Running());                 // each state names its successor
  }
}

class Running implements State {
  press(watch: Stopwatch) {
    watch.stop();
    watch.become(new Stopped());
  }
}

class Stopped implements State {
  press(watch: Stopwatch) {
    watch.reset();
    watch.become(new Ready());
  }
}

const watch = new Stopwatch();
watch.press(); // starts the hand
watch.press(); // same call, now stops it
watch.press(); // same call, now returns it to zero
