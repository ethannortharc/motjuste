import java.util.concurrent.Executors;
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

final class SeatCount {
    private final Lock lock = new ReentrantLock(); // the resource carries its own lock
    private int left;

    SeatCount(int left) {
        this.left = left;
    }

    int change(int by) {
        lock.lock(); // one thread enters, the others wait here
        try {
            if (left + by < 0) {
                throw new IllegalStateException("Ferry is full");
            }
            left += by; // read and write happen with no other thread inside
            return left;
        } finally {
            lock.unlock(); // always released, even after an exception
        }
    }
}

class FerryDesk {
    public static void main(String[] args) {
        var seats = new SeatCount(42);
        try (var threads = Executors.newFixedThreadPool(3)) {
            threads.execute(() -> System.out.println("Quay desk:  " + seats.change(-1)));
            threads.execute(() -> System.out.println("Phone line: " + seats.change(-2)));
            threads.execute(() -> System.out.println("Refunds:    " + seats.change(+3)));
        }
        System.out.println("Seats left: " + seats.change(0));
    }
}
