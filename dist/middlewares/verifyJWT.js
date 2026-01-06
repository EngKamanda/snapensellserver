import jwt, {} from "jsonwebtoken";
const verifyJWT = async (req, res, next) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    if (!authHeader)
        return res.status(401).json({ message: "Auth header is required!" });
    const token = authHeader.split(" ")[1];
    if (!token)
        return res.status(401).json({ message: "Access token is required!" });
    jwt.verify(token, process.env.ACCESS_TOKEN, (err, decoded) => {
        if (err)
            return res.status(401).json(err.message);
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
        };
        next();
    });
};
export default verifyJWT;
//# sourceMappingURL=verifyJWT.js.map