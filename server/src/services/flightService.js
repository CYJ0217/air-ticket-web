import { Models } from "../db/modelExport.js";
const { Flight, Seat, Reservation } = Models;

export async function createFlightService(data) {
    const { code, origin, destination, departure_time, arrival_time, max_per_user = 3 } = data;

    const flight = await Flight.create({
        code,
        origin,
        destination,
        departure_time,
        arrival_time,
        is_active: true,
        max_per_user,
    });

    const rows = 20;
    const cols = "ABCDEFG";
    const seats = [];

    for (let i = 1; i <= rows; i++) {
        for (const c of cols) {
            seats.push({
                flight_id: flight.id,
                seat_no: `${i}${c}`,
                is_blocked: false,
            });
        }
    }

    await Seat.bulkCreate(seats);

    return flight;
}

export async function getAvailableSeatsService(flightId) {
    const allSeats = await Seat.findAll({
        where: { flight_id: flightId, is_blocked: false },
        raw: true,
        attributes: ["seat_no"],
    });

    const reservedSeats = await Reservation.findAll({
        where: { flight_id: flightId, status: "CONFIRMED" },
        raw: true,
        attributes: ["seat_no"],
    });

    const reserved = new Set(reservedSeats.map(s => s.seat_no));
    return allSeats.filter(s => !reserved.has(s.seat_no));
}

export async function listFlightsService(origin, destination) {
    return await Flight.findAll({
        where: { origin, destination },
        order: [["departure_time", "ASC"]],
    });
}

export async function deleteFlightService(id) {
    await Reservation.destroy({ where: { flight_id: id } });
    await Seat.destroy({ where: { flight_id: id } });
    return await Flight.destroy({ where: { id } });
}

export async function adminFlightsService() {
    return await Flight.findAll({
        order: [["id", "DESC"]],
    });
}
