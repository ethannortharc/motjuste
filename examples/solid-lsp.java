enum Bank { NEAR, FAR }

record Truck(double tonnes) {}

abstract class Bridge {
    // The contract: any truck up to 10 t reaches the far bank.
    abstract Bank carry(Truck truck);
}

class StoneArch extends Bridge {
    @Override Bank carry(Truck truck) {
        return truck.tonnes() <= 10 ? Bank.FAR : Bank.NEAR;
    }
}

class SteelTruss extends Bridge {
    // Accepting more than the contract asks is safe for every caller.
    @Override Bank carry(Truck truck) {
        return truck.tonnes() <= 40 ? Bank.FAR : Bank.NEAR;
    }
}

// Not a Bridge: a 2 t limit would demand more of callers than the contract does.
class RopeBridge {
    Bank carryLight(Truck truck) {
        return truck.tonnes() <= 2 ? Bank.FAR : Bank.NEAR;
    }
}

class Driver {
    // Any subtype works here, with no instanceof and no special case.
    static Bank cross(Truck truck, Bridge bridge) {
        return bridge.carry(truck);
    }

    public static void main(String[] args) {
        var truck = new Truck(9);
        System.out.println(cross(truck, new StoneArch()));
        System.out.println(cross(truck, new SteelTruss()));
    }
}
