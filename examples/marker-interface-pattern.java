interface MayTravel { }                      // empty: the name is the whole message

class Vase implements MayTravel {            // tagged, nothing extra to implement
    void dust() { System.out.println("Vase dusted"); }
}

class Globe implements MayTravel {           // tagged
    void dust() { System.out.println("Globe dusted"); }
}

class Fresco {                               // not tagged: it is part of the wall
    void dust() { System.out.println("Fresco dusted"); }
}

class LendingDesk {
    void ship(MayTravel item) {              // the type check is the gate
        System.out.println("Shipping " + item.getClass().getSimpleName());
    }
}

public class Main {
    public static void main(String[] args) {
        LendingDesk desk = new LendingDesk();
        desk.ship(new Vase());
        desk.ship(new Globe());
        // desk.ship(new Fresco());          // does not compile: Fresco is not a MayTravel
    }
}
