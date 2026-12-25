import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Pottery {
    record Vase(int number, boolean fired) {}

    record Kiln(ExecutorService chamber) {
        // Starts the firing on another thread and returns a ticket immediately
        Future<Vase> fire(Vase raw) {
            return chamber.submit(() -> {
                Thread.sleep(900); // nine hours, scaled down
                return new Vase(raw.number(), true);
            });
        }
    }

    public static void main(String[] args) throws Exception {
        try (ExecutorService chamber = Executors.newSingleThreadExecutor()) {
            Kiln kiln = new Kiln(chamber);

            Future<Vase> ticket = kiln.fire(new Vase(7, false));

            // The potter's thread is free while the kiln runs
            System.out.println("throws bowls");
            System.out.println("adds handles");
            System.out.println("trims plates");

            // Hands in the ticket; waits only if the vase is not ready yet
            Vase vase = ticket.get();
            System.out.println("vase no. " + vase.number() + " is ready");
        }
    }
}
