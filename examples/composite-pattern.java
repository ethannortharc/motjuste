import java.util.List;

// The one hook every piece shares, single or assembled
interface Piece {
    int weight();
}

record Shape(String name, int grams) implements Piece {
    public int weight() {
        return grams;
    }
}

record Bar(List<Piece> hanging) implements Piece {
    // A bar asks whatever hangs from it, shapes and bars alike, and adds up
    public int weight() {
        return hanging.stream().mapToInt(Piece::weight).sum();
    }
}

class SpringScale {
    // The caller never checks which kind of piece it was given
    static void read(Piece piece) {
        System.out.println(piece.weight() + " g");
    }

    public static void main(String[] args) {
        Piece fish = new Shape("fish", 20);
        Piece shoal = new Bar(List.of(fish, new Shape("fish", 20), new Shape("fish", 20)));
        Piece sea = new Bar(List.of(new Shape("boat", 100), shoal));
        Piece mobile = new Bar(List.of(new Shape("moon", 80), sea));

        read(fish);   // 20 g
        read(mobile); // 240 g
    }
}
