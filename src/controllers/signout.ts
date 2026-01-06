import type { Request, Response } from "express";


const signOut = async(req: Request, res: Response) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"] as string;
    if(!authHeader) return res.status(400).json({ message: "Auth header is required!" });
    const token = authHeader.split(" ")[0];
    if(!token) return res.status(400).json({ message: "Access token is required!" });
    res.clearCookie("jwt", { httpOnly: true, secure: false, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000 });
    return res.status(200).json({ message: "Successfully signed out!"});
}

export default signOut;