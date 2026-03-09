<script>
    const year = new Date().getFullYear();
</script>

<footer class="bg-gray-900 text-gray-300 mt-16">
    <div class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        <!-- Logo / Brand -->
        <div>
            <h2 class="text-2xl font-bold text-white">SkyReserve</h2>
            <p class="mt-3 text-gray-400">
                Fast & reliable flight booking made easy.
            </p>
        </div>

        <!-- Links -->
        <div>
            <h3 class="text-lg font-semibold text-white">Quick Links</h3>
            <ul class="mt-4 space-y-2 text-gray-400">
            <li><a href="/" class="hover:text-white">Home</a></li>
                <li><a href="/myReservation" class="hover:text-white">My Reservations</a></li>
                <li><a href="/editProfile" class="hover:text-white">Edit Profile</a></li>

            </ul>
        </div>


        <!-- Contact -->
        <div>
            <h3 class="text-lg font-semibold text-white">Contact</h3>
            <ul class="mt-4 space-y-2 text-gray-400">
                <li>Email: support@skyreserve.com</li>
                <li>Phone: +1 234 567 890</li>
                <li>Address: 123 Sky Ave, Flight City</li>
            </ul>
        </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
        © {year} SkyReserve. All Rights Reserved.
    </div>
</footer>
