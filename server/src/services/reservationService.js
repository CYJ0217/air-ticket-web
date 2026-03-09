import { Models } from "../db/modelExport.js";
const { Reservation,Flight } = Models;

export async function createReservationService(userId, flightId, seats) {

    for (const seat of seats) {
        await Reservation.create({
            user_id: userId,
            flight_id: flightId,
            seat_no: seat,
            status: "CONFIRMED"
        });
    }

}

export function findUserReservation(id, user_id) {
    return Reservation.findOne({ where: { id, user_id } });
}

export function deleteReservationService(record) {
    return record.destroy();
}

export async function findUserReservations(userId) {
    return await Reservation.findAll({
        where: { user_id: userId },
        include: [
            {
                model: Flight,
                attributes: [
                    "code",
                    "origin",
                    "destination",
                    "departure_time",
                    "arrival_time"
                ]
            }
        ],
    });
}
