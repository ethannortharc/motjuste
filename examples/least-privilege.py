import json
import boto3

BUCKET = "fernhill-billing"
ROLE = "arn:aws:iam::123456789012:role/night-mailer"


def lend_keys(month: str):
    arn = f"arn:aws:s3:::{BUCKET}"
    policy = {
        "Version": "2012-10-17",
        # Two exact actions on two exact prefixes; anything unlisted is denied.
        "Statement": [
            {"Effect": "Allow", "Action": "s3:GetObject", "Resource": f"{arn}/invoices/{month}/*"},
            {"Effect": "Allow", "Action": "s3:PutObject", "Resource": f"{arn}/outbox/{month}/*"},
        ],
    }
    creds = boto3.client("sts").assume_role(
        RoleArn=ROLE,
        RoleSessionName=f"mail-invoices-{month}",
        Policy=json.dumps(policy),  # narrows the role to this month's job
        DurationSeconds=900,  # the keys expire after 15 minutes
    )["Credentials"]
    return boto3.client(
        "s3",
        aws_access_key_id=creds["AccessKeyId"],
        aws_secret_access_key=creds["SecretAccessKey"],
        aws_session_token=creds["SessionToken"],
    )


def mail_invoices(month: str, invoice_ids: list[str]) -> None:
    s3 = lend_keys(month)  # recomputed for every run, never a standing key
    for invoice_id in invoice_ids:
        pdf = s3.get_object(Bucket=BUCKET, Key=f"invoices/{month}/{invoice_id}.pdf")
        s3.put_object(Bucket=BUCKET, Key=f"outbox/{month}/{invoice_id}.pdf", Body=pdf["Body"].read())
