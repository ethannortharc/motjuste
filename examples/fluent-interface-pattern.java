package yard;

import static yard.Boat.aBoat;
import static yard.Paint.RED;
import static yard.Rig.TWO_SAILS;

enum Paint { BARE, RED }
enum Rig { NO_SAILS, TWO_SAILS }

class Boat {
    private final int number = 7;
    private Paint paint = Paint.BARE;
    private Rig rig = Rig.NO_SAILS;

    static Boat aBoat() {
        return new Boat(); // opens the sentence
    }

    Boat painted(Paint paint) {
        this.paint = paint;
        return this; // the same boat, ready for the next dot
    }

    Boat with(Rig rig) {
        this.rig = rig;
        return this; // and again
    }

    void launch() { // returns nothing: the full stop
        System.out.printf("No. %d afloat: %s, %s%n", number, paint, rig);
    }
}

class Yard {
    public static void main(String[] args) {
        aBoat().painted(RED).with(TWO_SAILS).launch(); // reads as one sentence
    }
}
