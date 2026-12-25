import java.util.*;
import java.util.function.*;

interface Pasta {}
record Star() implements Pasta {}
record Ring() implements Pasta {}
record Bow() implements Pasta {}

interface Builder {
    void add(String name, Supplier<Pasta> die);
}

interface PastaPress {
    Pasta create(String name);

    static PastaPress build(Consumer<Builder> setup) {
        var rack = new HashMap<String, Supplier<Pasta>>();
        setup.accept(rack::put);         // the caller fills the rack through Builder
        var dies = Map.copyOf(rack);     // the rack is locked before the press exists
        return name -> {                 // the press itself can only create
            var die = dies.get(name);
            if (die == null) throw new IllegalArgumentException("No die for " + name);
            return die.get();
        };
    }
}

class Kitchen {
    public static void main(String[] args) {
        PastaPress press = PastaPress.build(b -> {
            b.add("star", Star::new);    // shapes are chosen here, outside the press
            b.add("ring", Ring::new);
            b.add("bow", Bow::new);
        });
        System.out.println(press.create("bow"));   // ordered by name: Bow[]
    }
}
