import { Router } from "express";
import { login, seedAdmin } from "../controllers/auth.controller.js";

const r = Router();
r.post("/seed-admin", seedAdmin);
r.post("/login", login);
export default r;
