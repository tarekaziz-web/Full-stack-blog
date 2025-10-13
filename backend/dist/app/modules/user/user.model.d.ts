import mongoose, { Document } from "mongoose";
export interface IUser extends Document {
    name: string;
    role: string;
    otp: string;
    email: string;
    password: string;
    avatar?: string;
    isVerified: boolean;
    isPremium: boolean;
}
export declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=user.model.d.ts.map