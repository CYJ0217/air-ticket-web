<script>
    import hero from "../assets/plane.jpg";
    import AdminAddFlight from "../lib/AdminAddFlight.svelte";
    import UserFlightList from "../lib/UserFlightList.svelte";

    let user = JSON.parse(localStorage.getItem("user"));
    const roles = user?.role || [];
    const isAdmin = roles.includes("admin");
    const isUser = roles.includes("user");
    const token = localStorage.getItem("token");

    let message = "";
    function moveToSeatSelectPage(flightId) {
        if (!user) {
            message = "Please login first";
            location.href = `/`;
            return;
        }
        location.href = `/flights/${flightId}`;
    }


    let userOrigin = "";
    let userDestination = "";
    let flights = [];
    let searching = false;

    async function searchFlights(e) {
        e.preventDefault();
        message = "";
        searching = true;
        try {
            const params = new URLSearchParams();
            const o = userOrigin.trim().toUpperCase();
            const d = userDestination.trim().toUpperCase();
            if (o) params.set("origin", o);
            if (d) params.set("destination", d);

            const res = await fetch(
                `http://localhost:3000/api/flights?${params.toString()}`
            );
            const data = await res.json();
            flights = data.data || [];
            if (!flights.length) message = "No flights found";
        } catch (err) {
            console.error(err);
            message = "Failed to load flights";
        } finally {
            searching = false;
        }
    }

    const airports = [
        { code: "AMS", name: "Amsterdam" },
        { code: "ICN", name: "Incheon" },
        { code: "HND", name: "Tokyo" },
        { code: "BCN", name: "Barcelona" },
        { code: "CDG", name: "Paris" },
        { code: "LHR", name: "London" }
    ];
</script>

<main class="pt-20 bg-slate-50 min-h-screen">
    <section class="relative overflow-hidden">
        <img
                src={hero}
                alt="Airplane"
                class="w-full h-[65vh] sm:h-[70vh] object-cover"
        />
        <div
                class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60"
        ></div>

        <div
                class="absolute inset-0 flex items-center justify-center px-4"
        >
            <div
                    class="max-w-3xl w-full text-center text-white space-y-6 drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            >
                <p class="text-sm font-semibold tracking-[0.2em] uppercase text-sky-200">
                    Smart Flight Booking
                </p>
                <h1 class="text-3xl sm:text-4xl font-extrabold">
                    Find Your Next Destination
                </h1>
                <p class="text-base sm:text-lg opacity-90">
                    Book flights easily and travel the world with confidence ✈️
                </p>

                {#if isUser}
                    <form
                            class="mt-4 flex flex-wrap gap-3 justify-center bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg"
                            on:submit={searchFlights}
                    >
                        <input
                                list="airportCodes"
                                placeholder="From"
                                bind:value={userOrigin}
                                required
                                class="flex-1 min-w-[130px] px-3 py-2 rounded-lg text-gray-800 focus:ring-2 focus:ring-sky-400 outline-none"
                        />
                        <input
                                list="airportCodes"
                                placeholder="To"
                                bind:value={userDestination}
                                required
                                class="flex-1 min-w-[130px] px-3 py-2 rounded-lg text-gray-800 focus:ring-2 focus:ring-sky-400 outline-none"/>
                        <button
                                type="submit"
                                disabled={searching}
                                class="cursor-pointer px-5 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-md hover:translate-y-[-1px] disabled:opacity-60 transition">
                            {searching ? "Searching..." : "Search Flights"}
                        </button>
                    </form>
                {:else if !isAdmin && !isUser}
                    <div class="mt-4 flex flex-wrap gap-3 justify-center">
                        <a
                                href="/login"
                                class="px-5 py-2 rounded-lg font-semibold bg-white/90 text-sky-600 shadow hover:bg-white transition"
                        >
                            Login to search flights
                        </a>
                        <a
                                href="/register"
                                class="px-5 py-2 rounded-lg font-semibold border border-white/80 text-white hover:bg-white/10 transition"
                        >
                            Create a free account
                        </a>
                    </div>
                {/if}
            </div>
        </div>
    </section>

    <datalist id="airportCodes">
        {#each airports as a}
            <option value={a.code}>{a.name}</option>
        {/each}
    </datalist>

    <section class="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {#if isAdmin}
            <AdminAddFlight
                    token={token}
            />

        {:else if isUser}
            <UserFlightList
                    flights={flights}
                    message={message}
                    onSelect={moveToSeatSelectPage}
            />
        {/if}
    </section>
</main>
