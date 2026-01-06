import { prisma } from "../config/connectDB.js";
import handleUpload, { deleteExistingFile } from "../config/cloudinary.js";
export const createProject = async (req, res) => {
    try {
        const photographerId = req.user.id;
        const { clientId, price } = req.body;
        if (!photographerId) {
            return res.status(400).json({ message: "Photographer ID is required" });
        }
        if (!clientId) {
            return res.status(400).json({ message: "Client ID is required" });
        }
        const photos = req.files;
        if (!photos || !Array.isArray(photos))
            return res.status(200).json({ message: "Photo is required!" });
        const project = await prisma.project.create({
            data: {
                photographerId,
                clientId,
                price: price ? parseFloat(price) : 0.0
            }
        });
        for (const photo of photos) {
            const uploadResult = await handleUpload(photo.buffer, "portfolio_photos", null);
            if (uploadResult?.secure_url && uploadResult?.public_id) {
                await prisma.photo.create({
                    data: {
                        secureUrl: uploadResult.secure_url,
                        cloudId: uploadResult.public_id,
                        uploadedById: photographerId,
                        projectId: project.id,
                        type: "project",
                    },
                });
            }
        }
        return res.status(201).json({
            message: "Project created successfully",
            project,
        });
    }
    catch (error) {
        console.error("Error creating project:", error);
        return res.status(500).json({
            message: "An error occurred while creating the project",
            error: error.message,
        });
    }
};
export const getProjectsByPhotographer = async (req, res) => {
    const photographerId = req.params.photographerId;
    if (!photographerId)
        return res.status(400).json({ message: "Photograher Id is required!" });
    const photographer = await prisma.user.findUnique({ where: { id: photographerId } });
    if (!photographer)
        return res.status(404).json({ message: "Photographer not found!" });
    const portfolio = await prisma.project.findMany({
        where: { photographerId },
        include: {
            photos: { where: { type: "project" } }
        },
        orderBy: { createdAt: "desc" }
    });
    res.status(200).json(portfolio);
};
export const getProjectsByClient = async (req, res) => {
    const clientId = req.params.clientId;
    if (!clientId)
        return res.status(400).json({ message: "Photograher Id is required!" });
    const client = await prisma.user.findUnique({ where: { id: clientId } });
    if (!client)
        return res.status(404).json({ message: "Client not found!" });
    const portfolio = await prisma.project.findMany({
        where: { clientId },
        include: {
            photos: { where: { type: "project" } }
        },
        orderBy: { createdAt: "desc" }
    });
    res.status(200).json(portfolio);
};
export const getProject = async (req, res) => {
    const projectId = req.params.id;
    if (!projectId)
        return res.status(400).json({ message: "Photograher Id is required!" });
    const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: {
            photographer: true,
            photos: { where: { type: "project" }, orderBy: { createdAt: "desc" } }
        }
    });
    res.status(200).json(project);
};
export const deleteProject = async (req, res) => {
    const projectId = req.params.id;
    const userId = req.user.id;
    if (!projectId)
        return res.status(400).json({ message: "Photograher Id is required!" });
    const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: {
            photos: { where: { type: "project" }, orderBy: { createdAt: "desc" } }
        }
    });
    if (!project)
        return res.status(404).json({ message: "Project not found!" });
    if (userId !== project.photographerId)
        return res.status(401).json({ message: "Project can only be deleted by the Author!" });
    await Promise.all(project.photos.map(async (photo) => {
        await deleteExistingFile(photo.cloudId);
    }));
    await prisma.photo.deleteMany({ where: { projectId } });
    await prisma.payment.deleteMany({ where: { projectId } });
    await prisma.project.delete({ where: { id: projectId } });
    res.status(200).json({ message: "Successfully deleted project!" });
};
//# sourceMappingURL=projects.js.map