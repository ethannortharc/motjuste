enum Destination { TOWN, ISLAND, SUMMIT, ICE }

interface Carrier { void deliver(); }

record Bike() implements Carrier {
    public void deliver() { System.out.println("Pedalling through town"); }
}
record Boat() implements Carrier {
    public void deliver() { System.out.println("Crossing to the island"); }
}
record Drone() implements Carrier {
    public void deliver() { System.out.println("Flying to the summit"); }
}
record Sled() implements Carrier {
    public void deliver() { System.out.println("Gliding over the ice"); }
}

class CarrierWorks {
    // The only place that knows and builds the concrete types
    Carrier create(Destination to) {
        return switch (to) {
            case TOWN   -> new Bike();
            case ISLAND -> new Boat();
            case SUMMIT -> new Drone();
            case ICE    -> new Sled(); // added later, DispatchDesk unchanged
        };
    }
}

class DispatchDesk {
    private final CarrierWorks works;

    DispatchDesk(CarrierWorks works) { this.works = works; }

    void send(Destination to) {
        Carrier carrier = works.create(to); // asks by need, gets the interface
        carrier.deliver();
    }
}
