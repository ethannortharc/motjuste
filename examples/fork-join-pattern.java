import java.util.concurrent.ForkJoinPool;
import java.util.concurrent.RecursiveTask;

class SealCount extends RecursiveTask<Integer> {
    private static final int SMALL_ENOUGH = 250;

    private final int[] sealsPerMetre;
    private final int from, to;

    SealCount(int[] sealsPerMetre, int from, int to) {
        this.sealsPerMetre = sealsPerMetre;
        this.from = from;
        this.to = to;
    }

    @Override
    protected Integer compute() {
        if (to - from <= SMALL_ENOUGH) {
            int seals = 0;
            for (int m = from; m < to; m++) seals += sealsPerMetre[m];
            return seals;
        }
        int middle = (from + to) >>> 1;
        var left = new SealCount(sealsPerMetre, from, middle);
        var right = new SealCount(sealsPerMetre, middle, to);

        left.fork();                        // queue the left half; an idle thread can steal it
        int rightSeals = right.compute();   // keep this thread busy with the right half
        return left.join() + rightSeals;    // wait for the left half, then merge
    }

    static int countBeach(int[] sealsPerMetre) {
        try (var pool = new ForkJoinPool(4)) {
            return pool.invoke(new SealCount(sealsPerMetre, 0, sealsPerMetre.length));
        }
    }
}
