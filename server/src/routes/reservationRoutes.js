import express from 'express';
import { authenticate,userOnly } from "../middleware/authMiddleware.js";
import {
    deleteReservation,
    createReservation,
    myReservations,
} from "../controllers/reservationController.js";

const router = express.Router();

router.post("/", authenticate, userOnly, createReservation);
router.get("/my", authenticate,userOnly, myReservations);
router.delete("/:id",authenticate, userOnly, deleteReservation);

export default router;
/**
 * @swagger
 * tags:
 *   - name: Reservations
 *     description: User reservations
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ReservationInput:
 *       type: object
 *       properties:
 *         flight_id:
 *           type: integer
 *         seats_no:
 *           type: array
 *           items:
 *             type: string
 */

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     summary: Create reservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/ReservationInput"
 *     responses:
 *       201:
 *         description: Reservation created
 */

/**
 * @swagger
 * /api/reservations/my:
 *   get:
 *     summary: Get reservations for logged-in user
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of reservations
 */

/**
 * @swagger
 * /api/reservations/{id}:
 *   delete:
 *     summary: Cancel a reservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservation canceled
 */
