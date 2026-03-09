<script>
    import router from "page";
    import Home from "./pages/Home.svelte";
    import Header from "./components/Header.svelte";
    import Login from "./pages/Login.svelte";
    import Register from "./pages/Register.svelte";
    import SeatReservation from "./pages/SeatReservation.svelte";
    import MyReservation from "./pages/MyReservation.svelte";
    import EditProfile from "./pages/EditProfile.svelte";
    import AllFlights from "./pages/AllFlights.svelte";
    import Footer from "./components/Footer.svelte";

    let currentRoute = $state("/");
    let Page = $state();
    let context = $state({});

    router('/', (ctx) => {
        Page = Home;
        currentRoute = ctx.pathname;
    });


    router('/login',(ctx)=>{
        Page = Login;
        currentRoute = ctx.pathname;
    });

    router('/register',(ctx)=>{
        Page = Register;
        currentRoute = ctx.pathname;
    });

    router('/flights/:id',(ctx)=>{
        Page = SeatReservation;
        currentRoute = ctx.pathname;
    });

    router('/myReservation', () => {
        const token = localStorage.getItem("token");
        if (!token) {
            router('/login');
            return;
        }
        Page = MyReservation;
    });

    router('/editProfile', () => {
        const token = localStorage.getItem("token");
        if (!token) {
            router('/login');
            return;
        }
        Page = EditProfile;
    });

    router('/allFlights',(ctx)=>{
        Page = AllFlights;
        currentRoute = ctx.pathname;
    });
    router.start();
</script>

{#if currentRoute!=="/login" && currentRoute!=="/register"}
    <Header active={currentRoute} />
{/if}
<Page {context} />
{#if currentRoute !== "/login" && currentRoute !== "/register"}
    <Footer />
{/if}