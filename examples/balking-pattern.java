public final class Kiln {
    private enum State { COLD, FIRING }

    private final Runnable burners;
    private State state = State.COLD;

    public Kiln(Runnable burners) {
        this.burners = burners;
    }

    public boolean fire() {
        synchronized (this) {               // check and update under one lock
            if (state != State.COLD) {
                return false;               // wrong state: leave at once, no wait()
            }
            state = State.FIRING;           // claimed before the lock is released
        }
        burners.run();
        return true;
    }

    public synchronized void cooledDown() {
        state = State.COLD;
    }

    public static void main(String[] args) {
        Kiln kiln3 = new Kiln(() -> System.out.println("Kiln 3 lit"));
        System.out.println("Ines: " + kiln3.fire());
        System.out.println("Theo: " + kiln3.fire()); // still firing, so false
    }
}
