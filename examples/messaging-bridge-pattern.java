import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;
import com.rabbitmq.client.AMQP;
import com.rabbitmq.client.Channel;
import jakarta.jms.*;

record Dispatch(int rye) {}

final class MillToBakery {
    private final XmlMapper xml = new XmlMapper();
    private final ObjectMapper json = new ObjectMapper();

    void run(ConnectionFactory mill, com.rabbitmq.client.Connection bakery) throws Exception {
        try (JMSContext jms = mill.createContext(JMSContext.SESSION_TRANSACTED);
             Channel amqp = bakery.createChannel()) {
            JMSConsumer dispatches = jms.createConsumer(jms.createQueue("mill.dispatch"));
            amqp.confirmSelect();

            // Receive from the mill's own queue, as any JMS consumer would
            for (Message in; (in = dispatches.receive()) != null; ) {
                // Translate: <dispatch><rye>40</rye></dispatch> becomes {"rye":40}
                Dispatch dispatch = xml.readValue(in.getBody(String.class), Dispatch.class);
                byte[] body = json.writeValueAsBytes(dispatch);

                // Keep the original id so the bakery can drop duplicates
                var props = new AMQP.BasicProperties.Builder()
                        .messageId(in.getJMSMessageID())
                        .contentType("application/json")
                        .deliveryMode(2)
                        .build();

                // Relay to the bakery's own exchange
                amqp.basicPublish("bakery", "flour.dispatched", props, body);
                amqp.waitForConfirmsOrDie(5_000);
                // Remove from the mill only once the bakery's broker has it
                jms.commit();
            }
        }
    }
}
