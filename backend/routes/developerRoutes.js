import express from "express";
import {
  getDeveloperProjects,
  updateProjectStatus,
  addProjectUpdate,
} from "../controllers/developerController.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.get(
  "/projects",
  verifyToken,
  allowRoles("developer"),
  getDeveloperProjects,
);

router.put(
  "/project-status",
  verifyToken,
  allowRoles("developer"),
  updateProjectStatus,
);

router.post(
  "/project-update",
  verifyToken,
  allowRoles("developer"),
  upload.single("attachment"),
  addProjectUpdate,
);

export default router;
