import { request, type Request, type Response } from "express";
import jwt, { type JwtPayload, type VerifyErrors } from "jsonwebtoken";

interface ExtendedPayload extends JwtPayload {
    id: string,
    email: string,
    role: ["PHOGRAPHER", "CLIENT"],
    name: string,
    bio: string,
    avatarUrl: string,
    phone: string,
}

const refreshToken = async(req: Request, res: Response) => {
    const cookies = req.cookies;
    if(!cookies) return res.status(403).json({ message: "Auth header is required!" });
    const token = cookies?.jwt as string;
    if(!token) return res.status(403).json({ message: "Access token is required!" });
    jwt.verify(
        token,
        process.env.REFRESH_TOKEN!,
        (err: VerifyErrors | null, decoded: string | JwtPayload | undefined) => {
            if(err)return res.status(403).json(err.message);
            const payload = {
                id: (decoded as ExtendedPayload).id,
                email: (decoded as ExtendedPayload).email,
                role: (decoded as ExtendedPayload).role,
                name: (decoded as ExtendedPayload).name,
                bio: (decoded as ExtendedPayload).bio,
                avatarUrl: (decoded as ExtendedPayload).avatarUrl,
                phone: (decoded as ExtendedPayload).phone,
            }
            const accessToken = jwt.sign(
                payload,
                process.env.ACCESS_TOKEN!,
                { expiresIn: "1h" }
            );
            return res.status(200).json({user: payload, token: accessToken});
        }
    )
}

export default refreshToken;