import { request } from "express";
import jwt, {} from "jsonwebtoken";
const refreshToken = async (req, res) => {
    const cookies = req.cookies;
    if (!cookies)
        return res.status(403).json({ message: "Auth header is required!" });
    const token = cookies?.jwt;
    if (!token)
        return res.status(403).json({ message: "Access token is required!" });
    jwt.verify(token, process.env.REFRESH_TOKEN, (err, decoded) => {
        if (err)
            return res.status(403).json(err.message);
        const payload = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
            name: decoded.name,
            bio: decoded.bio,
            avatarUrl: decoded.avatarUrl,
            phone: decoded.phone,
        };
        const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN, { expiresIn: "1h" });
        return res.status(200).json({ user: payload, token: accessToken });
    });
};
export default refreshToken;
//# sourceMappingURL=refresh.js.map