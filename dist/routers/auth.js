import express from "express";
import signIn from "../controllers/signin.js";
import refreshToken from "../controllers/refresh.js";
import signOut from "../controllers/signout.js";
import { verifyEmail } from "../controllers/signup.js";
import { deleteUser } from "../controllers/photographers.js";
const router = express.Router();
router.route("/")
    .post(signIn);
router.route("/refresh")
    .get(refreshToken);
router.route("/signout")
    .post(signOut);
router.route("/delete/:id")
    .delete(deleteUser);
router.route("/verify/:token")
    .get(verifyEmail);
export default router;
//# sourceMappingURL=auth.js.map