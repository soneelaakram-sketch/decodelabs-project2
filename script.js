document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // =========================================
    // 1. HAMBURGER MENU TOGGLE
    // =========================================
    const hamburger = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    function toggleMenu() {
        const isActive = hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', toggleMenu);

    navMenu.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
            hamburger.focus();
        }
    });

    // =========================================
    // 2. SMOOTH SCROLL
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =========================================
    // 3. ACTIVE NAV LINK ON SCROLL
    // =========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function updateActiveLink() {
        let current = '';
        const scrollPosition = window.pageYOffset + 120;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.style.color = '';
            link.style.fontWeight = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = '#6C63FF';
                link.style.fontWeight = '600';
            }
        });
    }

    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(function() {
            updateActiveLink();
            scrollTimeout = null;
        }, 100);
    });

    updateActiveLink();

    // =========================================
    // 4. CONTACT FORM
    // =========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            alert('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }

    // =========================================
    // 5. KEYBOARD ACCESSIBILITY
    // =========================================
    hamburger.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });

    // =========================================
    // 6. CONSOLE GREETING
    // =========================================
    console.log('🚀 DecodeLabs | Project 2: Responsive Web Layout');
    console.log('📱 Built with ❤️ for the future of the web');
    console.log('💡 "Coding for the device that hasn\'t been invented yet."');
    console.log('📚 Documentation: MDN Web Docs | CSS-Tricks | CanIUse.com');

    // =========================================
    // 7. REDUCED MOTION
    // =========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.querySelectorAll('.btn-primary, .btn-secondary, .about-card, .project-card, .tool-card')
            .forEach(function(el) {
                el.style.transition = 'none';
            });
    }

    console.log('✅ Project 2 loaded successfully!');
});