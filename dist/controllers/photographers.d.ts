import type { Request, Response } from "express";
export declare const getPhotographer: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getPhotographers: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updatePhotographer: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const uploadToPortFolio: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getPortFolio: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const removeFromPortFolio: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=photographers.d.ts.map