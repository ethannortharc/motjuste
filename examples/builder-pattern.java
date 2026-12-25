import java.util.*;

interface LighthouseBuilder {
    LighthouseBuilder foundation(int depth);
    LighthouseBuilder tower(int height);
    LighthouseBuilder gallery();
    LighthouseBuilder lamp(String color);
    Lighthouse build();
}

record Lighthouse(List<String> parts) {}

final class StoneCrew implements LighthouseBuilder {
    private final List<String> parts = new ArrayList<>();
    public StoneCrew foundation(int depth) { parts.add(depth + " m granite plinth"); return this; } // each step adds one part
    public StoneCrew tower(int height) { parts.add(height + " m masonry tower"); return this; }
    public StoneCrew gallery() { parts.add("corbelled gallery"); return this; }
    public StoneCrew lamp(String color) { parts.add(color + " lamp under a dome"); return this; }
    public Lighthouse build() { return new Lighthouse(List.copyOf(parts)); } // only now does a Lighthouse exist
}

final class SteelCrew implements LighthouseBuilder {
    private final List<String> parts = new ArrayList<>();
    public SteelCrew foundation(int depth) { parts.add(depth + " m screw piles"); return this; } // same step, different part
    public SteelCrew tower(int height) { parts.add(height + " m lattice tower"); return this; }
    public SteelCrew gallery() { parts.add("bolted gallery"); return this; }
    public SteelCrew lamp(String color) { parts.add(color + " lamp under a cone"); return this; }
    public Lighthouse build() { return new Lighthouse(List.copyOf(parts)); }
}

class Harbour {
    static Lighthouse raise(LighthouseBuilder crew) { // one process, unaware of stone or steel
        return crew.foundation(6).tower(24).gallery().lamp("white").build();
    }
    public static void main(String[] args) {
        Lighthouse gullRock = raise(new StoneCrew());
        Lighthouse ternShoal = raise(new SteelCrew());
    }
}
