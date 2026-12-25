interface Light { void setLevel(int percent); }

class Bulb implements Light {
    public void setLevel(int percent) { System.out.println("filament at " + percent + "%"); }
}

class Neon implements Light {
    public void setLevel(int percent) { System.out.println("gas pulsed at " + percent + "%"); }
}

abstract class Control {
    private Light light; // the bridge: a control holds a Light, never a Bulb or a Neon

    Control(Light light) { this.light = light; }

    void fit(Light next) { this.light = next; } // the lamp is swapped at runtime

    protected void send(int percent) { light.setLevel(percent); } // the work is delegated across
}

class Switch extends Control { // a new control, and no lamp changes
    Switch(Light light) { super(light); }
    void on() { send(100); }
    void off() { send(0); }
}

class Dimmer extends Control {
    Dimmer(Light light) { super(light); }
    void turnTo(int percent) { send(Math.max(0, Math.min(100, percent))); }
}

class Room12 {
    public static void main(String[] args) {
        Dimmer dimmer = new Dimmer(new Bulb());
        dimmer.turnTo(60);
        dimmer.fit(new Neon());
        dimmer.turnTo(60); // same call, different lamp
    }
}
