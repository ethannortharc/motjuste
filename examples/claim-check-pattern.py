import json
import uuid

import boto3

s3 = boto3.client("s3")
sqs = boto3.client("sqs")

BUCKET = "whale-scans"
QUEUE_URL = sqs.get_queue_url(QueueName="museum-lab")["QueueUrl"]


def send_scan(path: str) -> None:
    key = f"scans/{uuid.uuid4()}.ply"
    s3.upload_file(path, BUCKET, key)  # the full 2.4 GB goes to the store
    sqs.send_message(
        QueueUrl=QUEUE_URL,
        MessageBody=json.dumps({"scan_key": key}),  # the queue gets only the reference
    )


def receive_scans(target: str) -> None:
    response = sqs.receive_message(
        QueueUrl=QUEUE_URL, MaxNumberOfMessages=1, WaitTimeSeconds=20
    )
    for message in response.get("Messages", []):
        key = json.loads(message["Body"])["scan_key"]
        s3.download_file(BUCKET, key, target)  # the reference is redeemed at the store
        sqs.delete_message(
            QueueUrl=QUEUE_URL, ReceiptHandle=message["ReceiptHandle"]
        )
