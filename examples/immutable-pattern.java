import java.util.List;

public final class FerryPass {
    private final String number;   // every field is final: set once, in the constructor
    private final String passenger;
    private final int seat;

    public FerryPass(String number, String passenger, int seat) {
        this.number = number;
        this.passenger = passenger;
        this.seat = seat;
    }

    public String number() { return number; }
    public String passenger() { return passenger; }
    public int seat() { return seat; }

    public FerryPass withSeat(int newSeat) {
        return new FerryPass(number, passenger, newSeat);   // a change is a new object
    }

    public static void main(String[] args) {
        FerryPass pass = new FerryPass("0417", "Ilse Marrow", 14);

        for (String reader : List.of("Gate", "Purser", "Kiosk")) {
            // shared across threads with no lock: always reads 14
            new Thread(() -> System.out.println(reader + " " + pass.seat())).start();
        }

        // pass.seat = 22;   does not compile: seat is final
        FerryPass moved = pass.withSeat(22);
        System.out.println("Wallet " + moved.seat());   // 22, while pass still says 14
    }
}
