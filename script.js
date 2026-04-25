// ============================================
// SỬA MÁY THÀNH NHÂN - Mobile-first JavaScript
// ============================================

(function () {
    'use strict';

    // ---------- DOM Elements ----------
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section[id]');
    const statNumbers = document.querySelectorAll('.stat-number');

    // ---------- Mobile Menu Toggle ----------
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside (for mobile)
        document.addEventListener('click', (e) => {
            if (
                navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !hamburger.contains(e.target)
            ) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ---------- Scroll Effects ----------
    let lastScroll = 0;
    const onScroll = () => {
        const scrolled = window.pageYOffset;

        // Header background change
        if (scrolled > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top visibility
        if (scrolled > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        // Active nav link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrolled >= sectionTop && scrolled < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        lastScroll = scrolled;
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // ---------- Back to Top ----------
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------- Smooth Scroll for Anchor Links ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length <= 1) return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // ---------- Animated Counter for Stats ----------
    const animateCounter = (el, target) => {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(easeOut * target);
            el.textContent = value.toLocaleString('vi-VN') + (target >= 100 ? '+' : '');
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toLocaleString('vi-VN') + (target >= 100 ? '+' : '');
        };

        requestAnimationFrame(update);
    };

    // ---------- Intersection Observer for Animations ----------
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;

                // Trigger counter animation
                if (el.classList.contains('stat-number')) {
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    animateCounter(el, target);
                    obs.unobserve(el);
                }
            }
        });
    }, observerOptions);

    statNumbers.forEach(num => observer.observe(num));

    // ---------- Service / Why card fade-in on scroll ----------
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .why-card, .contact-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });

    // Gallery items: opacity-only fade (transform breaks CSS column layout)
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transition = 'opacity 0.5s ease';
        cardObserver.observe(item);
    });

    // ---------- Gallery Lightbox ----------
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');

    if (galleryItems.length && lightbox) {
        const images = Array.from(galleryItems).map(item => {
            const img = item.querySelector('img');
            return { src: img.src, alt: img.alt };
        });
        let currentIndex = 0;

        const showImage = (index) => {
            currentIndex = (index + images.length) % images.length;
            const { src, alt } = images[currentIndex];
            lightboxImg.src = src;
            lightboxImg.alt = alt;
            lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;

            // Preload neighbors
            const next = new Image();
            next.src = images[(currentIndex + 1) % images.length].src;
            const prev = new Image();
            prev.src = images[(currentIndex - 1 + images.length) % images.length].src;
        };

        const openLightbox = (index) => {
            showImage(index);
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
        };

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
        };

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                openLightbox(parseInt(item.dataset.index, 10));
            });
        });

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });

        // Click backdrop to close
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            else if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });

        // Touch swipe support (mobile)
        let touchStartX = 0;
        let touchEndX = 0;
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) showImage(currentIndex + 1);
                else showImage(currentIndex - 1);
            }
        }, { passive: true });
    }

    // ---------- Initial scroll check ----------
    onScroll();

    // ---------- Year in footer (dynamic) ----------
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace(
            /\d{4}/,
            new Date().getFullYear()
        );
    }
})();
