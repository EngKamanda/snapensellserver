import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
const resetPasswordEmail = async (email) => {
    const verificationToken = jwt.sign({ email }, process.env.EMAIL_VERIFICATION_TOKEN, { expiresIn: "30m" });
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
    const mailOptions = {
        from: `"SnapEnSell" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Reset your password!",
        html: `
            <div style="font-family:'Arial', Tahoma, Geneva, Verdana, sans-serif; gap: 5px; padding: 10px; margin: 0 auto; max-width: 400px;">
                <h1 style="margin: 0; font-size: 1.3rem; font-weight: 900;">Hi!</h1>
                <p style="margin-top: 15px; margin-bottom: 0px; font-size: 0.9rem;">Reset your password!</p>
                <div style="margin: 40px 0; border: none; cursor: pointer; font-weight: 700; font-size: 0.9rem;">
                    <a href="http://localhost:5173/resetpassword?token=${verificationToken}" style="background-color: #007BFF; color: white; text-decoration: none; padding: 10px;">Reset Password</a>
                </div>
                <p style="margin-top: 15px; margin-bottom: 10px; font-size: 0.8rem;">If you didn't request this, you can ignore this email or let us know.</p>
                <h1 style="margin: 0; margin-top: 30px; font-size: 0.8rem">Thanks</h1>
                <p style="margin: 0; margin-top: 5px; font-size: 0.8rem">The SnapEnSell Team</p>
            </div>
        `,
    };
    const result = await transporter.sendMail(mailOptions);
    return result;
};
export default resetPasswordEmail;
//# sourceMappingURL=resetPasswordEmail.js.map