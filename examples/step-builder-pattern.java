public record Lighthouse(String base, int towerMetres, String lantern) {

    // Each step is its own type with one method, which returns the next step.
    public interface NeedsBase    { NeedsTower base(String stone); }
    public interface NeedsTower   { NeedsLantern tower(int metres); }
    public interface NeedsLantern { Ready lantern(String colour); }
    // Only the last step can produce the finished object.
    public interface Ready        { Lighthouse build(); }

    // Callers receive the first step, never the class behind it.
    public static NeedsBase builder() { return new Steps(); }

    private static final class Steps
            implements NeedsBase, NeedsTower, NeedsLantern, Ready {
        private String base;
        private int towerMetres;
        private String lantern;

        @Override public NeedsTower base(String stone)    { base = stone; return this; }
        @Override public NeedsLantern tower(int metres)   { towerMetres = metres; return this; }
        @Override public Ready lantern(String colour)     { lantern = colour; return this; }
        @Override public Lighthouse build() {
            return new Lighthouse(base, towerMetres, lantern);
        }
    }

    public static void main(String[] args) {
        Lighthouse gullPoint = Lighthouse.builder()
                .base("granite")
                .tower(32)
                .lantern("red")
                .build();
        System.out.println(gullPoint);

        // Does not compile: NeedsTower has no method lantern(String).
        // Lighthouse.builder().base("granite").lantern("red");
    }
}
