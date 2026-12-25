record Trip(String from, String to, int adults, int cars) {}
record Ticket(int number, int euros) {}

interface SeatService   { String hold(Trip trip); }
interface FareService   { int quote(Trip trip); }
interface TicketService { Ticket issue(String holdId, int euros); }

interface ServiceLookup { <T> T find(Class<T> service); }

class BookingDesk { // the delegate: the only class the screens know
    private final ServiceLookup services;

    BookingDesk(ServiceLookup services) {
        this.services = services;
    }

    Ticket book(Trip trip) { // one call in, three service calls behind it
        String holdId = services.find(SeatService.class).hold(trip);
        int euros = services.find(FareService.class).quote(trip); // pier-3 or cloud-7: only the lookup knows
        return services.find(TicketService.class).issue(holdId, euros);
    }
}

class KioskScreen {
    private final BookingDesk desk;

    KioskScreen(BookingDesk desk) {
        this.desk = desk;
    }

    String onBookPressed(Trip trip) {
        Ticket ticket = desk.book(trip); // no address, no protocol, no service names
        return "Ticket " + ticket.number() + ", €" + ticket.euros();
    }
}
