import { User } from "../user/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email does not match"
        });
    }
    const isPasswordMatched = await bcrypt.compare(password, isUserExist?.password);
    if (!isPasswordMatched) {
        res.status(400).json({
            status: "error",
            message: "password does not match"
        });
    }
    const tokenPayload = {
        email: isUserExist?.email,
        name: isUserExist?.name,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium
    };
    const accessToken = jwt.sign(tokenPayload, "secret", {
        expiresIn: "1h"
    });
    res.cookie("accessToken", accessToken);
    return {
        accessToken,
    };
};
export const AuthServices = {
    login
};
//# sourceMappingURL=auth.services.js.map