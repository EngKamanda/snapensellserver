import { Router } from "express";
import { getClients } from "../controllers/clients.js";
const router = Router();
router.route("/")
    .get(getClients);
export default router;
//# sourceMappingURL=clients.js.map