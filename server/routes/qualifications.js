import { Router } from "express";
import Qualification from "../models/Qualification.js";
const r = Router();

r.get("/", async (_req,res)=> res.json(await Qualification.find()));
r.get("/:id", async (req,res)=> res.json(await Qualification.findById(req.params.id)));
r.post("/", async (req,res)=> res.status(201).json(await Qualification.create(req.body)));
r.put("/:id", async (req,res)=> res.json(await Qualification.findByIdAndUpdate(req.params.id, req.body, {new:true})));
r.delete("/:id", async (req,res)=> { await Qualification.findByIdAndDelete(req.params.id); res.sendStatus(204); });
r.delete("/", async (_req,res)=> { await Qualification.deleteMany({}); res.sendStatus(204); });

export default r;