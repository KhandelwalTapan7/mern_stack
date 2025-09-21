import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { createAgent, listAgents, removeAgent } from "../controllers/agent.controller.js";

const r = Router();
r.use(auth);
r.get("/", listAgents);
r.post("/", createAgent);
r.delete("/:id", removeAgent);
export default r;
