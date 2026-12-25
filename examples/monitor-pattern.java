public final class LoafShelf {
    private static final int CAPACITY = 3;

    private int loaves = 0; // shared data: reachable only through the methods below

    public synchronized void put() throws InterruptedException { // the object takes its own lock
        while (loaves == CAPACITY) {
            wait(); // releases the lock while asleep, takes it again on waking
        }
        loaves++;
        notifyAll(); // wakes couriers waiting for a loaf
    }

    public synchronized void take() throws InterruptedException { // same lock: never runs alongside put()
        while (loaves == 0) {
            wait(); // lets a baker in, then checks the shelf again
        }
        loaves--;
        notifyAll(); // wakes bakers waiting for space
    }
}
