import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

interface Canvas {
    void drawMesh(byte[] mesh, int x, int y, double size);
}

// Flyweight: the heavy 2 MB mesh, the same for every flower of a species
record FlowerModel(String species, byte[] mesh) {
    // Position and size are passed in on each call, never stored here
    void draw(Canvas canvas, int x, int y, double size) {
        canvas.drawMesh(mesh, x, y, size);
    }
}

final class FlowerModels {
    private final Map<String, FlowerModel> cache = new HashMap<>();
    private final Function<String, byte[]> loadMesh;

    FlowerModels(Function<String, byte[]> loadMesh) {
        this.loadMesh = loadMesh;
    }

    FlowerModel get(String species) {
        // Loads a species the first time, then returns the same instance
        return cache.computeIfAbsent(species, s -> new FlowerModel(s, loadMesh.apply(s)));
    }
}

// One of 360: its own x, y and size, plus a reference to a shared model
record Flower(FlowerModel model, int x, int y, double size) {}

record Meadow(List<Flower> flowers) {
    void draw(Canvas canvas) {
        for (Flower f : flowers) {
            f.model().draw(canvas, f.x(), f.y(), f.size());
        }
    }
}
