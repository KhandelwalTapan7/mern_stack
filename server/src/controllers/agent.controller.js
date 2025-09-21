import bcrypt from "bcryptjs";
import Agent from "../models/Agent.js";

export const createAgent = async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) return res.status(400).json({ message: "Missing fields" });
  const exists = await Agent.findOne({ email });
  if (exists) return res.status(409).json({ message: "Agent email exists" });
  const passwordHash = await bcrypt.hash(password, 10);
  const agent = await Agent.create({ name, email, phone, passwordHash });
  res.status(201).json(agent);
};

export const listAgents = async (req, res) => {
  const agents = await Agent.find().sort({ createdAt: -1 });
  res.json(agents);
};

export const removeAgent = async (req, res) => {
  await Agent.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
