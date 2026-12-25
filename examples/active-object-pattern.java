import java.util.concurrent.*;

final class Kiln implements AutoCloseable {
    private final BlockingQueue<Runnable> queue = new LinkedBlockingQueue<>();
    private boolean open = true;
    private int fired = 0;

    Kiln() {
        new Thread(this::run, "kiln").start(); // the object owns its thread
    }

    CompletableFuture<String> fire(String pot) {
        var result = new CompletableFuture<String>();
        queue.add(() -> result.complete(bake(pot))); // the call only queues a request
        return result; // the caller moves on at once
    }

    private void run() {
        try {
            while (open) queue.take().run(); // requests run here, one at a time
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    private String bake(String pot) {
        return pot + " is done, firing no. " + ++fired; // no lock: only the kiln thread gets here
    }

    @Override public void close() {
        queue.add(() -> open = false);
    }
}

class Studio {
    public static void main(String[] args) {
        try (var kiln = new Kiln()) {
            for (var pot : new String[] {"bowl", "vase", "jug"})
                kiln.fire(pot).thenAccept(System.out::println);
            System.out.println("packing an order"); // never waits for the kiln
        }
    }
}
