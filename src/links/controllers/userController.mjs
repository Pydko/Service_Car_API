import jwt from "jsonwebtoken";
import User from "../../db/schemas.mjs/userSchema.mjs";
import { hashPassword, comparePassword } from "../../util/hasher.mjs";


const generateAccessToken = (userId, userType) => {
    return jwt.sign(
        { userId, userType },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE_IN }
    );
};

const generateRefreshToken = (userId) => {
    return jwt.sign(
        { userId },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
    );
};

export const register = async (req, res, next) => {
    const { name, surname, username, email, password, userType } = req.body;
    try {
        if (!name || !surname || !username || !email || !password) {
            const error = new Error("All fields are required");
            error.statusCode = 400;
            throw error;
        }

        const existUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existUser) {
            const error = new Error("A user with this username or email already exists");
            error.statusCode = 409;
            throw error;
        }

        const hashedPassword = await hashPassword(password);

        const newUser = new User({
            name,
            surname,
            username,
            email,
            password: hashedPassword,
            userType,
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: `User ${newUser.username} created successfully`,
            createdAt: newUser.createdAt,
        });
    } catch (err) {
        next(err);
    }
};

export const login = async (req, res, next) => {
    const { username, password } = req.body;
    try {
        if (!username || !password) {
            const error = new Error("Username and password are required");
            error.statusCode = 400;
            throw error;
        }

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const accessToken = generateAccessToken(user._id, user.userType);
        const refreshToken = generateRefreshToken(user._id);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(200).json({
            success: true,
            message: "Login successful.",
            accessToken,
            user: { id: user._id, username: user.username, type: user.userType },
        });
    } catch (err) {
        next(err);
    }
};

export const logout = async (req, res, next) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully.",
    });
};

export const refresh = async (req, res, next) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            success: false,
            message: "Refresh token not found. Please log in again.",
        });
    }

    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const newAccessToken = generateAccessToken(decoded.userId);

        res.status(200).json({
            success: true,
            accessToken: newAccessToken,
        });
    } catch (err) {
        err.statusCode = 403;
        err.message = "Invalid or expired refresh token.";
        next(err);
    }
};
