import jakarta.persistence.*;

@Entity
@Table(name = "vessel")
@Inheritance(strategy = InheritanceType.JOINED) // one table per class, joined by key
abstract class Vessel {
    @Id
    Long id;
    String name;
    @Column(name = "length_m")
    int lengthM;
    int built;
}

@Entity
@Table(name = "ferry")
@PrimaryKeyJoinColumn(name = "id") // ferry.id is also the key of its vessel row
class Ferry extends Vessel {
    @Column(name = "car_lanes")
    int carLanes;
    int decks;
}

@Entity
@Table(name = "tug")
@PrimaryKeyJoinColumn(name = "id") // tug.id is also the key of its vessel row
class Tug extends Vessel {
    @Column(name = "pull_t")
    int pullT;
    int winches;
}

class BoatRegister {
    Tug loadBramble(EntityManager em) {
        return em.find(Tug.class, 4L); // reads vessel JOIN tug on id = 4
    }
}
