<script>
    export let seat;
    export let available;
    export let selected;
    export let onToggle;

    const isAvailable = () => available.has(seat);
    const isSelected = () => selected.has(seat);
</script>

<button
        class="
    w-14 h-10 rounded-lg border text-sm font-medium
    transition-all
    hover:scale-105
    disabled:opacity-40 disabled:cursor-not-allowed
  "
        class:bg-sky-500={selected.has(seat)}
        class:text-white={selected.has(seat)}
        class:bg-slate-200={!available.has(seat)}
        on:click={() => {

        onToggle(seat);
    }}
>

    {seat}
</button>
