@Entity
public class Loan {
    @Id private Long id;
    private LocalDate departure;

    // The related records are private: no getter ever hands one out.
    @OneToOne(cascade = CascadeType.ALL) private Painting painting;
    @OneToOne(cascade = CascadeType.ALL) private Crate crate;
    @OneToOne(cascade = CascadeType.ALL) private Truck truck;
    @OneToOne(cascade = CascadeType.ALL) private Insurance insurance;

    protected Loan() {}

    // One call from the client keeps all four records in step.
    public void moveTo(LocalDate newDeparture) {
        long days = ChronoUnit.DAYS.between(departure, newDeparture);
        painting.shiftRemoval(days);
        crate.shiftPacking(days);
        truck.shiftDeparture(days);
        insurance.shiftCoverStart(days);
        departure = newDeparture;
    }
}

@Service
class RegistrarDesk {
    private final EntityManager em;

    RegistrarDesk(EntityManager em) { this.em = em; }

    @Transactional
    public void postpone(long loanId, LocalDate date) {
        // The client knows only the loan; the commit saves every changed part.
        em.find(Loan.class, loanId).moveTo(date);
    }
}
