import java.util.*;
import java.util.function.Function;
import java.util.stream.Stream;

interface Document {
  Object get(String key);
  void put(String key, Object value);
  <T> Stream<T> children(String key, Function<Map<String, Object>, T> wrap);
}
abstract class AbstractDocument implements Document {
  private final Map<String, Object> properties; // every node is just a map
  protected AbstractDocument(Map<String, Object> properties) { this.properties = properties; }
  public Object get(String key) { return properties.get(key); }
  public void put(String key, Object value) { properties.put(key, value); }
  @SuppressWarnings("unchecked")
  public <T> Stream<T> children(String key, Function<Map<String, Object>, T> wrap) {
    var nested = (List<Map<String, Object>>) properties.getOrDefault(key, List.of());
    return nested.stream().map(wrap); // nested maps become documents too
  }
}
interface HasWeight extends Document { // typed view over one key
  default double getWeight() { return ((Number) get("weight")).doubleValue(); }
}
interface HasParts extends Document { // typed view over the children
  default Stream<Part> getParts() { return children("parts", Part::new); }
}
class Part extends AbstractDocument implements HasWeight, HasParts {
  Part(Map<String, Object> properties) { super(properties); }
}
class Boatyard {
  public static void main(String[] args) {
    var sail = new HashMap<String, Object>(Map.of("area", "14 m²", "weight", 9, "cloth", "canvas"));
    var propeller = new HashMap<String, Object>(Map.of("blades", 3, "weight", 1.4));
    var engine = new HashMap<String, Object>(Map.of("fuel", "petrol", "weight", 26, "parts", List.of(propeller)));
    var petrel = new Part(new HashMap<>(Map.of("weight", 640, "parts", List.of(sail, engine))));
    new Part(sail).put("patched", "twice"); // a new property, no class changed
    petrel.getParts().forEach(part -> System.out.println(part.getWeight())); // 9.0, 26.0
  }
}
