import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload, type VerifyErrors } from "jsonwebtoken";

export interface ExtendedRequest extends Request {
    user: {
        id: string,
        role: string,
        email: string,
    }
}

interface ExtendedPayload extends JwtPayload {
    id: string,
    role: string,
    email: string,
}

const verifyJWT = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"] as string;
    if(!authHeader) return res.status(401).json({ message: "Auth header is required!" });
    const token = authHeader.split(" ")[1];
    if(!token) return res.status(401).json({ message: "Access token is required!" });
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN!,
        (err: VerifyErrors | null, decoded: string | JwtPayload | undefined) => {
            if(err)return res.status(401).json(err.message);
            (req as ExtendedRequest).user = {
                id: (decoded as ExtendedPayload).id,
                email: (decoded as ExtendedPayload).email,
                role: (decoded as ExtendedPayload).role,
            };
            next();
        }
    );
}

export default verifyJWT;