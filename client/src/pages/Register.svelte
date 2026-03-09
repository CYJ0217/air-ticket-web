<script>
    let email = "";
    let password="";
    let message = "";

    async function register(e){
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                body: JSON.stringify({email, password}),
                headers: {"Content-Type": "application/json"},
            });
            const data = await response.json();
            if (response.ok) {
                message = data.message || "register success";
            } else message = data?.message ?? "register failed";
        }catch (error) {
            console.error(error);
            message = "server problem";
        }
    }

</script>

<div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-400 to-sky-500 p-4">
    <div class="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 text-center">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Create an account</h2>

        <form class="flex flex-col gap-4" on:submit={register}>
            <input
                    type="email"
                    placeholder="Email address"
                    bind:value={email}
                    required
                    class="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <input
                    type="password"
                    placeholder="Password"
                    bind:value={password}
                    required
                    class="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <button
                    type="submit"
                    class="bg-sky-500 hover:bg-sky-400 text-white font-semibold py-3 rounded-lg transition"
            >
                Sign Up
            </button>
        </form>

        {#if message}
            <p class="text-gray-500 mt-4">{message}</p>
        {/if}

        <p class="text-sm text-gray-600 mt-6">
            Already have an account?
            <a href="/login" class="text-sky-600 hover:underline font-medium">Login here</a>
        </p>
    </div>
</div>