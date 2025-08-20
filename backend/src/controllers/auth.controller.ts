import pkg, { Request, Response } from 'express';
import jwt from "jsonwebtoken";
import User from "../models/User";

const sign = (payload: any) => jwt.sign(payload, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email in use" });
    const user = await User.create({ name, email, password, role: role === 'admin' ? 'admin' : 'user' });
    res.status(201).json({ token: sign({ id: user.id, role: user.role }) });
  } catch (e) {
    res.status(500).json({ message: "Register error", error: String(e) });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.compare(password))) return res.status(401).json({ message: "Invalid creds" });
    res.json({ token: sign({ id: user.id, role: user.role }) });
  } catch (e) {
    res.status(500).json({ message: "Login error", error: String(e) });
  }
}

export async function me(req: Request, res: Response) {
  const auth = req.headers.authorization || "";
  res.json({ auth });
}
