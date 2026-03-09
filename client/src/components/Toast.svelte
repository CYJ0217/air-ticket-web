<script>
    export let message = "";
    export let show = false;
</script>

{#if show}
    <div
            class="fixed top-20 right-6 z-50
               bg-gray-800 text-white
               px-4 py-2 rounded-lg shadow-lg
               transition"
    >
        {message}
    </div>
{/if}
