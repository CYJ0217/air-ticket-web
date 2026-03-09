<script>
    export let flight;
    export let onSelect;
</script>

<li class="bg-white rounded-xl p-4 shadow flex flex-col justify-between">
    <div>
        <div class="font-semibold text-lg mb-1">
            ✈️ {flight.origin} → {flight.destination}
        </div>
        <div class="text-sm text-gray-500 mb-3">
            {new Date(flight.departure_time).toLocaleString()}
        </div>
    </div>

    <button
            class="cursor-pointer self-end bg-sky-500 text-white font-semibold px-3 py-2 rounded-lg hover:bg-sky-400 transition"
            on:click={() => onSelect(flight.id)}
    >
        Select
    </button>
</li>
