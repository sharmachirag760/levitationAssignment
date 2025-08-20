import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import productRoutes from "./routes/products.routes";
import invoiceRoutes from "./routes/invoices.routes";
import adminRoutes from "./routes/admin.routes";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true, credentials: true }));
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, name: "MERN PDF API" }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/admin", adminRoutes);

export default app;
