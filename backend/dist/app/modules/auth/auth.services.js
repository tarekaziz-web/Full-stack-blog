import { User } from "../user/user.model.js";
import jwt, {} from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken.js";
import { generateOtp } from "../../utils/makeOtp.js";
import { sendEmail } from "../../utils/sendEmail.js";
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
    const accessToken = createAccessToken(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    });
    return {
        accessToken,
    };
};
const me = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in"
        });
    }
    const isVerified = verifyAccessToken(isAccessToken);
    return isVerified;
};
const sendOtp = async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    const otp = generateOtp();
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist"
        });
    }
    // send otp to user email - integration pending
    const updateUser = await User.updateOne({ email: user?.email }, { $set: { otp } });
    const accessToken = createShortAccessToken({
        email: user?.email,
    });
    try {
        const emailInfo = {
            fileName: "otpMail.ejs",
            from: "tarekaziz5432@gmail.com",
            to: user?.email,
            subject: "Reset Password OTP"
        };
        const templateData = {
            name: user?.name,
            otp: otp,
        };
        await sendEmail(emailInfo, templateData);
    }
    catch (error) {
        console.log(error);
    }
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    });
};
const verifyOtp = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: " invalid User"
        });
    }
    const isVerified = verifyAccessToken(isAccessToken);
    if (!isVerified) {
        res.status(401).json({
            status: "error",
            message: " Unauthorize user "
        });
    }
    const user = await User.findOne({ email: isVerified.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist"
        });
    }
    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: " OTP does not match "
        });
    }
    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        role: user?.role,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium
    };
    const accessToken = createAccessToken(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    });
};
export const AuthServices = {
    login,
    me,
    sendOtp,
    verifyOtp
};
//# sourceMappingURL=auth.services.js.map