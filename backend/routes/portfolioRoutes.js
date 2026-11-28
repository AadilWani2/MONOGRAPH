import { Router } from "express";
import { portfolioController } from "../controllers/portfolioController.js";

const router = Router();

router.get("/projects", portfolioController.listProjects);
router.get("/projects/:id", portfolioController.getProject);
router.post("/inquiries", portfolioController.submitInquiry);

export default router;