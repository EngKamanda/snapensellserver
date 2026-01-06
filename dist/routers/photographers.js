import { Router } from "express";
import { getPhotographer, getPhotographers, getPortFolio, removeFromPortFolio, updatePhotographer, uploadToPortFolio } from "../controllers/photographers.js";
import multer from "multer";
const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
router.route("/")
    .get(getPhotographers);
router.route("/portfolio")
    .post(upload.array("photos", 5), uploadToPortFolio);
router.route("/portfolio/:id")
    .get(getPortFolio)
    .delete(removeFromPortFolio);
router.route("/:id")
    .get(getPhotographer)
    .patch(upload.fields([{ name: "profile", maxCount: 1 }, { name: "cover", maxCount: 1 }]), updatePhotographer);
export default router;
//# sourceMappingURL=photographers.js.map