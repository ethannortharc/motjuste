import java.util.concurrent.Executors;

public class FrontDesk {
    // One shared name, but every thread that uses it has its own value.
    private static final ThreadLocal<String> guest = new ThreadLocal<>();

    static void checkIn(String name, int room) {
        guest.set(name); // stored for the current thread only
        try {
            assignRoom(room);
            writeBill();
        } finally {
            guest.remove(); // pooled threads are reused, so leave nothing behind
        }
    }

    static void assignRoom(int room) {
        System.out.printf("room %d for %s%n", room, guest.get()); // own copy, no lock
    }

    static void writeBill() {
        System.out.printf("bill for %s%n", guest.get()); // same copy, later stage
    }

    public static void main(String[] args) {
        try (var desk = Executors.newFixedThreadPool(3)) {
            desk.submit(() -> checkIn("Ines", 4));
            desk.submit(() -> checkIn("Bo", 9));
            desk.submit(() -> checkIn("Maud", 2));
        }
    }
}
