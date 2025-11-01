import { Router } from "express";
import User from "../models/User.js";
const r = Router();

r.get("/", async (_req,res)=> res.json(await User.find()));
r.get("/:id", async (req,res)=> res.json(await User.findById(req.params.id)));
r.post("/", async (req,res)=> res.status(201).json(await User.create(req.body)));
r.put("/:id", async (req,res)=> res.json(await User.findByIdAndUpdate(req.params.id, {...req.body, updated:new Date()}, {new:true})));
r.delete("/:id", async (req,res)=> { await User.findByIdAndDelete(req.params.id); res.sendStatus(204); });
r.delete("/", async (_req,res)=> { await User.deleteMany({}); res.sendStatus(204); });

export default r;