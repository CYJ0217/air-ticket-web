<script>
    import { onMount } from "svelte";
    import router from "page";
    import SeatGrid from "../components/SeatGrid.svelte";
    import Toast from "../components/Toast.svelte";

    const token = localStorage.getItem("token");
    const flightId = Number(location.pathname.split("/").pop());

    let showToast = false;
    let toastMessage = "";

    let available = new Set();
    let selected = new Set();

    const left = ["A", "B"];
    const middle = ["C", "D", "E"];
    const right = ["F", "G"];
    const ROWS = Array.from({ length: 10 }, (_, i) => i + 1);

    function triggerToast(msg) {
        toastMessage = msg;
        showToast = true;
        setTimeout(() => (showToast = false), 2000);
    }

    async function loadSeats() {
        try {
            const res = await fetch(
                `http://localhost:3000/api/flights/${flightId}/seats`
            );
            const data = await res.json();
            const list = data?.data?.map((s) => s.seat_no) ?? [];
            available = new Set(list);
            selected = new Set([...selected].filter((x) => available.has(x)));
        } catch (e) {
            triggerToast("Failed to load seats.");
        }
    }

    function toggleSeat(seat) {
        if (!available.has(seat)) return;

        selected = selected.has(seat)
            ? new Set([...selected].filter((s) => s !== seat))
            : new Set([...selected, seat]);
    }

    async function reserve() {
        if (selected.size === 0) {
            triggerToast("Select at least one seat.");
            return;
        }

        try {
            const res = await fetch(
                "http://localhost:3000/api/reservations",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        flight_id: flightId,
                        seats_no: Array.from(selected),
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                triggerToast(data?.message || "Reservation failed");
                return;
            }

            triggerToast(`Booked success! : ${data.seats.join(", ")}`);
            selected = new Set();
            await loadSeats();

            setTimeout(() => router("/"), 1800);
        } catch (e) {
            triggerToast("Reservation error.");
        }
    }

    onMount(loadSeats);
</script>

<h2 class="text-center text-2xl font-bold mt-20 mb-6">
    Select Seats
</h2>

<SeatGrid
        rows={ROWS}
        {left}
        {middle}
        {right}
        {available}
        {selected}
        onToggle={toggleSeat}
/>

<div class="flex flex-col items-center gap-4 mt-6 text-lg">
    <div>
        <strong>Selected:</strong> {Array.from(selected).join(", ")}
    </div>

    <button
            class="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition"
            on:click={reserve}
    >
        Reserve Now
    </button>
</div>

<Toast message={toastMessage} show={showToast} />
