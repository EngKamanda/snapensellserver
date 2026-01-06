import { Schema, model } from "mongoose";
const photographerSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    phoneNumber: {
        type: String,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    logo: {
        type: String,
        trim: true
    },
    bio: {
        type: String,
        trim: true
    },
    logoPublicId: {
        type: String,
        trim: true
    },
    location: {
        type: String,
        trim: true
    },
    instagram: {
        type: String,
        trim: true
    },
    facebook: {
        type: String,
        trim: true
    },
    tiktok: {
        type: String,
        trim: true
    },
    linkedIn: {
        type: String,
        trim: true
    },
}, {
    timestamps: true
});
export default model("Photographer", photographerSchema);
//# sourceMappingURL=photographers.js.map