<script>
    export let token;

    let message = "";
    let code = "";
    let origin = "";
    let destination = "";
    let departure_time = "";
    let arrival_time = "";

    const airports = [
        { code: "AMS", name: "Amsterdam" },
        { code: "ICN", name: "Incheon" },
        { code: "HND", name: "Tokyo" },
        { code: "BCN", name: "Barcelona" },
        { code: "CDG", name: "Paris" },
        { code: "LHR", name: "London" }
    ];

    async function addFlight(e) {
        e.preventDefault();
        message = "";

        try {
            const response = await fetch("http://localhost:3000/api/flights", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    code,
                    origin,
                    destination,
                    departure_time,
                    arrival_time,
                    max_per_user: 3
                })
            });

            const data = await response.json();
            message = data.message || "Flight created successfully";

            if (response.ok) {
                code = "";
                origin = "";
                destination = "";
                departure_time = "";
                arrival_time = "";
            }
        } catch (e) {
            console.error(e);
            message = "Server error";
        }
    }
</script>

<div class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
    <div class="mb-6">
        <h2 class="text-2xl font-bold text-sky-600">✈️ Add New Flight</h2>
        <p class="text-sm text-gray-500 mt-1">
            Create a new flight schedule for users
        </p>
    </div>

    <form class="grid gap-4 sm:grid-cols-2" on:submit={addFlight}>
        <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">
                Flight Code
            </label>
            <input
                    placeholder="ex) WG123"
                    bind:value={code}
                    required
                    class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">
                Origin
            </label>
            <input
                    list="airportCodes"
                    placeholder="Select airport (ex: ICN)"
                    bind:value={origin}
                    required
                    class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">
                Destination
            </label>
            <input
                    list="airportCodes"
                    placeholder="Select airport (ex: AMS)"
                    bind:value={destination}
                    required
                    class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">
                Departure Time
            </label>
            <input
                    type="datetime-local"
                    bind:value={departure_time}
                    required
                    class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">
                Arrival Time
            </label>
            <input
                    type="datetime-local"
                    bind:value={arrival_time}
                    required
                    class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
        </div>

        <button
                type="submit"
                class="sm:col-span-2 mt-4 bg-gradient-to-r from-sky-500 to-sky-600
                   text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg
                   hover:translate-y-[-1px] transition cursor-pointer"
        >
            Create Flight
        </button>
    </form>

    <datalist id="airportCodes">
        {#each airports as a}
            <option value={a.code}>{a.name}</option>
        {/each}
    </datalist>

    {#if message}
        <div
                class="mt-6 text-center text-sm bg-sky-50 text-sky-700
                   border border-sky-200 rounded-lg px-4 py-2"
        >
            {message}
        </div>
    {/if}
</div>
