import { Router } from "express";
import auth from "../middleware/auth";
import { generatePdf } from "../controllers/invoices.controller";

const r = Router();
r.use(auth);
r.post("/pdf", generatePdf);
export default r;
