<script>
    import SeatButton from "./SeatButton.svelte";

    export let rows = [];
    export let left = [];
    export let middle = [];
    export let right = [];

    export let available = new Set();
    export let selected = new Set();

    export let onToggle;

    function seatId(row, letter) {
        return `${row}${letter}`;
    }

</script>

<div class="flex flex-col items-center gap-2 perspective-[600px]">
    {#each rows as r}
        <div class="grid grid-cols-[repeat(2,56px)_40px_repeat(3,56px)_40px_repeat(2,56px)] gap-2">
            {#each left as L}
                <SeatButton
                        seat={seatId(r, L)}
                        {available}
                        {selected}
                        onToggle={onToggle}
                />
            {/each}

            <div class="w-10"></div>

            {#each middle as M}
                <SeatButton
                        seat={seatId(r, M)}
                        {available}
                        {selected}
                        onToggle={onToggle}
                />
            {/each}

            <div class="w-10"></div>

            {#each right as R}
                <SeatButton
                        seat={seatId(r, R)}
                        {available}
                        {selected}
                        onToggle={onToggle}
                />
            {/each}
        </div>
    {/each}

</div>
