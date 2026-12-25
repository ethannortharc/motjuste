interface Engine {
  physics: { lift(metres: number): void };
  particles: { emit(rays: number): void };
  audio: { pop(times: number): void };
}

abstract class Firework {
  // Private: subclasses cannot reach the engine themselves.
  constructor(private readonly engine: Engine) {}

  // The one method every subclass must write.
  abstract launch(): void;

  // Protected operations: the only tools a subclass gets.
  protected rise(metres: number): void { this.engine.physics.lift(metres); }
  protected burst(rays: number): void { this.engine.particles.emit(rays); }
  protected crackle(pops: number): void { this.engine.audio.pop(pops); }
}

class Comet extends Firework {
  launch(): void {
    this.rise(90);
    this.crackle(8);
  }
}

class Dandelion extends Firework {
  // New behaviour, built purely from the base class's operations.
  launch(): void {
    this.rise(75);
    this.burst(10);
    this.crackle(10);
  }
}

class Peony extends Firework {
  launch(): void {
    this.rise(60);
    this.burst(16);
  }
}
