import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.util.*;

record Order(String sailing, int seats) {}

class Timetable {
    private final Seats seats = new Seats(); // each part builds and owns the next one directly
    String book(Order o) {
        if (!Set.of("09:40", "13:15").contains(o.sailing())) throw new IllegalArgumentException("no such sailing");
        return seats.hold(o); // a plain method call in shared memory, no network
    }
}
class Seats {
    private final Fares fares = new Fares();
    private final Map<String, Integer> free = new HashMap<>(Map.of("09:40", 80, "13:15", 80));
    synchronized String hold(Order o) {
        if (free.get(o.sailing()) < o.seats()) throw new IllegalStateException("sold out");
        free.merge(o.sailing(), -o.seats(), Integer::sum);
        return fares.price(o);
    }
}
class Fares {
    private final Payment payment = new Payment();
    String price(Order o) { return payment.charge(o, o.seats() * 1250); } // change this line, redeploy everything
}
class Payment {
    private final Tickets tickets = new Tickets();
    String charge(Order o, int cents) { return tickets.issue(o, cents); }
}
class Tickets {
    String issue(Order o, int cents) { return "%s, %d seats, %d cents".formatted(o.sailing(), o.seats(), cents); }
}
public class FerryApp {
    public static void main(String[] args) throws IOException { // one entry point, one process for all five parts
        var timetable = new Timetable();
        var server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/book", http -> {
            byte[] ticket = timetable.book(new Order("09:40", 2)).getBytes();
            http.sendResponseHeaders(200, ticket.length);
            try (var body = http.getResponseBody()) { body.write(ticket); }
        });
        server.start();
    }
}
