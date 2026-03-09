import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

import { findByEmail, createUser, updateUser } from "../services/userService.js";

dotenv.config({ path: '.env.dev' });

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export async function register(req, res) {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Enter the email and password" });
        }

        const existing = await findByEmail(email);
        if (existing) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const isAdmin = email === "admin@admin.com";
        const hashedPassword = await bcrypt.hash(password, 10);

        await createUser(email, hashedPassword, isAdmin);

        res.status(201).json({ message: "Register success!" });

    } catch (e) {
        console.error("register:", e);
        res.status(500).json({ message: "Server error" });
    }
}

export async function login(req, res) {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Enter both email and password" });
        }

        const user = await findByEmail(email);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const role = user.admin ? "admin" : "user";

        const token = jwt.sign(
            { id: user.id, admin: !!user.admin, role },
            JWT_SECRET_KEY
        );

        res.json({ token, user: { email: user.email, role } });

    } catch (e) {
        console.error("login:", e);
        res.status(500).json({ message: "Server error" });
    }
}

export async function updateMe(req, res) {
    try {
        const userId = req.user.id;
        const { email, currentPassword, newPassword } = req.body;

        await updateUser(userId, { email, currentPassword, newPassword });

        res.json({ message: "Profile updated successfully" });
    } catch (e) {
        res.status(e.status || 500).json({
            message: e.message || "Server error"
        });
    }
}
