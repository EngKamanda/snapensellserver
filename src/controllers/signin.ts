import type { Request, Response } from "express";
import { prisma } from "../config/connectDB.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sendVerificationEmail from "../utils/sendVerificationEmail.js";

const signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required!" });
    if (!password) return res.status(400).json({ message: "Password is required!" });
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(404).json({ message: "User doesn't exist!" });
        if(!user.isVerified) {
            await sendVerificationEmail(email);
            return res.status(400).json({ message: "We've sent a verification link to your email. Verify your account!" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: "Invalid password!" });

        const { password: _pwd, refreshToken: _rtoken, createdAt: _cAt, updatedAt: _uAt, avatarId: _avatarId, ...filteredUser } = user;

        const accessToken = jwt.sign(
            filteredUser,
            process.env.ACCESS_TOKEN!,
            { expiresIn: "30m" }
        );

        const refreshToken = jwt.sign(
            filteredUser,
            process.env.REFRESH_TOKEN!,
            { expiresIn: "1d" }
        );

        res.cookie("jwt", refreshToken, { httpOnly: true, secure: false, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000 });
        return res.status(200).json({user: filteredUser, token: accessToken,});
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


export default signIn;
// require('crypto').randomBytes(64).toString('hex')