import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

public class QuayBoard {

    // Fields the board does not know are skipped instead of raising an error.
    @JsonIgnoreProperties(ignoreUnknown = true)
    record Departure(
            // Only what the board shows is declared, and only that is required.
            @JsonProperty(required = true) String ship,
            @JsonProperty(required = true) String departs,
            @JsonProperty(required = true) int pier) {}

    private static final ObjectMapper JSON = new ObjectMapper();

    static String show(String message) throws JsonProcessingException {
        Departure next = JSON.readValue(message, Departure.class);
        return "%s  %s  pier %d".formatted(next.ship(), next.departs(), next.pier());
    }

    public static void main(String[] args) throws JsonProcessingException {
        String v1 = """
            {"ship": "Marrow", "departs": "14:20", "pier": 3}
            """;
        String v3 = """
            {"ship": "Marrow", "hull": "catamaran", "departs": "14:20",
             "crewCount": 6, "co2Kg": 212, "pier": 3, "bikeDecks": [2, 4]}
            """;

        System.out.println(show(v1));
        // Four new fields later, the same reader gives the same line.
        System.out.println(show(v3));
    }
}
