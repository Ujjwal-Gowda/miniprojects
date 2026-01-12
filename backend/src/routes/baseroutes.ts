import { Router } from "express";
import { encodeBase64 } from "../controllers/base64controller";
import { upload } from "../middleware/upload";
const router = Router();

router.get("/base64", upload.single("image"), encodeBase64);

export default router;
