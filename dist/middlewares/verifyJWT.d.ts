import type { NextFunction, Request, Response } from "express";
export interface ExtendedRequest extends Request {
    user: {
        id: string;
        role: string;
        email: string;
    };
}
declare const verifyJWT: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default verifyJWT;
//# sourceMappingURL=verifyJWT.d.ts.map