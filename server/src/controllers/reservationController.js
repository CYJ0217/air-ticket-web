import {
    createReservationService,
    findUserReservations,
    deleteReservationService, findUserReservation,
} from "../services/reservationService.js";

export async function createReservation(req, res) {
    try {
        const userId = req.user.id;
        const { flight_id, seats_no } = req.body;

        await createReservationService(userId, flight_id, seats_no);

        res.status(201).json({
            message: "Reservation created",
            seats: seats_no
        });

    } catch (e) {
        res.status(e.status || 500).json({ message: e.message || "Server error" });
    }
}

export async function myReservations(req, res) {
    try {
        const data = await findUserReservations(req.user.id);
        res.json({ data });
    } catch (e) {
        res.status(500).json({ message: "Server error" });
    }
}

export async function deleteReservation(req, res) {
    try {
        const userId = req.user.id;
        const reservationId = req.params.id;

        const record = await findUserReservation(reservationId, userId);
        if (!record) {
            return res.status(404).json({ message: "Reservation not found" });
        }

        await deleteReservationService(record);

        res.json({ message: "Reservation deleted" });

    } catch (e) {
        res.status(e.status || 500).json({ message: e.message || "Server error" });
    }
}

