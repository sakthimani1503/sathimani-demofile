// DOM Elements
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;

// ─── Hamburger Toggle ────────────────────────────────────────────────
if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link inside it
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

// ─── Active Navigation Link on Scroll ────────────────────────────────
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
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

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// ─── Back to Top Button ──────────────────────────────────────────────
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ─── Testimonial Slider ──────────────────────────────────────────────
function showSlide(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('bg-primary');
        dots[i].classList.add('bg-gray-300');
    });

    testimonialCards[index].classList.add('active');
    dots[index].classList.remove('bg-gray-300');
    dots[index].classList.add('bg-primary');
    currentSlide = index;
}

if (prevBtn && nextBtn && testimonialCards.length > 0) {
    prevBtn.addEventListener('click', () => {
        const idx = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
        showSlide(idx);
    });

    nextBtn.addEventListener('click', () => {
        const idx = (currentSlide + 1) % testimonialCards.length;
        showSlide(idx);
    });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => showSlide(i));
    });
}

// ─── Contact Form Handler ────────────────────────────────────────────
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        // Simulate sending delay, then show success message
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Sent! ✅';
            btn.classList.remove('bg-primary', 'hover:bg-primary-dark');
            btn.classList.add('bg-green-600', 'hover:bg-green-700');

            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.classList.remove('bg-green-600', 'hover:bg-green-700');
                btn.classList.add('bg-primary', 'hover:bg-primary-dark');
                btn.disabled = false;
            }, 2500);
        }, 1500);
    });
}

// ─── Smooth scroll for all anchor links (fallback) ───────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});