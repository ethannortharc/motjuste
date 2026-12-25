package port.tides; // a package that holds only the interface

import java.time.LocalTime;

public interface TideSource {
    double depthAt(LocalTime time);
}

package port.ferries;

import java.time.LocalTime;
import port.tides.TideSource; // the client's only dependency on tides

public final class FerryPlanner {
    private final TideSource tides;

    public FerryPlanner(TideSource tides) { // any implementation fits here
        this.tides = tides;
    }

    public boolean canSail(LocalTime departure) {
        return tides.depthAt(departure) >= 2.0;
    }
}

package port.gauge; // the implementation lives elsewhere and points back

import java.time.LocalTime;
import java.util.NavigableMap;
import port.tides.TideSource;

public final class BuoyGauge implements TideSource {
    private final NavigableMap<LocalTime, Double> readings;

    public BuoyGauge(NavigableMap<LocalTime, Double> readings) {
        this.readings = readings;
    }

    @Override public double depthAt(LocalTime time) {
        return readings.floorEntry(time).getValue();
    }
}
