import express from 'express';
import {authenticate, adminOnly} from "../middleware/authMiddleware.js";
import {
    deleteFlights,
    createFlight,
    getAvailableSeats,
    adminFlights, listFlights
} from "../controllers/flightController.js";

const router = express.Router();

router.get("/",listFlights);
router.get("/:id/seats", getAvailableSeats);
router.get("/admin", authenticate, adminOnly,adminFlights);
router.delete("/:id", authenticate, adminOnly,deleteFlights);
router.post("/", authenticate, adminOnly, createFlight);
export default router;
/**
 * @swagger
 * tags:
 *   - name: Flights
 *     description: Flight management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Flight:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         origin:
 *           type: string
 *         destination:
 *           type: string
 *         departure_time:
 *           type: string
 *           format: date-time
 *         arrival_time:
 *           type: string
 *           format: date-time
 *         total_seats:
 *           type: integer
 *
 *     FlightInput:
 *       type: object
 *       required:
 *         - origin
 *         - destination
 *         - departure_time
 *         - arrival_time
 *         - total_seats
 *       properties:
 *         origin:
 *           type: string
 *         destination:
 *           type: string
 *         departure_time:
 *           type: string
 *           format: date-time
 *         arrival_time:
 *           type: string
 *           format: date-time
 *         total_seats:
 *           type: integer
 */

/**
 * @swagger
 * /api/flights:
 *   get:
 *     summary: Get list of flights
 *     tags: [Flights]
 *     parameters:
 *       - in: query
 *         name: origin
 *         schema:
 *           type: string
 *       - in: query
 *         name: destination
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Flight list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Flight'
 */

/**
 * @swagger
 * /api/flights:
 *   post:
 *     summary: Create a new flight (admin only)
 *     tags: [Flights]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/FlightInput"
 *     responses:
 *       201:
 *         description: Flight created
 */

/**
 * @swagger
 * /api/flights/{id}/seats:
 *   get:
 *     summary: Get available seats for a flight
 *     tags: [Flights]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seats available
 */
