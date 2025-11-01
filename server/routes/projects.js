import { Router } from "express";
import Project from "../models/Project.js";
const r = Router();

r.get("/", async (_req,res)=> res.json(await Project.find()));
r.get("/:id", async (req,res)=> res.json(await Project.findById(req.params.id)));
r.post("/", async (req,res)=> res.status(201).json(await Project.create(req.body)));
r.put("/:id", async (req,res)=> res.json(await Project.findByIdAndUpdate(req.params.id, req.body, {new:true})));
r.delete("/:id", async (req,res)=> { await Project.findByIdAndDelete(req.params.id); res.sendStatus(204); });
r.delete("/", async (_req,res)=> { await Project.deleteMany({}); res.sendStatus(204); });

export default r;