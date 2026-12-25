import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;

public final class Beacon {
    // The registry: one entry per key, hidden inside the class.
    private static final ConcurrentMap<String, Beacon> REGISTRY = new ConcurrentHashMap<>();
    private static final AtomicInteger BUILT = new AtomicInteger();

    private final String name;
    private final int number;

    // Private, so nobody outside can build a second "skerry".
    private Beacon(String name) {
        this.name = name;
        this.number = BUILT.incrementAndGet();
    }

    public static Beacon at(String key) {
        // Builds on the first ask, returns the same instance ever after, atomically.
        return REGISTRY.computeIfAbsent(key, Beacon::new);
    }

    @Override
    public String toString() {
        return name + " No. " + number;
    }

    public static void main(String[] args) {
        Beacon ferryDesk = Beacon.at("skerry");
        Beacon fogSiren = Beacon.at("skerry");
        Beacon pilotBoat = Beacon.at("skerry");
        Beacon nightWatch = Beacon.at("holm");

        System.out.println(ferryDesk == fogSiren && fogSiren == pilotBoat); // true: same key, same object
        System.out.println(ferryDesk + ", " + nightWatch); // skerry No. 1, holm No. 2
    }
}
