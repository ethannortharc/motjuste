type RoleType<R extends Role> = new (core: Person) => R;

abstract class Role {
  constructor(protected readonly core: Person) {} // every role points back to the same core
}

class Person {
  private readonly roles = new Map<RoleType<Role>, Role>(); // the rail

  constructor(readonly name: string) {}

  addRole<R extends Role>(type: RoleType<R>): void {
    this.roles.set(type, new type(this)); // attached at runtime
  }
  removeRole<R extends Role>(type: RoleType<R>): void {
    this.roles.delete(type); // detached; the person is untouched
  }
  as<R extends Role>(type: RoleType<R>): R | undefined {
    return this.roles.get(type) as R | undefined; // the view one client needs
  }
}

// Behaviour lives in the roles. A new job is a new class; Person never changes.
class Pilot extends Role {
  dock(ferry: string) { return `${this.core.name} docks ${ferry}`; }
}
class Teacher extends Role {
  grade(pupil: string) { return `${this.core.name} grades ${pupil}`; }
}
class Firefighter extends Role {
  respond(place: string) { return `${this.core.name} heads to ${place}`; }
}

const marta = new Person("Marta Lind");
marta.addRole(Pilot);
marta.addRole(Teacher);
marta.as(Pilot)?.dock("the morning ferry");

marta.addRole(Firefighter); // the alarm goes off
marta.as(Firefighter)?.respond("the boathouse");
marta.removeRole(Firefighter); // the fire is out
marta.as(Firefighter); // undefined, while Pilot and Teacher still work
