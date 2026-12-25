import java.util.ArrayList;
import java.util.List;

interface Entity { void update(); }

class Gull implements Entity {
    private int x = 0; // state survives until the next frame
    public void update() { x = x % 720 + 90; } // one frame of behaviour, then return
}

class Lamp implements Entity {
    private int angle = 0;
    public void update() { angle = angle % 160 + 20; }
}

class Boat implements Entity {
    private int x = 700;
    public void update() { x = x > 220 ? x - 60 : 640; }
}

class Fish implements Entity {
    private int stroke = 0, depth = 0;
    public void update() {
        stroke = stroke % 8 + 1;
        depth = stroke * (8 - stroke);
    }
}

class Harbour {
    private final List<Entity> entities =
        new ArrayList<>(List.of(new Gull(), new Lamp(), new Boat(), new Fish()));

    void add(Entity e) { entities.add(e); } // a crab joins here, the loop stays as it is
    void remove(Entity e) { entities.remove(e); }

    void tick() {
        for (Entity e : List.copyOf(entities)) e.update(); // every object, once per frame
    }
}
