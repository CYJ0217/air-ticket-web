<script>
    let { active } = $props();
    let user = $state(null);
    let roles = $derived(user?.role || []);
    let isUser = $derived(roles.includes("user"));
    let isAdmin = $derived(roles.includes("admin"));

    $effect(() => {
        try {
            const existingUser = localStorage.getItem("user");
            user = existingUser ? JSON.parse(existingUser) : null;
        } catch (e) {
            console.error("localStorage error", e);
            user = null;
        }
    });

    function logout(e) {
        e.preventDefault();
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        user = null;
        location.href = "/login";
    }
</script>

<nav class="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow z-50">
    <div
            class="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
        <a href="/" class="flex items-center gap-2 group">

            <span
                    class="text-lg sm:text-xl font-bold tracking-tight text-sky-700 group-hover:text-sky-800">
                WingGo
            </span>
        </a>

        <div class="flex items-center gap-3 text-sm sm:text-base">
            {#if isAdmin}
                <a
                        href="/allFlights"
                        class="border border-sky-400 text-sky-500 font-semibold px-3 py-1.5 rounded-lg hover:bg-sky-400 hover:text-white transition"
                        class:underline={active === "/allFlights"}
                >
                    All Flights
                </a>
                <a
                        href="/logout"
                        onclick={logout}
                        class="bg-sky-500 text-white font-semibold px-3 py-1.5 rounded-lg shadow hover:bg-sky-400 ">
                    Logout
                </a>
            {/if}

            {#if isUser}
                <span class="hidden sm:inline text-gray-500">
                    ✈ {user.email || "user"}
                </span>
                <a
                        href="/myReservation"
                        class="border border-sky-400 text-sky-500 font-semibold px-3 py-1.5 rounded-lg hover:bg-sky-400 hover:text-white transition"
                        class:underline={active === "/myReservation"}>
                    My Reservations
                </a>
                <a
                        href="/editProfile"
                        class="border border-sky-400 text-sky-500 font-semibold px-3 py-1.5 rounded-lg hover:bg-sky-400 hover:text-white transition"
                        class:underline={active === "/editProfile"}>
                    Edit Profile
                </a>
                <a
                        href="/logout"
                        onclick={logout}
                        class="bg-sky-500 text-white font-semibold px-3 py-1.5 rounded-lg shadow hover:bg-sky-400 ">
                    Logout
                </a>
            {:else}

            {/if}
        </div>
    </div>
</nav>
