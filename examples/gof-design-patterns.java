import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

interface Item { int price(); }

record Bouquet(int flowers, int leaves, boolean twine) implements Item {
    public int price() { return flowers * 5 + leaves + (twine ? 1 : 0); }

    static class Builder { // Creational: Builder collects the parts, then makes the object
        private int flowers, leaves;
        private boolean twine;
        Builder flowers(int n) { flowers = n; return this; }
        Builder leaves(int n) { leaves = n; return this; }
        Builder twine() { twine = true; return this; }
        Bouquet build() { return new Bouquet(flowers, leaves, twine); }
    }
}

// Structural: each Decorator is an Item and holds an Item
record Paper(Item inner) implements Item { public int price() { return inner.price() + 2; } }
record Ribbon(Item inner) implements Item { public int price() { return inner.price() + 3; } }

class Shop {
    private final List<Consumer<Item>> observers = new ArrayList<>();
    void onReady(Consumer<Item> observer) { observers.add(observer); }
    void ready(Item item) { observers.forEach(o -> o.accept(item)); } // Behavioral: Observer
}

class Main {
    public static void main(String[] args) {
        var shop = new Shop();
        shop.onReady(i -> System.out.println("customer: ready, " + i.price()));
        shop.onReady(i -> System.out.println("window: on display"));
        shop.onReady(i -> System.out.println("courier: on my way"));

        Item bouquet = new Bouquet.Builder().flowers(3).leaves(2).twine().build();
        shop.ready(new Ribbon(new Paper(bouquet))); // 18 + 2 + 3 = 23
    }
}
