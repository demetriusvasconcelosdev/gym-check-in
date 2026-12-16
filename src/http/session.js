export function installSession(app) {
  app.use((req, res, next) => {
    req.owner =
      req.headers.cookie?.match(/(?:^|; )session=([0-9a-f-]{36})/)?.[1] ||
      crypto.randomUUID();
    res.cookie("session", req.owner, { httpOnly: true, sameSite: "strict" });
    next();
  });
}
