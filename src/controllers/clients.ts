import { prisma } from "../config/connectDB.js";
import type { Request, Response } from "express";

export const getClients = async (req: Request, res: Response) => {
    const clients = await prisma.user.findMany({ where: { role: "CLIENT" } });
    return res.status(200).json(clients);
}