import express from "express";
import { createProject, deleteProject, getProject, getProjectsByClient, getProjectsByPhotographer } from "../controllers/projects.js";
import multer from "multer";
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
router.route("/")
    .post(upload.array("photos", 10), createProject);
router.route("/:id")
    .get(getProject)
    .delete(deleteProject);
router.route("/photographer/:photographerId")
    .get(getProjectsByPhotographer);
router.route("/client/:clientId")
    .get(getProjectsByClient);
export default router;
//# sourceMappingURL=projects.js.map