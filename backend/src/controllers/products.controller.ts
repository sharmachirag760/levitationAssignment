import { Response } from "express";
import Product from "../models/Product";
import { AuthReq } from "../middleware/auth";

export async function create(req: AuthReq, res: Response) {
  try {
    const { name, price, qty } = req.body;
    const prod = await Product.create({ user: req.user!.id, name, price, qty });
    res.status(201).json(prod);
  } catch (e) {
    res.status(500).json({ message: "Create product error", error: String(e) });
  }
}

export async function list(req: AuthReq, res: Response) {
  const items = await Product.find({ user: req.user!.id }).sort("-createdAt");
  res.json(items);
}

export async function remove(req: AuthReq, res: Response) {
  await Product.deleteOne({ _id: req.params.id, user: req.user!.id });
  res.json({ ok: true });
}
