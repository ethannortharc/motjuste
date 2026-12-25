import java.util.List;
import java.util.function.Predicate;

record Button(String colour, String shape) {}

@FunctionalInterface
interface Filterer<C, E> {
  C by(Predicate<? super E> criterion); // C is the container type itself
}

record ButtonTray(List<Button> buttons) {
  ButtonTray {
    buttons = List.copyOf(buttons);
  }

  Filterer<ButtonTray, Button> filtered() {
    // the criterion comes from the caller; the answer is a new, narrower tray
    return criterion -> new ButtonTray(buttons.stream().filter(criterion).toList());
  }
}

class Haberdashery {
  static ButtonTray blueSquares(ButtonTray tray) {
    Predicate<Button> blue = b -> b.colour().equals("blue");
    Predicate<Button> square = b -> b.shape().equals("square");

    // each result is a ButtonTray again, so it can be narrowed again
    return tray.filtered().by(blue).filtered().by(square);
  }
}
