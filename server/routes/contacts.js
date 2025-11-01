import { Router } from "express";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";

const r = Router();
const { ObjectId } = mongoose.Types;

// GET all
r.get("/", async (_req, res) => {
  const items = await Contact.find();
  res.json(items);
});

// GET by id
r.get("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: "Invalid id" });

  const item = await Contact.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
});

// POST create
r.post("/", async (req, res) => {
  try {
    const created = await Contact.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update by id
r.put("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: "Invalid id" });

  try {
    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE by id
r.delete("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id))
    return res.status(400).json({ message: "Invalid id" });

  await Contact.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

// DELETE all
r.delete("/", async (_req, res) => {
  await Contact.deleteMany({});
  res.sendStatus(204);
});

export default r;
