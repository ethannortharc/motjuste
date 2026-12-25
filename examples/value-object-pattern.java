// A record has final fields, and equals/hashCode built from all of them.
record Colour(int red, int green, int blue) {

    Colour {
        for (int channel : new int[] {red, green, blue}) {
            if (channel < 0 || channel > 255) {
                throw new IllegalArgumentException("channel out of range: " + channel);
            }
        }
    }

    Colour addGreen(int amount) {
        return new Colour(red, green + amount, blue); // a change is a new object
    }
}

class PaintShop {
    public static void main(String[] args) {
        Colour monday = new Colour(226, 88, 52);
        Colour thursday = new Colour(226, 88, 52);

        System.out.println(monday.equals(thursday)); // true: same values, so equal

        Colour greener = thursday.addGreen(52);

        System.out.println(greener);                  // Colour[red=226, green=140, blue=52]
        System.out.println(thursday.green());         // 88: the original is untouched
        System.out.println(greener.equals(thursday)); // false: one value differs
    }
}
