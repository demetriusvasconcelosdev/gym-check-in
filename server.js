import express from "express";
const app = express();
app.use(express.json());
app.use((req, res, next) => {
  req.owner =
    req.headers.cookie?.match(/(?:^|; )session=([0-9a-f-]{36})/)?.[1] ||
    crypto.randomUUID();
  res.cookie("session", req.owner, { httpOnly: true, sameSite: "strict" });
  next();
});
import { Gyms } from "./domain.js";
const gyms = new Gyms();
app.get("/gyms", (_, res) => res.json([...gyms.places.values()]));
app.post("/gyms", ({ body }, res) =>
  res.status(201).json(gyms.register(body.name, body.lat, body.lon)),
);
app.post("/check-ins", ({ body, owner }, res) =>
  res.status(201).json(gyms.checkIn(owner, body.gym, body.lat, body.lon)),
);
app.patch("/check-ins/:id", ({ params }, res) =>
  res.json(gyms.validate(params.id)),
);
app.use((err, req, res, next) => res.status(400).json({ error: err.message }));
app.listen(3333, "127.0.0.1");
