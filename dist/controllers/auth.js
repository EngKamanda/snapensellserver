import Photographers from "../models/photographers.js";
import { v4 as uuid } from "uuid";
import bcrypt from "bcryptjs";
import photographers from "../models/photographers.js";
export const createPhotographer = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name)
        return res.status(400).json({ message: "Business name is required!" });
    if (!email)
        return res.status(400).json({ message: "Email is required!" });
    if (!password)
        return res.status(400).json({ message: "Password is required!" });
    const duplicate = await Photographers.findOne({ email }).lean().exec();
    if (duplicate)
        return res.status(409).json({ message: "Photographer with email already exists!" });
    let username;
    while (await Photographers.findOne({ username }).lean().exec() || !username) {
        username = `${name}-${uuid().slice(0, 5)}`;
    }
    const hashPwd = await bcrypt.hash(password, 10);
    const createdPhotographer = await Photographers.create({
        name, email, username,
        password: hashPwd
    });
    return res.status(200).json({ message: `Successfully created ${name} account`, photographer: createdPhotographer });
};
//# sourceMappingURL=auth.js.map