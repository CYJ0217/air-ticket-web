import { Models } from "../db/modelExport.js";
import bcrypt from "bcrypt";

const { User } = Models;

export async function createUser(email, password, admin = false) {
    return await User.create({ email, password, admin });
}

export async function findByEmail(email) {
    return await User.findOne({ where: { email }, raw: true });
}

export async function updateUser(userId, { email, currentPassword, newPassword }) {
    const user = await User.findByPk(userId);
    if (!user) {
        throw { status: 404, message: "User not found" };
    }

    if (newPassword) {
        if (!currentPassword) {
            throw { status: 400, message: "Current password required" };
        }

        const match = await bcrypt.compare(currentPassword, user.password);
        if (!match) {
            throw { status: 400, message: "Current password is incorrect" };
        }

        user.password = await bcrypt.hash(newPassword, 10);
    }

    if (email) {
        user.email = email;
    }

    await user.save();
    return user;
}

