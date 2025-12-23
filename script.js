document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. GESTION DU MENU MOBILE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navUl = document.querySelector('#nav ul');
    const navLinks = document.querySelectorAll('#nav ul a');

    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', function() {
            navUl.classList.toggle('show');
        });

        // Fermer le menu quand on clique sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('show');
            });
        });
    }

    // --- 2. GESTION DE LA MODALE (CERTIFICATIONS) ---
    const modal = document.getElementById("cert-modal");
    const modalImg = document.getElementById("modal-img");
    const closeBtn = document.querySelector(".close-modal");
    
    // Sélectionne tous les boutons qui ont la classe "js-modal-btn"
    const certButtons = document.querySelectorAll('.js-modal-btn');

    certButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); // Empêche le lien d'ouvrir une nouvelle page
            
            // Récupère l'URL de l'image depuis le href du bouton
            const imgUrl = this.getAttribute('href');
            
            // Affiche la modale et l'image
            modal.style.display = "flex";
            modalImg.src = imgUrl;
        });
    });

    // Fermer la modale en cliquant sur la croix
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = "none";
        });
    }

    // Fermer la modale en cliquant en dehors de l'image (sur le fond noir)
    window.addEventListener('click', function(e) {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });
});