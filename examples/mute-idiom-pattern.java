import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

interface CardGateway { void charge(String ticketId, int cents); }
interface Mailer { void send(String ticketId, Path pdf); }

record TicketDesk(CardGateway cards, Mailer mailer) {

    @FunctionalInterface
    interface IoAction { void run() throws IOException; }

    static void quietly(IoAction action) {
        try {
            action.run();
        } catch (IOException ignored) {
            // Deliberately empty: a failed cleanup must not reach the caller.
        }
    }

    String sellTicket(String ticketId, int cents, Path tempPdf) {
        cards.charge(ticketId, cents);
        mailer.send(ticketId, tempPdf);
        quietly(() -> Files.delete(tempPdf)); // NoSuchFileException stops here
        return ticketId + " sold";
    }
}
