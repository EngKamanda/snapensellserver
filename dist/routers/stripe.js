import express from "express";
import { confirmPayment, createPaymentIntent } from "../controllers/stripe.js";
const router = express.Router();
router.post("/create-intent", createPaymentIntent);
router.post("/confirm-payment", confirmPayment);
export default router;
//# sourceMappingURL=stripe.js.map