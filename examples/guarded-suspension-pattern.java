import java.util.ArrayDeque;
import java.util.Queue;

final class Shelf {
    private final Queue<String> vases = new ArrayDeque<>();

    synchronized String take() throws InterruptedException {
        while (vases.isEmpty()) { // the guard, checked again after every wake-up
            wait();               // releases the lock and sleeps until notified
        }
        return vases.remove();
    }

    synchronized void put(String vase) {
        vases.add(vase);
        notifyAll();              // the state has changed: wake whoever is waiting
    }
}

class Pottery {
    public static void main(String[] args) {
        Shelf shelf = new Shelf();

        Thread.ofPlatform().name("packer").start(() -> {
            try {
                System.out.println("Wrapping " + shelf.take());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        Thread.ofPlatform().name("kiln").start(() -> shelf.put("red vase"));
    }
}
