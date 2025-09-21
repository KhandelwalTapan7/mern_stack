import { parse } from "csv-parse/sync";
import * as XLSX from "xlsx";
import Agent from "../models/Agent.js";
import Lead from "../models/Lead.js";

function normaliseRow(row) {
  const firstName = String(row.FirstName || row.firstname || row.first_name || "").trim();
  const phone = String(row.Phone || row.phone || "").trim();
  const notes = String(row.Notes || row.notes || "").trim();
  if (!firstName || !phone) return null;
  return { firstName, phone, notes };
}

function distributeEvenly(items, agents) {
  const out = [];
  let idx = 0;
  for (const item of items) {
    const agent = agents[idx % agents.length];
    out.push({ ...item, agentId: agent._id });
    idx++;
  }
  return out;
}

export const uploadList = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const agents = await Agent.find().sort({ createdAt: 1 }).limit(5);
  if (agents.length < 5) return res.status(400).json({ message: "Need at least 5 agents to distribute" });

  let rows = [];
  const name = req.file.originalname.toLowerCase();
  try {
    if (name.endsWith(".csv")) {
      const text = req.file.buffer.toString("utf8");
      const records = parse(text, { columns: true, skip_empty_lines: true });
      rows = records.map(normaliseRow).filter(Boolean);
    } else {
      const wb = XLSX.read(req.file.buffer, { type: "buffer" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const records = XLSX.utils.sheet_to_json(sheet);
      rows = records.map(normaliseRow).filter(Boolean);
    }
  } catch {
    return res.status(400).json({ message: "Invalid file format" });
  }

  if (!rows.length) return res.status(400).json({ message: "No valid rows found" });

  const batchId = "batch_" + Date.now();
  const distributed = distributeEvenly(rows, agents);

  const docs = distributed.map(r => ({
    firstName: r.firstName,
    phone: r.phone,
    notes: r.notes,
    assignedTo: r.agentId,
    batchId
  }));

  await Lead.insertMany(docs);

  const perAgent = await Promise.all(
    agents.map(async a => ({
      agent: a,
      leads: await Lead.find({ batchId, assignedTo: a._id }).lean()
    }))
  );

  res.status(201).json({ batchId, perAgent });
};
