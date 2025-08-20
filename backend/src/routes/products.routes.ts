import { Router } from "express";
import auth from "../middleware/auth";
import { create, list, remove } from "../controllers/products.controller";

const r = Router();
r.use(auth);
r.post("/", create);
r.get("/", list);
r.delete("/:id", remove);
export default r;
