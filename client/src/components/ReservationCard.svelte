<script>
    export let reservation;
    export let onDelete;
</script>

<li class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
    <div class="flex justify-between items-center mb-1">
        <strong class="text-gray-800">
            {reservation.Flight.code}
        </strong>

        <span
                class="text-xs font-medium px-2 py-1 rounded-full border
            {reservation.status === 'CONFIRMED'
                ? 'text-teal-700 border-teal-700'
                : 'text-red-700 border-red-700'}"
        >
            {reservation.status}
        </span>
    </div>

    <p class="text-gray-700">
        {reservation.Flight.origin} → {reservation.Flight.destination}
    </p>

    <p class="text-sm text-gray-500">
        {reservation.Flight.departure_time}
        ~
        {reservation.Flight.arrival_time}
    </p>

    <p class="mt-1 text-sm text-gray-600">
        Seat: <b>{reservation.seat_no}</b>
    </p>

    {#if reservation.status === "CONFIRMED"}
        <button
                class="mt-3 bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-3 py-2 rounded-lg transition"
                on:click={() => onDelete(reservation.id)}
        >
            Cancel Reservation
        </button>

    {/if}

</li>
