package line.skerry.web;

import jakarta.inject.Inject;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import line.skerry.booking.Reservation;
import line.skerry.booking.Sailings;

@WebServlet("/book") // this controller serves this one page and no other
public class BookController extends HttpServlet {

    @Inject
    private Sailings sailings;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        // read the input of this page
        String sailing = request.getParameter("sailing");
        int seats = Integer.parseInt(request.getParameter("seats"));

        // delegate the business rule to the domain
        Reservation reservation = sailings.reserve(sailing, seats);
        request.setAttribute("reservation", reservation);

        // pick the view, then leave the rendering to it
        String view = reservation.confirmed() ? "ticket.jsp" : "full.jsp";
        request.getRequestDispatcher("/WEB-INF/views/" + view).forward(request, response);
    }
}
