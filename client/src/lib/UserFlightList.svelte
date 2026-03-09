<script>
    import FlightCard from "../components/FlightCard.svelte";

    export let flights = [];
    export let message = "";
    export let onSelect;
</script>

<div>
    <h2 class="text-xl font-semibold mb-4">Available flights</h2>

    {#if flights.length > 0}
        <ul class="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {#each flights as f}
                <FlightCard flight={f} onSelect={onSelect} />
            {/each}
        </ul>
    {:else}
        <p class="text-center text-gray-500 mt-5">
            {message || "Search above to find your next flight."}
        </p>
    {/if}
</div>
