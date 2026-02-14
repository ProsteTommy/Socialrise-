<script>
    function buyProduct(productName) {
        const discordLink = "https://discord.gg/TVUJ_DISCORD_ODKAZ"; 
        
        // Jednoduché potvrzení
        const confirmBuy = confirm("Chceš si objednat " + Followers + "? Budete přesměrováni na náš Discord pro dokončení platby.");
        
        if (confirmBuy) {
            window.location.href = discordLink;
        }
    {"}"}

    function showPage(pageId) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => link.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        document.getElementById('nav-' + pageId).classList.add('active');
        window.scrollTo(0, 0);
    }
</script>