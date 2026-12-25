import json

import pika
import psycopg

DSN = "dbname=feeder"


def handle_meal(channel, method, properties, body):
    meal = json.loads(body)

    with psycopg.connect(DSN) as db:  # id and effect commit together, or not at all
        claim = db.execute(
            "INSERT INTO served_meals (message_id) VALUES (%s) "
            "ON CONFLICT (message_id) DO NOTHING",
            (properties.message_id,),  # set by the sender, e.g. "meal-208"; same on redelivery
        )
        if claim.rowcount == 1:  # 0 rows means already served: skip
            db.execute(
                "UPDATE bowls SET grams = grams + %s WHERE cat = %s",
                (meal["grams"], meal["cat"]),
            )

    channel.basic_ack(method.delivery_tag)  # after the commit; duplicates are acked too


connection = pika.BlockingConnection(pika.ConnectionParameters("localhost"))
channel = connection.channel()
channel.queue_declare(queue="meals", durable=True)
channel.basic_consume(queue="meals", on_message_callback=handle_meal)
channel.start_consuming()
