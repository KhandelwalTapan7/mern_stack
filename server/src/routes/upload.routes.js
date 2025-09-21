import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { uploadList } from "../controllers/upload.controller.js";

const r = Router();
r.post("/", auth, upload.single("file"), uploadList);
export default r;
