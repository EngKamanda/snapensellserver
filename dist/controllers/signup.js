import { prisma } from "../config/connectDB.js";
import bcrypt from "bcryptjs";
import sendVerificationEmail from "../utils/sendVerificationEmail.js";
import jwt, {} from "jsonwebtoken";
export const createUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name)
        return res.status(400).json({ message: "Business name is required!" });
    if (!email)
        return res.status(400).json({ message: "Email is required!" });
    if (!password)
        return res.status(400).json({ message: "Password is required!" });
    if (!role)
        return res.status(400).json({ message: "Role is required!" });
    const duplicate = await prisma.user.findUnique({ where: { email } });
    if (duplicate)
        return res.status(409).json({ message: "User with email already exists!" });
    const hashPwd = await bcrypt.hash(password, 10);
    const result = await sendVerificationEmail(email);
    if (!result)
        return res.status(500).json({ message: "Unable to send verification email!" });
    const createdUser = await prisma.user.create({
        data: { name, email, role,
            password: hashPwd }
    });
    return res.status(200).json({ createdUser });
};
export const verifyEmail = async (req, res) => {
    const token = req.params.token;
    if (!token)
        return res.status(400).json({ message: "Token is required!" });
    jwt.verify(token, process.env.EMAIL_VERIFICATION_TOKEN, async (err, decoded) => {
        if (err)
            return res.status(403).json({ message: err.message });
        const email = decoded.email;
        await prisma.user.update({ where: { email }, data: { isVerified: true } });
        return res.status(200).json({ message: "Successfully verified user!" });
    });
};
//# sourceMappingURL=signup.js.map