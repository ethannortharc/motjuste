import java.util.ArrayList;
import java.util.List;

abstract class IcePop {
    // The whole recipe lives here; final, so no pop can reorder it.
    public final List<String> make() {
        List<String> pop = new ArrayList<>();
        boilSyrup(pop);
        addFlavour(pop); // open step: runs the subclass's version
        freeze(pop);
        dip(pop);        // open step: runs the subclass's version
        wrap(pop);
        return pop;
    }

    private void boilSyrup(List<String> pop) { pop.add("syrup"); }
    private void freeze(List<String> pop)    { pop.add("frozen at -18 C"); }
    private void wrap(List<String> pop)      { pop.add("paper wrapper"); }

    // Subclasses must fill these in, and can change nothing else.
    protected abstract void addFlavour(List<String> pop);
    protected abstract void dip(List<String> pop);
}

class LemonPop extends IcePop {
    @Override protected void addFlavour(List<String> pop) { pop.add("lemon juice"); }
    @Override protected void dip(List<String> pop)        { pop.add("white chocolate"); }
}

class BerryPop extends IcePop {
    @Override protected void addFlavour(List<String> pop) { pop.add("raspberries"); }
    @Override protected void dip(List<String> pop)        { pop.add("dark chocolate"); }
}

class MintPop extends IcePop {
    @Override protected void addFlavour(List<String> pop) { pop.add("mint leaves"); }
    @Override protected void dip(List<String> pop)        { pop.add("chopped pistachio"); }
}
