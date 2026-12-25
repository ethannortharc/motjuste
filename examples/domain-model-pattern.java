import java.util.ArrayList;
import java.util.List;

interface Vehicle { int weight(); }

record Car(int weight) implements Vehicle {}

record Lorry(int empty, int cargo) implements Vehicle {
    public int weight() { return empty + cargo; } // the lorry knows its own weight
}

class TooHeavy extends RuntimeException {
    TooHeavy(int over) { super(over + " t too heavy"); }
}

class Ferry {
    private final int deckLimit;
    private final List<Vehicle> aboard = new ArrayList<>();
    private boolean sailed;

    Ferry(int deckLimit) { this.deckLimit = deckLimit; }

    void board(Vehicle vehicle) { // the loader's word, and the only way onto the deck
        if (sailed) throw new IllegalStateException("already sailed");
        int over = load() + vehicle.weight() - deckLimit;
        if (over > 0) throw new TooHeavy(over); // the rule lives with the data it protects
        aboard.add(vehicle);
    }

    void sail() { sailed = true; }

    private int load() { return aboard.stream().mapToInt(Vehicle::weight).sum(); }
}

class Crossing {
    public static void main(String[] args) {
        var ternholm = new Ferry(60);
        List.of(new Lorry(14, 16), new Lorry(7, 9), new Car(2)).forEach(ternholm::board);
        ternholm.board(new Lorry(7, 11)); // the ferry itself refuses: "6 t too heavy"
    }
}
