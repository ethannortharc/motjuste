import os

from flask import Flask, abort, jsonify, request
from itsdangerous import BadSignature, URLSafeTimedSerializer

app = Flask(__name__)
# Every server shares this key; none of them has a session table.
signer = URLSafeTimedSerializer(os.environ["TAG_KEY"])
FIELDS = {"route", "cabin", "deck"}
ONE_HOUR = 3600


def read_tag() -> dict:
    try:
        # All that is known about Ines arrives with her request.
        return signer.loads(request.cookies.get("tag", ""), max_age=ONE_HOUR)
    except BadSignature:
        abort(401)


@app.post("/booking/<field>")
def fill_in(field: str):
    if field not in FIELDS:
        abort(404)
    tag = read_tag()
    tag[field] = request.form["value"]

    response = jsonify(tag)
    # The updated state goes back to her browser; the server forgets it.
    response.set_cookie(
        "tag", signer.dumps(tag), max_age=ONE_HOUR,
        httponly=True, secure=True, samesite="Lax",
    )
    return response
