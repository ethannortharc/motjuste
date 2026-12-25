import java.util.List;

public class PearPress {

    record Pear(int grams, boolean ripe) {
        int press() {
            return grams / 2;
        }
    }

    static int jugMillilitres(List<Pear> pears) {
        return pears.stream()
                .filter(Pear::ripe)       // 8 pears in, the 5 ripe ones out
                .map(Pear::press)         // 5 pears in, 5 amounts of juice out
                .reduce(0, Integer::sum); // 5 amounts in, 1 total out
    }

    public static void main(String[] args) {
        List<Pear> pears = List.of(
                new Pear(160, true),
                new Pear(150, false),
                new Pear(120, true),
                new Pear(180, true),
                new Pear(170, false),
                new Pear(140, true),
                new Pear(130, false),
                new Pear(200, true));

        System.out.println(jugMillilitres(pears) + " ml");
    }
}
