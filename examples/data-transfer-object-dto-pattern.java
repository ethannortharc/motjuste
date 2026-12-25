// Data only: four serializable fields, no behaviour
record WakeCardDto(
        String name,
        String berth,
        @JsonFormat(pattern = "HH:mm") LocalTime wakeAt,
        String breakfast) {}

@RestController
class WakeCardController {

    private final BookingRepository bookings;

    WakeCardController(BookingRepository bookings) {
        this.bookings = bookings;
    }

    // One request returns everything the tablet shows
    @GetMapping("/wake-cards/{coach}/{bed}")
    WakeCardDto wakeCard(@PathVariable int coach, @PathVariable int bed) {
        Booking booking = bookings.findByCoachAndBed(coach, bed)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        Passenger passenger = booking.getPassenger();
        Berth berth = booking.getBerth();
        Order order = booking.getOrder();

        // Copy only the needed values; the domain objects stay on the server
        return new WakeCardDto(
                passenger.getName(),
                berth.getCoach() + " / " + berth.getBed(),
                order.getWakeAt(),
                order.getBreakfast());
    }
}
