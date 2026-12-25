record Reading(String gaugeId, Instant takenAt, double metres) {}

@Component
class GaugePoller {
    private final GaugeClient gauge;
    private final KafkaTemplate<String, Reading> kafka;
    private Instant lastSeen = Instant.EPOCH;

    GaugePoller(GaugeClient gauge, KafkaTemplate<String, Reading> kafka) {
        this.gauge = gauge;
        this.kafka = kafka;
    }

    @Scheduled(fixedDelay = 30_000) // the gauge cannot push, so ask every 30 s
    void poll() {
        for (Reading r : gauge.changesSince(lastSeen)) { // often empty: nothing to publish
            kafka.send("river-levels", r.gaugeId(), r).join(); // publish to the topic, not to a consumer
            lastSeen = r.takenAt(); // move on only after the broker has the message
        }
    }
}

@Component
class Siren {
    @KafkaListener(topics = "river-levels", groupId = "siren") // own group, own position in the topic
    void on(Reading r) {
        if (r.metres() > 3.0) sound();
    }

    private void sound() { System.out.println("Siren on"); }
}

@Component
class FerryBoard {
    @KafkaListener(topics = "river-levels", groupId = "ferry-board") // gets every reading too, at its own pace
    void on(Reading r) {
        System.out.printf("Water level %.2f m%n", r.metres());
    }
}
