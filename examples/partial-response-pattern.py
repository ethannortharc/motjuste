import json

import httpx
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

from harbour import book_boat, work_out_day

app = FastAPI()


@app.get("/forecast")
async def forecast(days: int = 7, fields: str = "tide,wind,salt"):
    wanted = {"day", *fields.split(",")}

    async def portions():
        for offset in range(days):
            full = await work_out_day(offset)
            # Keep only the fields the client asked for.
            row = {key: value for key, value in full.items() if key in wanted}
            # Send this day now; later days are not worked out yet.
            yield json.dumps(row) + "\n"

    return StreamingResponse(portions(), media_type="application/x-ndjson")


async def book_week(base_url: str) -> None:
    query = {"days": 7, "fields": "tide"}
    async with httpx.AsyncClient(base_url=base_url, timeout=None) as client:
        async with client.stream("GET", "/forecast", params=query) as response:
            response.raise_for_status()
            # Each day is used as it lands, while the response is still open.
            async for line in response.aiter_lines():
                row = json.loads(line)
                high = max(row["tide"], key=lambda t: t["metres"])
                if high["metres"] >= 2.0:
                    await book_boat(row["day"], high["time"])
