import java.time.LocalDate;

record Loan(int id, LocalDate due, int renewals, boolean wanted) {}

interface LoanStorage { // the top edge: a database or a card drawer fits behind it
    Loan load(int id);
    void save(Loan loan);
}

final class LoanRules {
    private final LoanStorage storage; // Rules rely only on Storage
    LoanRules(LoanStorage storage) { this.storage = storage; }

    LocalDate extend(int loanId) {
        Loan loan = storage.load(loanId);
        if (loan.wanted() || loan.renewals() >= 3) {
            throw new IllegalStateException("This loan cannot be renewed");
        }
        LocalDate due = loan.due().plusDays(14);
        storage.save(new Loan(loan.id(), due, loan.renewals() + 1, false));
        return due;
    }
}

final class LoanService {
    private final LoanRules rules; // Service relies only on Rules
    LoanService(LoanRules rules) { this.rules = rules; }

    String renew(int loanId) { return "Yours until " + rules.extend(loanId); }
}

final class LoanScreen {
    private final LoanService service; // Screen relies only on Service
    LoanScreen(LoanService service) { this.service = service; }

    void onKeepTwoMoreWeeks(int loanId) { System.out.println(service.renew(loanId)); }
}
