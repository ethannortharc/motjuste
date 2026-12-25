@Remote
public interface CrossingBooking {
    // The client sees one coarse-grained method, so one network round trip
    Ticket bookCrossing(Trip trip);
}

@Stateless
public class BookingFacade implements CrossingBooking {

    // The business objects are injected here and never exposed to the client
    @EJB private SailingService sailings;
    @EJB private CabinService cabins;
    @EJB private CarDeckService carDeck;
    @EJB private FareService fares;
    @EJB private PaymentService payments;

    // The container runs all five local calls in a single transaction
    @Override
    @TransactionAttribute(TransactionAttributeType.REQUIRED)
    public Ticket bookCrossing(Trip trip) {
        Sailing sailing = sailings.holdPlace(trip.route(), trip.people());
        Berth berth = cabins.assignBerth(sailing, trip.people());
        Lane lane = carDeck.reserveLane(sailing, trip.car());
        Money price = fares.quote(sailing, berth, lane);
        Receipt receipt = payments.charge(trip.card(), price);

        // One plain result goes back, not five live objects
        return new Ticket(sailing.departure(), berth.code(), lane.number(), receipt.id());
    }
}
