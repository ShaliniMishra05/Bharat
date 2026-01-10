import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* ================= USER REGISTER ================= */
export const register = async (req, res) => {
    try {
        // hash password
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(req.body.password, salt);

        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hash,
            photo: req.body.photo,
        });

        await newUser.save();

        res.status(200).json({
            success: true,
            message: "Successfully created",
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to create. Try again!",
        });
    }
};

/* ================= USER LOGIN ================= */
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        // user not found
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // password check
        const checkCorrectPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!checkCorrectPassword) {
            return res.status(401).json({
                success: false,
                message: "Incorrect email or password",
            });
        }

        const { password: pwd, role, ...rest } = user._doc;

        // create token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "15d" }
        );

        // set cookie (PRODUCTION SAFE)
        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: true,        // REQUIRED for HTTPS
            sameSite: "none",    // REQUIRED for Netlify + Render
            maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
        })
        .status(200)
        .json({
            success: true,
            token,
            data: { ...rest },
            role,
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to login!",
        });
    }
};
