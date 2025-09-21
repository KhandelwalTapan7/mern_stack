import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listByAgent, listBatches } from "../controllers/lead.controller.js";

const r = Router();
r.use(auth);
r.get("/batches", listBatches);
r.get("/by-agent/:agentId", listByAgent);
export default r;
