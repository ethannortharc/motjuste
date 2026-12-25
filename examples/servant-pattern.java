interface Liftable {
    int weightKg();
    void setHeightCm(int cm);
}
class Clock implements Liftable {
    private int heightCm;
    public int weightKg() { return 60; }
    public void setHeightCm(int cm) { heightCm = cm; }
    void chime() { System.out.println("dong"); }
}
class Piano implements Liftable {
    private int heightCm;
    public int weightKg() { return 230; }
    public void setHeightCm(int cm) { heightCm = cm; }
    void play() { System.out.println("plink"); }
}
class Globe implements Liftable {
    private int heightCm;
    public int weightKg() { return 25; }
    public void setHeightCm(int cm) { heightCm = cm; }
    void spin() { System.out.println("whirr"); }
}
class Hoist {
    // The shared operation lives only here; its target arrives as a parameter.
    void lift(Liftable item) {
        if (item.weightKg() > 500) throw new IllegalArgumentException("Too heavy");
        item.setHeightCm(120); // Relies on the small interface, never on the class.
    }
}
class MovingDay {
    public static void main(String[] args) {
        Hoist hoist = new Hoist();
        // One servant serves objects of three different classes.
        for (Liftable item : new Liftable[] { new Clock(), new Piano(), new Globe() }) {
            hoist.lift(item);
        }
    }
}
