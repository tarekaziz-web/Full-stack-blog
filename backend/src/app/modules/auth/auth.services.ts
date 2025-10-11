import type { Request, Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth } from "./auth.interface.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createAccessToken, verifyAccessToken } from "../../utils/accesToken.js";


const login = async (payload: IAuth, res: Response) => {
    const { email, password } = payload;

    const isUserExist = await User.findOne({ email })

    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email does not match"
        })

    }
    const isPasswordMatched = await bcrypt.compare(password, (isUserExist?.password as string));

    if (!isPasswordMatched) {
        res.status(400).json({
            status: "error",
            message: "password does not match"
        })

    }

    const tokenPayload = {

        email: isUserExist?.email,
        name: isUserExist?.name,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium

    }

    const accessToken = createAccessToken(tokenPayload);

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false

    })


    return {
        accessToken,
    };

}

const me = async (req: Request, res: Response) => {
    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in"
        })
    }

    const isVerified = verifyAccessToken(isAccessToken);
    return isVerified;

}

export const AuthServices = {
    login,
    me
}