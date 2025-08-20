import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function renderInvoiceToPdfBuffer(data: any): Promise<Buffer> {
  const templatePath = path.join(__dirname, "..", "templates", "invoice.html");
  const html = fs.readFileSync(templatePath, "utf8")
    .replace("{{CUSTOMER_NAME}}", data?.customer?.name || "Customer")
    .replace("{{ITEMS}}", (data?.items || []).map((it: any, i: number) =>
      `<tr><td>${i+1}</td><td>${it.name}</td><td>${it.qty}</td><td>₹ ${it.price}</td><td>₹ ${it.qty * it.price}</td></tr>`
    ).join(""))
    ;

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  const buffer = await page.pdf({ format: "A4", printBackground: true });
  await browser.close();
  return buffer;
}
