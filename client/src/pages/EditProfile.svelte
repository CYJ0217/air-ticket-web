<script>
    const token = localStorage.getItem("token");

    let email = "";
    let currentPassword = "";
    let newPassword = "";
    let message = "";

    async function updateProfile(e) {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:3000/api/auth/edit", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    email,
                    currentPassword,
                    newPassword
                })
            });

            const data = await res.json();
            message = data.message;

            if (res.ok) {
                currentPassword = "";
                newPassword = "";
            }
        } catch (e) {
            console.error(e);
            message = "Server error";
        }
    }
</script>

<section class="max-w-md mx-auto mt-24 bg-white p-6 rounded-xl shadow">
    <h2 class="text-xl font-semibold mb-4 text-center">Edit Profile</h2>

    <form class="space-y-3" on:submit={updateProfile}>
        <input
                type="email"
                placeholder="New email"
                bind:value={email}
                class="w-full border rounded-lg p-2"
        />

        <input
                type="password"
                placeholder="Current password"
                bind:value={currentPassword}
                class="w-full border rounded-lg p-2"
        />

        <input
                type="password"
                placeholder="New password"
                bind:value={newPassword}
                class="w-full border rounded-lg p-2"
        />

        <button
                type="submit"
                class="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 rounded-lg"
        >
            Save changes
        </button>
    </form>

    {#if message}
        <p class="mt-4 text-center text-gray-600">{message}</p>
    {/if}
</section>
