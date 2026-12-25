import asyncio
from datetime import datetime, timedelta, timezone

from move.services import ferry_line, piano_tuner, van_hire

SERVICES = {"van": van_hire, "ferry": ferry_line, "tuner": piano_tuner}
MAX_TRIES = 3

# Agent: the only code that talks to an outside firm; the key makes repeats safe.
async def agent(job: str, step: str, action: str) -> None:
    async with asyncio.timeout(10):
        await getattr(SERVICES[step], action)(key=f"{job}:{step}")

# Scheduler: records the intent and its deadline before the call, the result after.
async def run_step(store, job: str, step: str, action: str) -> None:
    due = datetime.now(timezone.utc) + timedelta(minutes=5)
    await store.start(job, step, action, due)
    try:
        await agent(job, step, action)
    except (TimeoutError, ConnectionError):
        return  # The row stays open, so it will become overdue.
    await store.finish(job, step, action)

async def run_all(store, job: str, action: str) -> None:
    await asyncio.gather(*(run_step(store, job, s, action) for s in SERVICES))

# Supervisor: reads only the store, and asks the Scheduler to recover.
async def supervise(store) -> None:
    while True:
        for row in await store.overdue(datetime.now(timezone.utc)):
            if row.action == "book" and row.tries < MAX_TRIES:
                await run_step(store, row.job, row.step, "book")
            else:
                await run_all(store, row.job, "cancel")  # One step lost: undo them all.
        await asyncio.sleep(30)
