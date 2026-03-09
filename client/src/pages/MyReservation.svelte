<script>
    import {onMount} from "svelte";
    import HomeButton from "../components/HomeButton.svelte";
    import ReservationCard from "../components/ReservationCard.svelte";
    import Toast from "../components/Toast.svelte";
    const token = localStorage.getItem("token");

    let loading = false;
    let reservations = [];
    let toastMessage="";
    let showToast=false;

    async function deleteReservation(id){

        const res = await fetch(`http://localhost:3000/api/reservations/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        });

        if(res.ok){
            reservations = reservations.filter(r => r.id !=id);
            toastMessage="Your reservation is successfully canceled";
        }
        else{
            toastMessage="Fail to cancel";
        }
        showToast=true;

        setTimeout(() => {
            showToast = false;
            toastMessage = "";
        }, 2000);
    }


    async function loadReservation(){
        if(!token){
            toastMessage = "Login required";
            return;
        }
        loading=true;
        try {
            const res = await fetch("http://localhost:3000/api/reservations/my", {
                headers: {"Authorization": `Bearer ${token}`}
            });
            const data = await res.json();
            if (!res.ok) {
                toastMessage = data.message;
            }
            reservations = data.data || [];
            if (!reservations.length) {
                toastMessage = "Can't find reservations";
            }
        }catch(e){
                console.error(e);
            toastMessage = "MyPage Server error";
            }finally{loading = false;}
        }
    onMount(loadReservation);
</script>


<section class="max-w-3xl mx-auto p-4 mt-20">
    <h2 class="text-2xl font-semibold text-center mb-6">My Reservation</h2>

    {#if loading}
        <p class="text-center text-gray-500">Loading…</p>
    {:else if reservations.length}
        <ul class="space-y-4">
            {#each reservations as r}
                <ReservationCard
                        reservation={r}
                        onDelete={deleteReservation}
                />
            {/each}
        </ul>

    {:else}
        <p class="text-center text-gray-500">No reservations found.</p>
    {/if}
</section>

<div class="mt-10 flex justify-center">
    <HomeButton />
</div>

<Toast message={toastMessage} show={showToast} />
