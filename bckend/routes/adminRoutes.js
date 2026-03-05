

import express from "express";
import {
  createDeveloper,
  createClient,
  createProject,
  getProjects,
  getDashboardStats ,
  getDevelopers,
  getClients 
} from "../controllers/adminController.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-developer", verifyToken, allowRoles("admin"), createDeveloper);

router.post("/create-client", verifyToken, allowRoles("admin"), createClient);

router.post("/create-project", verifyToken, allowRoles("admin"), createProject);

router.get("/projects", verifyToken, allowRoles("admin"), getProjects);

router.get("/dashboard", verifyToken, allowRoles("admin"), getDashboardStats);

router.get("/developers", verifyToken, allowRoles("admin"), getDevelopers);

router.get("/clients", verifyToken, allowRoles("admin"), getClients);

export default router;