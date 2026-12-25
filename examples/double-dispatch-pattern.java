interface Craft {
    String meet(Craft other);
    String metByKayak(Kayak kayak);
    String metByFerry(Ferry ferry);
    String metBySwan(Swan swan);
}

record Kayak() implements Craft {
    public String meet(Craft other) { return other.metByKayak(this); }
    public String metByKayak(Kayak kayak) { return "both wave"; }
    public String metByFerry(Ferry ferry) { return "ferry slows"; }
    public String metBySwan(Swan swan) { return "swan hisses"; }
}

record Ferry() implements Craft {
    // Second dispatch: we know we are a Ferry, now other's runtime type decides.
    public String meet(Craft other) { return other.metByFerry(this); }
    public String metByKayak(Kayak kayak) { return "kayak waits"; }
    public String metByFerry(Ferry ferry) { return "keep right"; }
    public String metBySwan(Swan swan) { return "swan crosses"; }
}

record Swan() implements Craft {
    public String meet(Craft other) { return other.metBySwan(this); }
    public String metByKayak(Kayak kayak) { return "kayak curves"; }
    // Both types are settled here: a Ferry met a Swan.
    public String metByFerry(Ferry ferry) { return "ferry stops"; }
    public String metBySwan(Swan swan) { return "both bow"; }
}

class RightOfWay {
    public static void main(String[] args) {
        Craft a = new Ferry();
        Craft b = new Swan();
        // First dispatch: a's runtime type selects Ferry.meet.
        System.out.println(a.meet(b));
    }
}
