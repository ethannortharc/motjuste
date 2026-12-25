import express from "express";
import { stitchPhotos } from "./stitcher";

type Job = { state: "running" | "done" | "failed"; stitched: number; total: number };

const jobs = new Map<string, Job>();
const maps = new Map<string, Buffer>();
let nextId = 58;

const app = express();
app.use(express.json());

app.post("/maps", (req, res) => {
  const photos: string[] = req.body.photos;
  const id = String(nextId++);
  const job: Job = { state: "running", stitched: 0, total: photos.length };
  jobs.set(id, job);

  // Not awaited: the four minutes of stitching outlive this request.
  stitchPhotos(photos, (count) => { job.stitched = count; })
    .then((image) => { maps.set(id, image); job.state = "done"; })
    .catch(() => { job.state = "failed"; });

  // Reply at once: accepted, and here is where to ask.
  res.status(202).location(`/jobs/${id}`).set("Retry-After", "75").json({ id });
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) return void res.sendStatus(404);
  // Finished: send the client on to the result.
  if (job.state === "done") return void res.redirect(302, `/maps/${req.params.id}`);
  // Otherwise the check itself succeeds and reports progress or failure.
  if (job.state === "running") res.set("Retry-After", "75");
  res.status(200).json(job);
});

app.get("/maps/:id", (req, res) => {
  const image = maps.get(req.params.id);
  if (!image) return void res.sendStatus(404);
  res.type("png").send(image);
});

app.listen(8080);
