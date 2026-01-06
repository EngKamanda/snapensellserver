import { Router } from "express";
import { getPayments, updatePaymentStatus } from "../controllers/payments.js";
const router = Router();
router.route("/")
    .get(getPayments);
router.route("/:id")
    .get(updatePaymentStatus);
export default router;
//# sourceMappingURL=payments.js.map