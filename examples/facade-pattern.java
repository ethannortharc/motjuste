public final class ParcelDesk {
    private final Scale scale;
    private final Tariff tariff;
    private final Customs customs;
    private final Labels labels;
    private final Courier courier;

    public ParcelDesk(Scale scale, Tariff tariff, Customs customs,
                      Labels labels, Courier courier) {
        this.scale = scale;
        this.tariff = tariff;
        this.customs = customs;
        this.labels = labels;
        this.courier = courier;
    }

    // The one simple entry point; the desk knows the order, the machines do the work.
    public TrackingId send(Parcel parcel) {
        Weight weight = scale.weigh(parcel);
        Money postage = tariff.price(weight, parcel.destination());
        Declaration declaration = customs.declare(parcel);
        Label label = labels.print(parcel, postage, declaration);
        return courier.book(label);
    }
}

class Checkout {
    private final ParcelDesk desk;

    Checkout(ParcelDesk desk) {
        this.desk = desk;
    }

    TrackingId complete(Order order) {
        return desk.send(order.parcel()); // one call, no Scale, Tariff or Customs in sight
    }
}

class Dispatcher {
    void divert(Courier courier, TrackingId id, Address depot) {
        courier.reroute(id, depot); // the subsystem stays reachable for rarer needs
    }
}
