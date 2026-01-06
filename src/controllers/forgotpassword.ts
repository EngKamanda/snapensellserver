import jwt, { type JwtPayload, type VerifyErrors } from "jsonwebtoken";
import type { Request, Response } from "express";
import resetPasswordEmail from "../utils/resetPasswordEmail.js";
import { prisma } from "../config/connectDB.js";
import bcrypt from "bcryptjs";

export const forgotPassword = async (req: Request, res: Response) => {
    const { email } = req.body;
    if(!email) return res.status(400).json({ message: "Email is required!" });
    const result = await resetPasswordEmail(email);
    if(!result) return res.status(400).json({ message: "Couldn't send email, try again later!" });
    res.status(200).json({ message: "We've sent a link to reset your password!" });
}

export const resetPassword = async (req: Request, res: Response) => {
    const { password, token } = req.body;
    if(!token) return res.status(400).json({ message: "Email is required!" });
    jwt.verify(
        token,
        process.env.EMAIL_VERIFICATION_TOKEN!,
        async (err: VerifyErrors | null, decoded: JwtPayload | undefined | string) => {
            if(err) return res.status(403).json({ message: err.message });
            const hashPwd = await bcrypt.hash(password, 10);
            const email = (decoded as { email: string }).email;
            await prisma.user.update({ where: { email }, data: { password: hashPwd } });
            return res.status(200).json({ message: "Successfully reset password!" });
        }
    )
}