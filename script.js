/* ========================================
   CASI UN BAR — Landing Page Scripts
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // --- Mobile Menu ---
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    let mobileNav = null;

    const createMobileNav = () => {
        mobileNav = document.createElement('div');
        mobileNav.className = 'nav--mobile';
        mobileNav.innerHTML = nav.innerHTML + '<a href="https://wa.me/5493534817463?text=Hola!%20Quiero%20hacer%20una%20reserva%20en%20Casi%20un%20Bar" class="btn btn--primary" target="_blank">Reservar Mesa</a>';
        document.body.appendChild(mobileNav);

        // Close on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileNav();
            });
        });
    };

    const openMobileNav = () => {
        if (!mobileNav) createMobileNav();
        menuToggle.classList.add('active');
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileNav = () => {
        if (mobileNav) {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (mobileNav && mobileNav.classList.contains('active')) {
                closeMobileNav();
            } else {
                openMobileNav();
            }
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Menu Tabs ---
    const menuTabs = document.querySelectorAll('.menu__tab');
    const menuCategories = document.querySelectorAll('.menu__category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Update active tab
            menuTabs.forEach(t => t.classList.remove('menu__tab--active'));
            tab.classList.add('menu__tab--active');

            // Show corresponding category
            menuCategories.forEach(category => {
                category.classList.remove('menu__category--active');
                if (category.id === targetTab) {
                    category.classList.add('menu__category--active');
                    // Re-trigger animations for new items
                    category.querySelectorAll('[data-animate]').forEach(el => {
                        el.classList.remove('animated');
                        void el.offsetWidth; // force reflow
                    });
                    observeElements();
                }
            });
        });
    });

    // --- Intersection Observer for Animations ---
    const observeElements = () => {
        const animatedElements = document.querySelectorAll('[data-animate]:not(.animated)');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    };

    observeElements();

    // --- Reservation Form to WhatsApp ---
    const reservationForm = document.getElementById('reservationForm');

    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('date').value;
            const people = document.getElementById('people').value;
            const message = document.getElementById('message').value.trim();

            // Format date nicely
            let formattedDate = date;
            if (date) {
                const dateObj = new Date(date + 'T12:00:00');
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                formattedDate = dateObj.toLocaleDateString('es-AR', options);
            }

            // Build WhatsApp message
            let whatsappMessage = `Hola! 👋 Quiero hacer una reserva en Casi un Bar\n\n`;
            whatsappMessage += `👤 *Nombre:* ${name}\n`;
            whatsappMessage += `📱 *Teléfono:* ${phone}\n`;
            whatsappMessage += `📅 *Fecha:* ${formattedDate}\n`;
            whatsappMessage += `👥 *Personas:* ${people}\n`;

            if (message) {
                whatsappMessage += `\n💬 *Mensaje:* ${message}`;
            }

            whatsappMessage += `\n\n¡Gracias! 🍻`;

            // Encode and open WhatsApp
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/5493534817463?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // --- Active nav link highlight on scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__nav-link');

    const highlightNav = () => {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.style.color = '';
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.style.color = 'var(--color-amber)';
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // --- Parallax effect for hero ---
    const heroBg = document.querySelector('.hero__bg-image');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroBg.style.transform = `scale(1.05) translateY(${rate}px)`;
        }, { passive: true });
    }

    // --- WhatsApp button entrance animation ---
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        whatsappFloat.style.opacity = '0';
        whatsappFloat.style.transform = 'scale(0.5)';
        setTimeout(() => {
            whatsappFloat.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.transform = 'scale(1)';
        }, 1500);
    }

    // --- Counter animation for testimonials rating ---
    const ratingScore = document.querySelector('.testimonials__rating-score');
    if (ratingScore) {
        const targetScore = 4.4;
        let currentScore = 0;

        const animateCounter = () => {
            const increment = targetScore / 40;
            currentScore += increment;

            if (currentScore < targetScore) {
                ratingScore.textContent = currentScore.toFixed(1);
                requestAnimationFrame(animateCounter);
            } else {
                ratingScore.textContent = targetScore.toFixed(1);
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(ratingScore);
    }

    // --- Current year in footer ---
    const yearEl = document.querySelector('.footer__copyright');
    if (yearEl) {
        yearEl.innerHTML = yearEl.innerHTML.replace('2026', new Date().getFullYear());
    }

});
