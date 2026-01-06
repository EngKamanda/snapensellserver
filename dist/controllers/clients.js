import { prisma } from "../config/connectDB.js";
export const getClients = async (req, res) => {
    const clients = await prisma.user.findMany({ where: { role: "CLIENT" } });
    return res.status(200).json(clients);
};
//# sourceMappingURL=clients.js.map