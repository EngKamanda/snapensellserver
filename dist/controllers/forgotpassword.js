import jwt, {} from "jsonwebtoken";
import resetPasswordEmail from "../utils/resetPasswordEmail.js";
import { prisma } from "../config/connectDB.js";
import bcrypt from "bcryptjs";
export const forgotPassword = async (req, res) => {
    const { email } = req.body;
    if (!email)
        return res.status(400).json({ message: "Email is required!" });
    const result = await resetPasswordEmail(email);
    if (!result)
        return res.status(400).json({ message: "Couldn't send email, try again later!" });
    res.status(200).json({ message: "We've sent a link to reset your password!" });
};
export const resetPassword = async (req, res) => {
    const { password, token } = req.body;
    if (!token)
        return res.status(400).json({ message: "Email is required!" });
    jwt.verify(token, process.env.EMAIL_VERIFICATION_TOKEN, async (err, decoded) => {
        if (err)
            return res.status(403).json({ message: err.message });
        const hashPwd = await bcrypt.hash(password, 10);
        const email = decoded.email;
        await prisma.user.update({ where: { email }, data: { password: hashPwd } });
        return res.status(200).json({ message: "Successfully reset password!" });
    });
};
//# sourceMappingURL=forgotpassword.js.map