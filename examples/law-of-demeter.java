enum Soup { LEEK, TOMATO }

record Bowl(Soup soup) {}

final class Stove {
    private boolean lit;

    void light() { lit = true; }
}

final class Chef {
    private final Stove stove = new Stove();

    Bowl cook(Soup soup) {
        stove.light(); // the chef's own component: no one else knows it exists
        return new Bowl(soup);
    }
}

final class Waiter {
    private final Chef chef;

    Waiter(Chef chef) { this.chef = chef; }

    Bowl order(Soup soup) {
        return chef.cook(soup); // tells the chef what is wanted, exposes no chef() getter
    }
}

final class Guest {
    private final Waiter waiter;

    Guest(Waiter waiter) { this.waiter = waiter; }

    Bowl dine(Soup soup) {
        return waiter.order(soup); // not this.waiter.chef().stove().light()
    }
}
