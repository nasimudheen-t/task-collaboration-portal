import express from "express";
import {
  getClientProjects,
  getProjectUpdates,
} from "../controllers/clientController.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/projects", verifyToken, allowRoles("client"), getClientProjects);

router.get(
  "/project-updates/:projectId",
  verifyToken,
  allowRoles("client"),
  getProjectUpdates,
);

export default router;
