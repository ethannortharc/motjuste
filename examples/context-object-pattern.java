import jakarta.servlet.http.HttpServletRequest;
import java.text.NumberFormat;
import java.util.*;

interface Sessions { String travellerOf(String sessionId); }
interface Tokens { Set<String> permitsIn(String authorization); }

record BookingContext(String traveller, Locale language, Set<String> permits) {

    // The only code that touches the web: raw request in, plain object out
    static BookingContext from(HttpServletRequest request, Sessions sessions, Tokens tokens) {
        return new BookingContext(
            sessions.travellerOf(request.getRequestedSessionId()),
            request.getLocale(),
            tokens.permitsIn(request.getHeader("Authorization")));
    }

    // Behaviour travels with the state
    boolean mayBringCar() { return permits.contains("car"); }

    String money(int kroner) {
        return NumberFormat.getIntegerInstance(language).format(kroner) + " kr";
    }
}

class Booking {
    // Business code takes the context, never an HttpServletRequest
    String carDeck(BookingContext ctx) {
        return ctx.mayBringCar() ? "bay 4" : "foot passenger";
    }

    String fare(BookingContext ctx) { return ctx.money(640); }

    String ticket(BookingContext ctx) {
        return ResourceBundle.getBundle("ticket", ctx.language())
            .getString("farewell").formatted(ctx.traveller());
    }
}
