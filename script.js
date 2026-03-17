document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for Navigation Links (Handled mostly via CSS scroll-behavior, but enhanced here)
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start' // Align to the top of the viewport
                });
            }
        });
    });

    // Handle Form Submission (Mock)
    const ctaForm = document.querySelector('.cta-form');
    if (ctaForm) {
        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = ctaForm.querySelector('input[type="email"]');
            const submitBtn = ctaForm.querySelector('button[type="submit"]');
            
            if (emailInput.value) {
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Request Sent!';
                submitBtn.style.background = 'var(--accent-neon)';
                submitBtn.style.color = '#000';
                
                setTimeout(() => {
                    emailInput.value = '';
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                }, 3000);
            }
        });
    }

    // Dynamic Header Background on Scroll
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 14, 23, 0.9)';
            header.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
        } else {
            header.style.background = 'var(--glass-bg)';
            header.style.borderBottomColor = 'var(--glass-border)';
        }
    });
});
