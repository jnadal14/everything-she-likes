/**
 * Everything She Likes - Magazine Website
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initCursorGlow();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initNavBackground();
});

/**
 * Cursor Glow Effect (Desktop Only)
 */
function initCursorGlow() {
    const cursorGlow = document.querySelector('.cursor-glow');
    
    if (!cursorGlow || !window.matchMedia('(hover: hover)').matches) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        // Smooth follow effect
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;
        
        cursorGlow.style.left = currentX + 'px';
        cursorGlow.style.top = currentY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.mobile-menu');
    const menuLinks = document.querySelectorAll('.mobile-menu-content a');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll-based Fade In Animations
 */
function initScrollAnimations() {
    // Add fade-in class to elements that should animate
    const animatedElements = document.querySelectorAll(
        '.featured-article, .issue-card, .contributor, .about-content, .pull-quote, .section-header'
    );
    
    animatedElements.forEach(el => el.classList.add('fade-in'));
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));
    
    // Stagger animation for grid items
    const staggerContainers = document.querySelectorAll('.issues-grid, .contributors-grid');
    
    staggerContainers.forEach(container => {
        const items = container.children;
        Array.from(items).forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

/**
 * Navigation Background on Scroll
 */
function initNavBackground() {
    const nav = document.querySelector('.nav');
    const hero = document.querySelector('.hero');
    
    if (!nav || !hero) return;
    
    const heroHeight = hero.offsetHeight;
    
    function updateNav() {
        const scrollY = window.scrollY;
        
        if (scrollY > heroHeight - 100) {
            nav.style.mixBlendMode = 'normal';
            nav.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.mixBlendMode = 'difference';
            nav.style.backgroundColor = 'transparent';
            nav.style.backdropFilter = 'none';
        }
    }
    
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
}

/**
 * Parallax Effect for Hero (Optional Enhancement)
 */
function initParallax() {
    const hero = document.querySelector('.hero-content');
    
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const opacity = 1 - (scrollY / 600);
        const translateY = scrollY * 0.3;
        
        hero.style.opacity = Math.max(0, opacity);
        hero.style.transform = `translateY(${translateY}px)`;
    }, { passive: true });
}

/**
 * Image Lazy Loading (if images are added)
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (!images.length) return;
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

