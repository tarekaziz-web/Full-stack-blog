import type { Request, Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth } from "./auth.interface.js"
import jwt, { type JwtPayload } from "jsonwebtoken"
import bcrypt from "bcryptjs";
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken.js";
import { generateOtp } from "../../utils/makeOtp.js";
import nodemailer from "nodemailer"
import { envVars } from "../../config/env.js";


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

    const isVerified = verifyAccessToken(isAccessToken)

    return isVerified;
}

const sendOtp = async (req: Request, res: Response) => {

    const user = await User.findOne({ email: req.body.email });
    const otp = generateOtp();

    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist"
        })
    }

    // send otp to user email - integration pending
    const updateUser = await User.updateOne(
        { email: user?.email },
        { $set: { otp } }
    )

    const accessToken = createShortAccessToken({
        email: user?.email,
    });

    const transporter = nodemailer.createTransport({
        host: envVars.EMAIL.SMTP_HOST,
        port: envVars.EMAIL.SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: envVars.EMAIL.SMTP_USERNAME,
            pass: envVars.EMAIL.SMTP_PASS,
        },
    } as nodemailer.TransportOptions);

    const info = await transporter.sendMail({
        from: 'tarekaziz5432@gmail.com',
        to: "saadsiraj112000@gmail.com",
        subject: "Reset Password OTP",
        // text: "Hello world?", // plain‑text body
        html: `<b> Your OTP is ${otp} </b>`, // HTML body
    });

    console.log("Message sent:", info.messageId);


    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    })

}

const verifyOtp = async (req: Request, res: Response) => {

    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: " invalid User"
        })
    }

    const isVerified = verifyAccessToken(isAccessToken)

    if (!isVerified) {
        res.status(401).json({
            status: "error",
            message: " Unauthorize user "
        })
    }

    const user = await User.findOne({ email: (isVerified as JwtPayload).email });

    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist"
        })
    }

    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: " OTP does not match "
        })
    }

    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        role: user?.role,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium
    }

    const accessToken = createAccessToken(tokenPayload);

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    })

}


export const AuthServices = {
    login,
    me,
    sendOtp,
    verifyOtp
}