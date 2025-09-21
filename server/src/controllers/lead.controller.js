import Lead from "../models/Lead.js";

export const listByAgent = async (req, res) => {
  const { agentId } = req.params;
  const leads = await Lead.find({ assignedTo: agentId }).sort({ createdAt: -1 });
  res.json(leads);
};

export const listBatches = async (req, res) => {
  const batches = await Lead.aggregate([
    { $group: { _id: "$batchId", count: { $sum: 1 }, createdAt: { $first: "$createdAt" } } },
    { $sort: { createdAt: -1 } }
  ]);
  res.json(batches);
};
