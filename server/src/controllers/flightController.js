import {
    createFlightService,
    getAvailableSeatsService,
    listFlightsService,
    deleteFlightService,
    adminFlightsService
} from "../services/flightService.js";

export async function createFlight(req, res) {
    try {
        const flight = await createFlightService(req.body);
        return res.status(201).json({ message: "Flight created successfully", data: flight });
    } catch (e) {
        return res.status(500).json({ message: "Server error" });
    }
}

export async function getAvailableSeats(req, res) {
    try {
        const seats = await getAvailableSeatsService(req.params.id);
        res.status(200).json({ message: "Available seats found", data: seats });
    } catch (e) {
        res.status(500).json({ message: "Server error" });
    }
}

export async function listFlights(req, res) {
    try {
        const { origin, destination } = req.query;

        if (!origin || !destination) {
            return res.status(400).json({ message: "Origin and destination are required" });
        }

        const rows = await listFlightsService(origin.trim().toUpperCase(), destination.trim().toUpperCase());
        res.status(200).json({ data: rows });
    } catch (e) {
        res.status(500).json({ message: "Server error" });
    }
}

export async function deleteFlights(req, res) {
    try {
        await deleteFlightService(req.params.id);
        res.json({ message: "Flight deleted" });
    } catch (e) {
        res.status(500).json({ message: "Server error" });
    }
}

export async function adminFlights(req, res) {
    try {
        const flights = await adminFlightsService();
        res.json({ data: flights });
    } catch (e) {
        res.status(500).json({ message: "Server error" });
    }
}
