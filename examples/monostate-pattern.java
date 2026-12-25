class Thermostat {
    // The only state there is: one field on the class, none on the instances.
    private static volatile int target = 18;

    // Ordinary instance methods, so callers never see that the field is shared.
    public int getTarget() {
        return target;
    }

    public void setTarget(int degrees) {
        target = degrees;
    }
}

public class House {
    public static void main(String[] args) {
        // The constructor stays open: make as many as you like.
        Thermostat hall = new Thermostat();
        Thermostat attic = new Thermostat();
        Thermostat studio = new Thermostat();

        hall.setTarget(21);
        System.out.println(attic.getTarget());  // 21, set through hall
        System.out.println(studio.getTarget()); // 21, set through hall

        studio.setTarget(18);
        System.out.println(hall.getTarget());   // 18, set through studio

        System.out.println(hall == attic);      // false: separate objects
    }
}
