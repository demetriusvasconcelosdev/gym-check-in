import express from "express";
import { Gyms } from "./src/domain/gyms.js";
import { routes } from "./src/http/routes.js";
import { installSession } from "./src/http/session.js";
const app = express();
app.use(express.json());
installSession(app);
routes(app, new Gyms());
app.listen(3333, "127.0.0.1");
