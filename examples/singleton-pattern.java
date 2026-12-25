import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

final class SeatMap {
    private final Map<String, String> sold = new ConcurrentHashMap<>();

    // Private: no other class can call new SeatMap().
    private SeatMap() {}

    // Loaded on the first get(); the JVM runs this initializer once, even if threads race.
    private static final class Holder {
        static final SeatMap INSTANCE = new SeatMap();
    }

    // The global access point: every caller receives the same object.
    static SeatMap get() {
        return Holder.INSTANCE;
    }

    boolean sell(String seat, String seller) {
        return sold.putIfAbsent(seat, seller) == null;
    }
}

class Playhouse {
    public static void main(String[] args) {
        SeatMap webShop = SeatMap.get();
        SeatMap phoneDesk = SeatMap.get();

        System.out.println(webShop == phoneDesk);                 // true: one instance
        System.out.println(webShop.sell("C7", "web shop"));       // true
        System.out.println(phoneDesk.sell("C7", "phone desk"));   // false: same map, already sold
    }
}
