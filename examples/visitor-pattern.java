import java.util.List;

interface FarmVisitor<R> { // one visit method per element type
    R visitBarn(Barn barn);
    R visitSilo(Silo silo);
    R visitMill(Mill mill);
}

interface Building {
    <R> R accept(FarmVisitor<R> v);
}

record Barn(int floorArea) implements Building {
    public <R> R accept(FarmVisitor<R> v) { return v.visitBarn(this); } // the element picks the method
}
record Silo(int tonnes) implements Building {
    public <R> R accept(FarmVisitor<R> v) { return v.visitSilo(this); }
}
record Mill(int height) implements Building {
    public <R> R accept(FarmVisitor<R> v) { return v.visitMill(this); }
}

class Insurer implements FarmVisitor<Integer> {
    public Integer visitBarn(Barn barn) { return barn.floorArea() * 200; }
    public Integer visitSilo(Silo silo) { return silo.tonnes() * 250; }
    public Integer visitMill(Mill mill) { return mill.height() * 7_000; }
}
class FireOfficer implements FarmVisitor<Integer> { // new operation, no building class touched
    public Integer visitBarn(Barn barn) { return barn.floorArea() / 100; }
    public Integer visitSilo(Silo silo) { return 1; }
    public Integer visitMill(Mill mill) { return mill.height() / 10; }
}

class AlderFarm {
    public static void main(String[] args) {
        List<Building> farm = List.of(new Barn(400), new Silo(100), new Mill(20));
        for (FarmVisitor<Integer> v : List.of(new Insurer(), new FireOfficer()))
            System.out.println(farm.stream().mapToInt(b -> b.accept(v)).sum()); // 245000, then 7
    }
}
