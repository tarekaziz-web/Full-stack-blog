import type { Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth } from "./auth.interface.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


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

    const accessToken = jwt.sign(tokenPayload, "secret", {
        expiresIn: "1h"
    })

    res.cookie("accessToken", accessToken)

    return {
        accessToken,
    };

}


export const AuthServices = {
    login
}