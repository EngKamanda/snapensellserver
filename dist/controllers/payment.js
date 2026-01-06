import Stripe from "stripe";
import { prisma } from "../config/connectDB.js";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
export const verifyPayment = async (req, res) => {
    const { paymentIntent } = req.body;
    try {
        const intent = await stripe.paymentIntents.retrieve(paymentIntent);
        if (intent.status === "succeeded") {
            // Optional: update project or payment record in DB
            await prisma.payment.updateMany({
                where: { paymentIntentId: paymentIntent },
                data: { status: "SUCCESS" },
            });
            return res.json({ success: true, message: "Payment confirmed", intent });
        }
        else {
            return res.json({ success: false, message: "Payment not successful", intent });
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Error verifying payment" });
    }
};
//# sourceMappingURL=payment.js.map