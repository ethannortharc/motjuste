import java.util.HashMap;
import java.util.Map;

final class Synth {
    private int[] knobs = {28, 61, 7, 76}; // pitch, cutoff, drive, echo

    void turn(int knob, int value) { knobs[knob] = value; }

    Patch save() { return new Patch(knobs); }                    // seal a copy of the state

    void restore(Patch patch) { knobs = patch.knobs.clone(); }   // only Synth can read it back

    static final class Patch {
        private final int[] knobs;                               // private: opaque to the rack
        private Patch(int[] knobs) { this.knobs = knobs.clone(); }
    }
}

final class Rack {
    private final Map<String, Synth.Patch> patches = new HashMap<>();

    void keep(String name, Synth.Patch patch) { patches.put(name, patch); } // stores, never opens

    Synth.Patch get(String name) { return patches.get(name); }
}

class Session {
    public static void main(String[] args) {
        Synth synth = new Synth();
        Rack rack = new Rack();

        rack.keep("chorus", synth.save());

        synth.turn(0, 83);
        synth.turn(2, 74);

        synth.restore(rack.get("chorus"));                       // every knob is back where it was
    }
}
