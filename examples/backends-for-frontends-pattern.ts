import express from "express";
import { sailings, seats, fares, weather } from "@skarra/service-clients";

// Phone backend: its own service, trimmed to the two fields the phone shows
const phone = express();
phone.get("/next-boat", async (_req, res) => {
  const next = await sailings.next();
  res.json({ leaves: next.departsAt, pier: next.pier });
});
phone.listen(4001);

// Web backend: its own service, joins three sources into one full page
const web = express();
web.get("/timetable", async (_req, res) => {
  const [today, free, prices] = await Promise.all([
    sailings.today(),
    seats.today(),
    fares.today(),
  ]);
  res.json({ sailings: today, seats: free, fares: prices });
});
web.listen(4002);

// Chat backend: its own service, answers with one ready-made sentence
const chat = express();
chat.use(express.json());
chat.post("/ask", async (req, res) => {
  const { extra } = req.body as { extra: string };
  const [sea, price] = await Promise.all([weather.sea(), fares.extra(extra)]);
  res.json({ say: `${sea.summary}. A ${extra} is €${price.amount}.` });
});
chat.listen(4003);
