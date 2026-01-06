import { type UploadApiResponse } from "cloudinary";
export declare const deleteExistingFile: (oldPublicId: string) => Promise<void>;
declare const handleUpload: (buffer: Buffer, folder: string, oldPublicId: string | null) => Promise<UploadApiResponse | undefined>;
export default handleUpload;
//# sourceMappingURL=cloudinary.d.ts.map