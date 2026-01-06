import type { Request, Response } from "express";
import { prisma } from "../config/connectDB.js";
import handleUpload, { deleteExistingFile } from "../config/cloudinary.js";

export const getPhotographer = async (req: Request, res: Response) => {
    const userId = req.params.id;
    if(!userId) return res.status(400).json({ message: "User Id is required!" });
    const photographer = await prisma.user.findUnique({ where: { id: userId } });
    if(!photographer) return res.status(404).json({ message: "Photographer not found!" });
    return res.status(200).json(photographer);
}

export const getPhotographers = async (req: Request, res: Response) => {
    const photographers = await prisma.user.findMany({ where: { role: "PHOTOGRAPHER" } });
    return res.status(200).json(photographers);
}

interface Files {
    cover?: { buffer: Buffer }[]
    profile?: { buffer: Buffer }[]
}

export const updatePhotographer = async(req: Request, res: Response) => {
    const userId = req.params.id;
    if(!userId) return res.status(400).json({ message: "User Id is required!" });
    const photographer = await prisma.user.findUnique({ where: { id: userId } });
    if(!photographer) return res.status(404).json({ message: "Photographer not found!" });
    const files = req.files as Files;
    if(files && files?.cover){
        if(photographer.coverId){
            const uploadResult = await handleUpload(files.cover[0]!.buffer, "cover_photos", photographer.coverId);
            if(uploadResult?.secure_url && uploadResult?.public_id){
                await prisma.user.update({ where: { id: userId }, data: { coverUrl: uploadResult?.secure_url, coverId: uploadResult?.public_id } });            
            }            
        }else{
            const uploadResult = await handleUpload(files.cover[0]!.buffer, "cover_photos", null);
            if(uploadResult?.secure_url && uploadResult?.public_id){
                await prisma.user.update({ where: { id: userId }, data: { coverUrl: uploadResult?.secure_url, coverId: uploadResult?.public_id } });            
            }               
        }
    };
    if(files && files?.profile){
        if(photographer.avatarId){
            const uploadResult = await handleUpload(files.profile[0]!.buffer, "profile_pictures", photographer.avatarId);
            if(uploadResult?.secure_url && uploadResult?.public_id){
                await prisma.user.update({ where: { id: userId }, data: { avatarUrl: uploadResult?.secure_url, avatarId: uploadResult?.public_id } });            
            }            
        }else{
            const uploadResult = await handleUpload(files.profile[0]!.buffer, "profile_pictures", null);
            if(uploadResult?.secure_url && uploadResult?.public_id){
                await prisma.user.update({ where: { id: userId }, data: { avatarUrl: uploadResult?.secure_url, avatarId: uploadResult?.public_id } });            
            }               
        }
    };
    const { name, specialty, bio, phone, whatsapp, linkedIn, facebook, instagram, tiktok } = req.body;
    if(name) await prisma.user.update({ where: { id: userId },data: { name } });
    if(specialty) await prisma.user.update({ where: { id: userId },data: { specialty } });
    if(bio) await prisma.user.update({ where: { id: userId },data: { bio } });
    if(phone) await prisma.user.update({ where: { id: userId },data: { phone } });
    if(whatsapp) await prisma.user.update({ where: { id: userId },data: { whatsapp } });
    if(linkedIn) await prisma.user.update({ where: { id: userId },data: { linkedIn } });
    if(facebook) await prisma.user.update({ where: { id: userId },data: { facebook } });
    if(instagram) await prisma.user.update({ where: { id: userId },data: { instagram } });
    if(tiktok) await prisma.user.update({ where: { id: userId },data: { tiktok } });
    const user = await prisma.user.findUnique({ where: { id: userId } });
    res.status(200).json(user);
}

export const uploadToPortFolio = async (req: Request, res: Response) => {
    const { userId } = req.body;
    const photos = req.files;
    if(!photos || !Array.isArray(photos)) return res.status(200).json({ message: "Photo is required!" });
    for (const photo of photos) {
    const uploadResult = await handleUpload(photo.buffer, "portfolio_photos", null);
    if (uploadResult?.secure_url && uploadResult?.public_id) {
        await prisma.photo.create({
        data: {
            secureUrl: uploadResult.secure_url,
            cloudId: uploadResult.public_id,
            uploadedById: userId,
        },
        });
    }
    }
    const updatedPortfolio = await prisma.photo.findMany({ where: { uploadedById: userId, type: "portfolio" } });
    return res.status(200).json({ message: "Successfully uploaded photos!", updatedPortfolio });
}


export const getPortFolio = async (req: Request, res: Response) => {
    const userId = req.params.id;
    if(!userId) return res.status(400).json({ message: "User Id is required!" });
    const photographer = await prisma.user.findUnique({ where: { id: userId } });
    if(!photographer) return res.status(404).json({ message: "Photographer not found!" });
    const portfolio = await prisma.photo.findMany({ where: { uploadedById: userId, type: "portfolio" }, orderBy: { createdAt: "desc" }});
    console.log(userId);
    res.status(200).json(portfolio);
}


export const deleteUser = async (req: Request, res: Response) => {
    const userId = req.params.id;
    if(!userId) return res.status(400).json({ message: "User Id is required!" });
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if(!user) return res.status(404).json({ message: "User not found!" });
    if(user.role === "CLIENT"){
        await prisma.project.deleteMany({ where: { clientId: user.id } });
        await prisma.photo.deleteMany({ where: { uploadedById: user.id } });
    } else {
        await prisma.project.deleteMany({ where: { photographerId: user.id } });
        await prisma.photo.deleteMany({ where: { uploadedById: user.id } });
    }
    const response = await prisma.user.delete({ where: { id: userId } });
    res.status(200).json(response);
}


export const removeFromPortFolio = async (req: Request, res: Response) => {
    const { id } = req.params;
    if(!id) return res.status(400).json({ message: "Photo Id is required!" });
    const photo = await prisma.photo.findUnique({ where: { id } });
    if(!photo) return res.status(400).json({ message: "Photo not found!" });
    if(!photo.cloudId) return res.status(400).json({ message: "cloudId is required!" });
    await deleteExistingFile(photo.cloudId);
    const response = await prisma.photo.delete({ where: { id } });
    console.log(response);
    res.status(200).json({ message: "Successfully deleted photo!" });
}