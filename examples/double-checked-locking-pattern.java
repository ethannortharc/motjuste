import java.util.function.Supplier;

public final class HarbourOffice {

    public record TideTable(String harbour, double[] heightsInMetres) {}

    private final Object lock = new Object();
    private final Supplier<TideTable> slowBuild;

    // volatile: a thread that sees the table also sees it fully built
    private volatile TideTable table;

    public HarbourOffice(Supplier<TideTable> slowBuild) {
        this.slowBuild = slowBuild;
    }

    public TideTable tideTable() {
        TideTable seen = table;
        if (seen == null) {                 // check 1: no lock taken
            synchronized (lock) {           // only early threads get here
                seen = table;
                if (seen == null) {         // check 2: holding the lock
                    seen = slowBuild.get(); // runs once
                    table = seen;           // publish for everyone
                }
            }
        }
        return seen;
    }
}
