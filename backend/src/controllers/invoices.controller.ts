import { Request, Response } from "express";
import { renderInvoiceToPdfBuffer } from "../utils/pdf";

export async function generatePdf(req: Request, res: Response) {
  try {
    const { customer, items } = req.body;
    const buf = await renderInvoiceToPdfBuffer({ customer, items });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=invoice.pdf");
    res.send(buf);
  } catch (e) {
    res.status(500).json({ message: "PDF generation failed", error: String(e) });
  }
}
