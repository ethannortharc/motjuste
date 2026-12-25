interface Vehicle {
  go(place: string): string;
}

class Lifeboat implements Vehicle {
  go(place: string) { return `Sailing to ${place}`; }
}
class Helicopter implements Vehicle {
  go(place: string) { return `Flying to ${place}`; }
}
class Ambulance implements Vehicle {
  go(place: string) { return `Driving to ${place}`; }
}

abstract class RescueStation {
  // The open step: declared here, decided in the subclasses
  protected abstract createVehicle(): Vehicle;

  answer(place: string): string {
    console.log(`Call logged: ${place}`);
    const vehicle = this.createVehicle(); // no concrete class named here
    return vehicle.go(place);
  }
}

class HarbourStation extends RescueStation {
  protected createVehicle(): Vehicle { return new Lifeboat(); } // the subclass chooses
}
class AlpineStation extends RescueStation {
  protected createVehicle(): Vehicle { return new Helicopter(); }
}
class TownStation extends RescueStation {
  protected createVehicle(): Vehicle { return new Ambulance(); }
}

const stations: RescueStation[] = [new HarbourStation(), new AlpineStation(), new TownStation()];
stations.forEach((station) => console.log(station.answer("Kelm Point")));
