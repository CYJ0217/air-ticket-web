import express from 'express';
import {register, login, updateMe} from '../controllers/authController.js';
import {authenticate, userOnly} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/register',register);
router.post('/login',login);
router.put("/edit", authenticate, userOnly, updateMe);
export default router;

/**
 * @swagger
 * /login:
 *   post:
 *     summary: User login
 *     description: Returns a JWT token for valid users.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */