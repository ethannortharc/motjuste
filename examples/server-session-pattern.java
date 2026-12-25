import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;

@WebServlet({"/sign-in", "/cabin", "/breakfast"})
public class FerryBookingServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        if (req.getServletPath().equals("/sign-in")) {
            req.login(req.getParameter("user"), req.getParameter("password"));
            HttpSession created = req.getSession(true); // opens a drawer; the reply sets only its ID as a cookie
            req.changeSessionId(); // fresh ID after sign-in, so an older one is useless
            created.setAttribute("passenger", req.getRemoteUser());
            created.setMaxInactiveInterval(30 * 60);
            res.setStatus(HttpServletResponse.SC_NO_CONTENT);
            return;
        }

        HttpSession session = req.getSession(false); // finds the drawer by the ID in the request's cookie
        if (session == null || session.getAttribute("passenger") == null) {
            res.sendError(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        switch (req.getServletPath()) {
            case "/cabin" -> session.setAttribute("cabin", req.getParameter("cabin")); // stays on the server
            case "/breakfast" -> session.setAttribute("breakfast", req.getParameter("guests"));
        }

        res.setContentType("text/plain;charset=UTF-8");
        res.getWriter().printf("%s, cabin %s, breakfast for %s%n",
                session.getAttribute("passenger"), // written by an earlier request
                session.getAttribute("cabin"),
                session.getAttribute("breakfast"));
    }
}
