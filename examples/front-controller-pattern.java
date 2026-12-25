import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.*;
import java.util.logging.Logger;

@WebServlet("/*") // the one way in: every URL of the library lands here
public class LibraryServlet extends HttpServlet {
    interface Handler {
        void handle(HttpServletRequest req, HttpServletResponse res) throws IOException;
    }

    private static final Logger LOG = Logger.getLogger("requests");

    private final Map<String, Handler> routes = Map.of(
        "books", new BooksHandler(),
        "loans", new LoansHandler(),
        "rooms", new RoomsHandler());

    @Override
    protected void service(HttpServletRequest req, HttpServletResponse res) throws IOException {
        String path = Objects.requireNonNullElse(req.getPathInfo(), "/");
        LOG.info(req.getMethod() + " " + path); // logged once, for all handlers

        if (req.getSession(false) == null) { // checked once, for all handlers
            res.sendError(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        Handler handler = routes.get(path.split("/", 3)[1]); // "/loans/88" -> "loans"
        if (handler == null) {
            res.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }
        handler.handle(req, res); // only now does the specific handler take over
    }
}
