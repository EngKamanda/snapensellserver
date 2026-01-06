import { prisma } from "../config/connectDB.js";
import type { Response, Request } from "express";

export const getPayments = async (req: Request, res: Response) => {
    const payments = await prisma.payment.findMany({ include: { 
        payer: true,
        photographer: true
    } });
    return res.status(200).json(payments);
}

export const updatePaymentStatus = async (req: Request, res: Response) => {
    const paymentId = req.params.id;
    if(!paymentId) return res.status(400).json({ message: "Payment Id is required!" });
    const foundPayment = await prisma.payment.findUnique({ where: { id: paymentId } });
    if(!foundPayment) return res.status(400).json({ message: "Payment Id is required!" });
    const updatedPayment = await prisma.payment.update({ where: { 
        id: paymentId
    }, data: { paid: true } });
    return res.status(200).json(updatedPayment);
}
