import java.util.List;

interface PlantVisitor {} // empty base: names no plant, so no cycle can form

interface CactusVisitor extends PlantVisitor { void visit(Cactus cactus); } // one narrow interface per plant
interface FernVisitor extends PlantVisitor { void visit(Fern fern); }
interface OrchidVisitor extends PlantVisitor { void visit(Orchid orchid); }

interface Plant { void accept(PlantVisitor visitor); }

record Cactus() implements Plant {
    public void accept(PlantVisitor visitor) {
        if (visitor instanceof CactusVisitor v) v.visit(this); // knows only its own interface
    }
}
record Fern() implements Plant {
    public void accept(PlantVisitor visitor) {
        if (visitor instanceof FernVisitor v) v.visit(this);
    }
}
record Orchid() implements Plant {
    public void accept(PlantVisitor visitor) {
        if (visitor instanceof OrchidVisitor v) v.visit(this);
    }
}

class Watering implements FernVisitor, OrchidVisitor { // no CactusVisitor: cacti are skipped
    public void visit(Fern fern) { System.out.println("fern: 300 ml"); }
    public void visit(Orchid orchid) { System.out.println("orchid: 80 ml"); }
}
class Repotting implements CactusVisitor, FernVisitor { // new operation, no plant was edited
    public void visit(Cactus cactus) { System.out.println("cactus: 14 cm pot"); }
    public void visit(Fern fern) { System.out.println("fern: 18 cm pot"); }
}

class TuesdayRound {
    public static void main(String[] args) {
        List<Plant> shelf = List.of(new Cactus(), new Fern(), new Orchid());
        for (PlantVisitor job : List.of(new Watering(), new Repotting()))
            shelf.forEach(plant -> plant.accept(job));
    }
}
