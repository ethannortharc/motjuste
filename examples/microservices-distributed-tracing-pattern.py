import httpx
from fastapi import FastAPI, HTTPException, Request
from opentelemetry import propagate, trace
from opentelemetry.trace import SpanKind, StatusCode

app = FastAPI()
tracer = trace.get_tracer("fares")


@app.get("/quotes/{crossing}")
async def quote(crossing: str, request: Request):
    # Continue the caller's trace: same trace id, caller's span as parent
    ctx = propagate.extract(request.headers)
    with tracer.start_as_current_span("quote price", context=ctx, kind=SpanKind.SERVER):
        return {"crossing": crossing, "total": 84 + await port_fees(crossing)}


async def port_fees(crossing: str) -> int:
    async with httpx.AsyncClient(base_url="http://port-fees", timeout=0.8) as client:
        for attempt in range(1, 4):
            # Each try is its own span, so a slow retry is visible in the trace
            with tracer.start_as_current_span("GET /fees", kind=SpanKind.CLIENT) as span:
                span.set_attribute("attempt", attempt)
                headers: dict[str, str] = {}
                propagate.inject(headers)  # Pass the trace id on to port-fees
                try:
                    res = await client.get(f"/fees/{crossing}", headers=headers)
                    res.raise_for_status()
                    return res.json()["amount"]
                except httpx.TimeoutException as err:
                    span.record_exception(err)  # Mark where the time was lost
                    span.set_status(StatusCode.ERROR, "timed out")
    raise HTTPException(504, "port-fees did not answer")
