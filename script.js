document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. GESTION DU MENU MOBILE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navUl = document.querySelector('#nav ul');
    const navLinks = document.querySelectorAll('#nav ul a');

    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = navUl.classList.toggle('show');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('show');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // --- 2. SMOOTH SCROLL AVEC DÉCALAGE POUR LE HEADER STICKY ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 3. ANIMATION DU HEADER AU SCROLL ---
    let lastScroll = 0;
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.padding = '10px 8%';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.padding = '15px 8%';
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // --- 4. GESTION DE LA MODALE (CERTIFICATIONS) ---
    const modal = document.getElementById("cert-modal");
    const modalImg = document.getElementById("modal-img");
    const closeBtn = document.querySelector(".close-modal");
    const certButtons = document.querySelectorAll('.js-modal-btn');

    certButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const imgUrl = this.getAttribute('href');
            modal.style.display = "flex";
            modalImg.src = imgUrl;
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', function(e) {
        if (e.target == modal) {
            closeModal();
        }
    });

    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = '';
    }

    // --- 5. COMPTEUR D'ANIMATIONS POUR PARALLAX ---
    const skillsSection = document.querySelector('.skills');
    let hasAnimated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateSkillCards();
            }
        });
    }, { threshold: 0.1 });
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    function animateSkillCards() {
        const cards = document.querySelectorAll('.skill-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // --- 6. VALIDATION ET GESTION DU FORMULAIRE DE CONTACT ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                await sendEmail();
            }
        });

        // Validation en temps réel
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                if (this.parentElement.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }

    function validateField(field) {
        const fieldGroup = field.parentElement;
        const errorMessage = fieldGroup.querySelector('.error-message');
        let isValid = true;
        let message = '';

        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            message = 'Ce champ est requis';
        } else if (field.type === 'email' && field.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                message = 'Veuillez entrer une adresse email valide';
            }
        } else if (field.name === 'name' && field.value.trim().length < 2) {
            isValid = false;
            message = 'Le nom doit contenir au moins 2 caractères';
        } else if (field.name === 'message' && field.value.trim().length < 10) {
            isValid = false;
            message = 'Le message doit contenir au moins 10 caractères';
        }

        if (!isValid) {
            fieldGroup.classList.remove('success');
            fieldGroup.classList.add('error');
            errorMessage.textContent = message;
        } else {
            fieldGroup.classList.remove('error');
            fieldGroup.classList.add('success');
            errorMessage.textContent = '';
        }

        return isValid;
    }

    function validateForm() {
        const fields = contactForm.querySelectorAll('input, textarea');
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async function sendEmail() {
        const submitBtn = contactForm.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;

        submitBtn.disabled = true;
        btnText.textContent = 'Envoi en cours...';
        formStatus.className = 'form-status loading';
        formStatus.textContent = 'Envoi du message en cours...';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        try {
            // Utilisation de FormSubmit (service gratuit d'envoi d'emails)
            const response = await fetch('https://formsubmit.co/ajax/traoremukarama@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    _captcha: 'false'
                })
            });

            const result = await response.json();

            if (response.ok) {
                formStatus.className = 'form-status success';
                formStatus.textContent = '✓ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.';
                contactForm.reset();
                
                const formGroups = contactForm.querySelectorAll('.form-group');
                formGroups.forEach(group => {
                    group.classList.remove('success', 'error');
                });

                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            } else {
                throw new Error('Erreur lors de l\'envoi');
            }
        } catch (error) {
            console.error('Erreur:', error);
            formStatus.className = 'form-status error';
            formStatus.textContent = '✗ Une erreur est survenue. Veuillez réessayer ou me contacter directement par email.';
        } finally {
            submitBtn.disabled = false;
            btnText.textContent = originalText;
        }
    }
});