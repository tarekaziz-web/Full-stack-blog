import type { Request, Response } from "express";
export declare const UserServices: {
    createUser: (req: Request, res: Response) => Promise<import("mongoose").Document<unknown, {}, import("./user.model.js").IUser, {}, {}> & import("./user.model.js").IUser & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
};
//# sourceMappingURL=user.services.d.ts.map