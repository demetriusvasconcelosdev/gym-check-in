export function routes(app, gyms) {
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
  app.use((err, req, res, next) =>
    res.status(400).json({ error: err.message }),
  );
}
