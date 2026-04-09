document.addEventListener('DOMContentLoaded', function() {
    // ===== ENHANCED PORTFOLIO JAVASCRIPT =====

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced scroll animations with Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.skill-category, .project-card, .hobby-item, .experience-item, .free-time-photo, .event-photo');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all sections and major elements
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('.skill-category, .project-card, .hobby-item, .experience-item');

    sections.forEach(section => observer.observe(section));
    cards.forEach(card => observer.observe(card));

    // Enhanced typing animation for hero text with cursor
    const heroText = document.querySelector('.hero-content h1');
    if (heroText) {
        const originalText = heroText.textContent;
        heroText.textContent = '';

        // Create cursor element
        const cursor = document.createElement('span');
        cursor.textContent = '|';
        cursor.style.animation = 'blink 1s infinite';
        heroText.appendChild(cursor);

        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                cursor.remove();
                heroText.textContent += originalText.charAt(i);
                heroText.appendChild(cursor);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => cursor.remove(), 1000);
            }
        }

        // Start typing animation after a short delay
        setTimeout(typeWriter, 1000);
    }

    // Add blink animation for cursor
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
        @keyframes particleFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
        }
    `;
    document.head.appendChild(style);

    // ===== ENHANCED BACK TO TOP BUTTON =====
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 20px;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    document.body.appendChild(backToTopBtn);

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Show/hide back to top button with enhanced animation
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
            backToTopBtn.style.transform = 'scale(1) translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
            backToTopBtn.style.transform = 'scale(0.8) translateY(10px)';
        }
    });

    // ===== ENHANCED SCROLL PROGRESS INDICATOR =====
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #3498db, #2ecc71);
        z-index: 1001;
        transition: width 0.3s ease;
        box-shadow: 0 0 10px rgba(52, 152, 219, 0.5);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // ===== IMAGE LIGHTBOX FUNCTIONALITY =====
    function createLightbox() {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            cursor: pointer;
            backdrop-filter: blur(5px);
        `;

        const lightboxImg = document.createElement('img');
        lightboxImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 10px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            transition: transform 0.3s ease;
        `;

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        `;

        lightbox.appendChild(lightboxImg);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);

        return { lightbox, lightboxImg, closeBtn };
    }

    const { lightbox, lightboxImg, closeBtn } = createLightbox();

    // Add click handlers for gallery images
    const galleryImages = document.querySelectorAll('.event-photo, .free-time-photo');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            lightboxImg.src = this.src;
            lightbox.style.display = 'flex';
            setTimeout(() => {
                lightbox.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            }, 10);
        });
    });

    // Close lightbox
    function closeLightbox() {
        lightbox.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.8)';
        setTimeout(() => {
            lightbox.style.display = 'none';
        }, 300);
    }

    lightbox.addEventListener('click', closeLightbox);
    closeBtn.addEventListener('click', closeLightbox);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            closeLightbox();
        }
    });

    // ===== ENHANCED HOVER EFFECTS =====
    const allCards = document.querySelectorAll('.skill-category, .project-card, .hobby-item, .experience-item');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ===== PARALLAX EFFECT FOR HERO =====
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('#hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // ===== ENHANCED LOADING ANIMATION =====
    window.addEventListener('load', () => {
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (preloader) {
                preloader.classList.add('loaded');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }
            document.body.classList.add('loaded');

            // Trigger entrance animations for visible elements
            const visibleElements = document.querySelectorAll('.animate-in');
            visibleElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        }, 1500); // Slightly longer loading time for better UX
    });

    // ===== ENHANCED MOBILE MENU =====
    const nav = document.querySelector('nav ul');
    const navContainer = document.querySelector('.nav-container');

    // Create mobile menu elements
    const mobileMenuOverlay = document.createElement('div');
    mobileMenuOverlay.className = 'mobile-menu-overlay';
    mobileMenuOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(5px);
        z-index: 999;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        display: none;
    `;

    const navToggle = document.createElement('button');
    navToggle.innerHTML = '☰';
    navToggle.className = 'nav-toggle';
    navToggle.style.cssText = `
        display: none;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 12px 15px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 18px;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        position: relative;
        z-index: 1001;
    `;

    // Enhanced mobile menu functionality
    function initMobileMenu() {
        if (window.innerWidth <= 768) {
            // Add elements to DOM
            document.body.appendChild(mobileMenuOverlay);
            navContainer.appendChild(navToggle);

            // Style the nav for mobile
            navToggle.style.display = 'block';
            nav.style.cssText = `
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: linear-gradient(135deg, rgba(44, 62, 80, 0.95), rgba(52, 73, 94, 0.95));
                backdrop-filter: blur(20px);
                border-radius: 0 0 15px 15px;
                padding: 25px 0;
                flex-direction: column;
                align-items: center;
                gap: 20px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                z-index: 1000;
                border: 1px solid rgba(255, 255, 255, 0.1);
            `;

            // Style nav links for mobile
            const navLinks = nav.querySelectorAll('a');
            navLinks.forEach(link => {
                link.style.cssText = `
                    color: white;
                    text-decoration: none;
                    font-size: 18px;
                    font-weight: 500;
                    padding: 12px 30px;
                    border-radius: 10px;
                    transition: all 0.3s ease;
                    display: block;
                    width: 200px;
                    text-align: center;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    background: rgba(255, 255, 255, 0.05);
                `;

                link.addEventListener('mouseenter', function() {
                    this.style.background = 'rgba(52, 152, 219, 0.2)';
                    this.style.borderColor = 'rgba(52, 152, 219, 0.5)';
                    this.style.transform = 'translateY(-2px)';
                });

                link.addEventListener('mouseleave', function() {
                    this.style.background = 'rgba(255, 255, 255, 0.05)';
                    this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    this.style.transform = 'translateY(0)';
                });
            });

            // Toggle menu function
            function toggleMobileMenu() {
                const isOpen = nav.style.visibility === 'visible';

                if (isOpen) {
                    // Close menu
                    nav.style.transform = 'translateY(-100%)';
                    nav.style.opacity = '0';
                    nav.style.visibility = 'hidden';
                    mobileMenuOverlay.style.opacity = '0';
                    mobileMenuOverlay.style.visibility = 'hidden';
                    setTimeout(() => {
                        mobileMenuOverlay.style.display = 'none';
                    }, 300);
                    navToggle.innerHTML = '☰';
                    document.body.style.overflow = 'auto';
                } else {
                    // Open menu
                    mobileMenuOverlay.style.display = 'block';
                    setTimeout(() => {
                        mobileMenuOverlay.style.opacity = '1';
                        mobileMenuOverlay.style.visibility = 'visible';
                        nav.style.transform = 'translateY(0)';
                        nav.style.opacity = '1';
                        nav.style.visibility = 'visible';
                    }, 10);
                    navToggle.innerHTML = '✕';
                    document.body.style.overflow = 'hidden';
                }
            }

            // Event listeners
            navToggle.addEventListener('click', toggleMobileMenu);
            mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

            // Close menu when clicking nav links
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    setTimeout(toggleMobileMenu, 300); // Small delay for smooth UX
                });
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && nav.style.visibility === 'visible') {
                    toggleMobileMenu();
                }
            });
        }
    }

    // Initialize mobile menu
    initMobileMenu();

    // Re-initialize on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            // Reset styles for desktop
            nav.style.cssText = '';
            navToggle.style.display = 'none';
            mobileMenuOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        } else {
            initMobileMenu();
        }
    });

    // ===== SCROLL-BASED NAVIGATION HIGHLIGHTING =====
    function highlightNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // Add active link styling
    const activeLinkStyle = document.createElement('style');
    activeLinkStyle.textContent = `
        nav a.active {
            color: #3498db !important;
            font-weight: bold;
        }
        nav a.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(activeLinkStyle);

    // ===== ENHANCED GALLERY ANIMATIONS =====
    const observerGallery = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 50);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.free-time-photo, .event-photo').forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px) scale(0.9)';
        img.style.transition = 'all 0.6s ease';
        observerGallery.observe(img);
    });

    // ===== PARTICLE EFFECT FOR HERO =====
    function createParticles() {
        const hero = document.querySelector('#hero');
        if (!hero) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 10}s;
            `;
            hero.appendChild(particle);
        }
    }

    createParticles();

    // ===== ENHANCED CTA BUTTON ANIMATION =====
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 15px 35px rgba(52, 152, 219, 0.4)';
        });

        ctaButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(52, 152, 219, 0.3)';
        });
    }

    // ===== LAZY LOADING FOR IMAGES =====
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log(`
    ╔══════════════════════════════════════════════════════════════╗
    ║                    Welcome to Josue's Portfolio!             ║
    ║                                                              ║
    ║  🚀 Full-Stack Developer | Java Engineer | Data Scientist   ║
    ║  📧 josuekb09@gmail.com                                      ║
    ║  🔗 https://github.com/josuekb09                             ║
    ║  💼 https://linkedin.com/in/josue-kabuya                     ║
    ╚══════════════════════════════════════════════════════════════╝
    `);
});