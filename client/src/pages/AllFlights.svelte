<script>
    import {onMount} from "svelte";

    const token = localStorage.getItem("token");

    let message = "";
    let flights = [];

    async function deleteFlights(id){

        const res = await fetch(`http://localhost:3000/api/flights/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        });

        if(res.ok){
            flights = flights.filter(f => f.id !=id);
            message = "Flight is successfully canceled";

        }
        else{
            message="Fail to cancel";
        }
    }
    async function loadFlights(){

        try {
            const res = await fetch("http://localhost:3000/api/flights/admin");
            const data = await res.json();
            if (!res.ok) {
                message = data.message;
            }
            flights = data.data || [];
            if (!flights.length) {
                message = "Can't find flights";
            }
        }catch(e){
            console.error(e);
            message = "Flights Server error";
        }
    }
    onMount(loadFlights);
</script>

<h2 class="text-2xl font-bold text-center mt-20 mb-6 text-gray-800">All Flights</h2>

{#if flights.length}
    <ul class="grid gap-4 max-w-3xl mx-auto px-4">
        {#each flights as f}
            <li class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
                <div class="flex justify-between items-center mb-2">
                    <strong class="text-sky-600 text-lg">{f.code}</strong>
                </div>
                <div class="text-gray-700 font-medium mb-1">{f.origin} → {f.destination}</div>
                <div class="text-gray-500 text-sm mb-3">{f.departure_time} ~ {f.arrival_time}</div>
                <button on:click={() => deleteFlights(f.id)}
                        class="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-3 py-1.5 rounded-lg transition">
                    Cancel Flight
                </button>
            </li>
        {/each}
    </ul>
{:else}
    <p class="text-center text-gray-500 mt-10">{message}</p>
{/if}