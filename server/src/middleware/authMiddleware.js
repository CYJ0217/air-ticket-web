import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config({path:'.env.dev'});
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader)
        return res.status(401).json({ error: 'No token provided' });

    const token = authHeader.split(' ')[1];
    try {
        req.user = jwt.verify(token, JWT_SECRET_KEY);
        next();
    } catch (e) {
        res.status(401).json({ error: 'Invalid or expired token' });
        console.log(e);
    }
}

export function adminOnly(req, res, next) {
    const role = req.user?.role;
    if(role!=="admin"){
        return res.status(403).json({message:"Admin only"});
    }
    next();
}
export function userOnly(req, res, next) {
    console.log("ROLE:", req.user?.role);

    const role = req.user?.role;
    if (role !== "user") {
        return res.status(403).json({ message: "User only" });
    }
    next();
}
