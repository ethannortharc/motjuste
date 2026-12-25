@WebServlet("/renew")
public class RenewalController extends HttpServlet {
    private final Dispatcher dispatcher = new Dispatcher();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // The front controller finishes the business work before any view is chosen
        LoanService loans = ServiceLocator.find("loans", LoanService.class);
        Renewal renewal = loans.renew(req.getParameter("title"));

        req.setAttribute("renewal", renewal);
        // Only now is a view chosen, and not by the controller
        dispatcher.dispatch(renewal, req, res);
    }
}

record Renewal(String title, LocalDate due, int waiting, boolean fineOwed) {}

interface LoanService {
    Renewal renew(String title);
}

class ServiceLocator {
    static <T> T find(String name, Class<T> type) throws ServletException {
        try {
            return type.cast(new InitialContext().lookup("java:comp/env/" + name));
        } catch (NamingException e) {
            throw new ServletException("No service named " + name, e);
        }
    }
}

class Dispatcher {
    void dispatch(Renewal r, HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        // The finished result picks the page: 2 waiting leads to bring-back
        String view = r.fineOwed() ? "fine-to-pay" : r.waiting() > 0 ? "bring-back" : "renewed";
        req.getRequestDispatcher("/WEB-INF/views/" + view + ".jsp").forward(req, res);
    }
}
