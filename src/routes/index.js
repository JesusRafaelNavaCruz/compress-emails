import { Router } from "express";
import { minifyHTML } from "../controllers/index.js";

const router = Router()

router.post("/minify", minifyHTML);

export default router