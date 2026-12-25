class LogFilter extends HttpFilter {
    @Override
    protected void doFilter(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        long start = System.nanoTime();
        try {
            chain.doFilter(req, res); // hand on to the next filter, or to LoanServlet
        } finally {
            // the response comes back through the same filter
            long ms = (System.nanoTime() - start) / 1_000_000;
            getServletContext().log(req.getRequestURI() + " " + res.getStatus() + ", " + ms + " ms");
        }
    }
}

class AuthFilter extends HttpFilter {
    @Override
    protected void doFilter(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        String header = req.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            res.sendError(HttpServletResponse.SC_UNAUTHORIZED); // chain not called: turned back here
            return;
        }
        chain.doFilter(req, res);
    }
}

@WebListener
public class LoanFilters implements ServletContextListener {
    @Override
    public void contextInitialized(ServletContextEvent event) {
        // the chain, in order: add or remove a line, LoanServlet stays the same
        add(event, "log", new LogFilter());
        add(event, "auth", new AuthFilter());
        add(event, "gzip", new GzipFilter());
    }

    private void add(ServletContextEvent event, String name, Filter filter) {
        event.getServletContext().addFilter(name, filter).addMappingForUrlPatterns(null, true, "/loans/*");
    }
}
