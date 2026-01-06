import Stripe from "stripe";
import { prisma } from "../config/connectDB.js";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2025-09-30.clover" });
export const createPaymentIntent = async (req, res) => {
    try {
        const { projectId } = req.body;
        const project = await prisma.project.findUnique({ where: { id: projectId } });
        if (!project)
            return res.status(404).json({ message: "Project not found!" });
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(project.price * 0.043 * 100),
            currency: "usd",
            metadata: { projectId },
            automatic_payment_methods: { enabled: true },
        });
        res.status(200).json({
            clientSecret: paymentIntent.client_secret,
            amount: project.price
        });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Stripe error" });
    }
};
export const confirmPayment = async (req, res) => {
    const { projectId, intentId } = req.body;
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project)
        return res.status(404).json({ message: "Project not found!" });
    await prisma.project.update({
        where: { id: projectId },
        data: {
            status: "PAID"
        }
    });
    const newPayment = await prisma.payment.create({
        data: {
            amount: project.price,
            method: "Stripe",
            transactionId: intentId,
            photographerId: project.photographerId,
            payerId: project.clientId,
            projectId
        }
    });
    return res.status(200).json(newPayment);
};
//# sourceMappingURL=stripe.js.map