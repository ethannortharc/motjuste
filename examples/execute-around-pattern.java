import java.util.function.Function;

public class ColdRoom {
    private ColdRoom() {}

    private void open() { System.out.println("door open"); }
    private void shut() { System.out.println("door shut"); }

    int countTubs() { return 48; }
    void lift(int crate) { throw new IllegalStateException("crate " + crate + " slipped"); }
    int stack(int crate) { return crate; }

    static <T> T withColdRoom(Function<ColdRoom, T> job) {
        ColdRoom room = new ColdRoom();
        room.open();                 // before: always the same
        try {
            return job.apply(room);  // the part each caller passes in
        } finally {
            room.shut();             // after: runs even if the job throws
        }
    }

    public static void main(String[] args) {
        int tubs = withColdRoom(ColdRoom::countTubs);
        System.out.println(tubs + " tubs");

        try {
            withColdRoom(room -> {
                room.lift(4);
                return room.stack(4);
            });
        } catch (IllegalStateException e) {
            System.out.println(e.getMessage());
        }
    }
}
