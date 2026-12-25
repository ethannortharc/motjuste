abstract class MapMarker {
    private volatile double x;
    void moveTo(double x) { this.x = x; }
    double x() { return x; }
    abstract void onClick();
}

class FerryMarker extends MapMarker {      // first half: inherits from MapMarker
    private FerryEngine engine;            // and holds the other half
    void join(FerryEngine engine) { this.engine = engine; }
    @Override void onClick() { engine.pause(); }   // click handled by the engine half
}

class FerryEngine extends Thread {         // second half: inherits from Thread
    private final FerryMarker marker;      // and holds the first half
    private volatile boolean paused;
    FerryEngine(FerryMarker marker) { this.marker = marker; }
    void pause() { paused = true; }

    @Override public void run() {
        try {
            while (true) {
                if (!paused) marker.moveTo(marker.x() + 1);   // movement shown by the marker half
                Thread.sleep(40);
            }
        } catch (InterruptedException e) {
            // interrupted: the ferry is out of service
        }
    }
}

class Harbour {
    public static void main(String[] args) throws InterruptedException {
        var marker = new FerryMarker();
        var engine = new FerryEngine(marker);
        marker.join(engine);               // linked both ways: one ferry
        engine.start();
        Thread.sleep(400);
        marker.onClick();
        engine.interrupt();
    }
}
