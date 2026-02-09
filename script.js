/**
 * Modern Sidebar Component - JavaScript
 * Handles sidebar toggle, responsive behavior, and interactions
 */

// ==========================================
// DOM ELEMENTS
// ==========================================
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav-link');

// ==========================================
// STATE MANAGEMENT
// ==========================================
let isMobile = window.innerWidth < 768;
let sidebarOpen = false;

// ==========================================
// SIDEBAR TOGGLE FUNCTION
// ==========================================
function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
    sidebar.classList.toggle('open');
    
    // On mobile, show/hide overlay
    if (isMobile) {
        overlay.classList.toggle('active');
        // Prevent body scroll when sidebar is open on mobile
        document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    }
    
    // Add ripple effect to button
    createRipple(event);
}

// ==========================================
// CLOSE SIDEBAR (Mobile)
// ==========================================
function closeSidebar() {
    if (isMobile && sidebarOpen) {
        sidebarOpen = false;
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ==========================================
// RIPPLE EFFECT
// ==========================================
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// EVENT LISTENERS
// ==========================================

// Desktop toggle button
if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleSidebar);
}

// Mobile menu button
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleSidebar);
}

// Overlay click (close sidebar on mobile)
if (overlay) {
    overlay.addEventListener('click', closeSidebar);
}

// Active link highlighting
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
        
        // Close sidebar on mobile after clicking a link
        if (isMobile) {
            setTimeout(closeSidebar, 300);
        }
        
        // Prevent default for demo purposes (remove in production)
        e.preventDefault();
        
        // Smooth scroll to section (if using anchor links)
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#')) {
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ==========================================
// KEYBOARD ACCESSIBILITY
// ==========================================
document.addEventListener('keydown', (e) => {
    // Close sidebar on Escape key (mobile)
    if (e.key === 'Escape' && isMobile && sidebarOpen) {
        closeSidebar();
    }
});

// ==========================================
// RESPONSIVE BEHAVIOR
// ==========================================
function handleResize() {
    const wasMobile = isMobile;
    isMobile = window.innerWidth < 768;
    
    // If switching from mobile to desktop
    if (wasMobile && !isMobile) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        sidebarOpen = false;
    }
    
    // If switching from desktop to mobile and sidebar was open
    if (!wasMobile && isMobile && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        sidebarOpen = false;
    }
}

// Debounce resize event for better performance
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 250);
});

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================
document.documentElement.style.scrollBehavior = 'smooth';

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================
window.addEventListener('load', () => {
    // Add loaded class for animations
    document.body.classList.add('loaded');
    
    // Initialize sidebar state based on screen size and preferences
    if (!isMobile) {
        // Check localStorage for saved preference
        const savedState = localStorage.getItem('sidebarOpen');
        if (savedState === 'true') {
            sidebar.classList.add('open');
            sidebarOpen = true;
        }
    }
});

// ==========================================
// SAVE SIDEBAR STATE (Desktop only)
// ==========================================
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        if (!isMobile) {
            localStorage.setItem('sidebarOpen', sidebar.classList.contains('open'));
        }
    });
}

// ==========================================
// INTERSECTION OBSERVER (Scroll Animations for Hero Section)
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe hero section for scroll animations
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    heroSection.style.opacity = '0';
    heroSection.style.transform = 'translateY(20px)';
    heroSection.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(heroSection);
}

// ==========================================
// BUTTON INTERACTIONS
// ==========================================
const btnPrimary = document.querySelector('.btn-primary');
const btnSecondary = document.querySelector('.btn-secondary');

if (btnPrimary) {
    btnPrimary.addEventListener('click', () => {
        console.log('Get Started button clicked!');
        // Add your custom functionality here
        alert('Welcome! Let\'s get started with the Modern Sidebar Component! 🚀');
    });
}

if (btnSecondary) {
    btnSecondary.addEventListener('click', () => {
        console.log('Learn More button clicked!');
        // Add your custom functionality here
        alert('Check out the features and documentation! 📚');
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Detect if user prefers reduced motion
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.documentElement.style.setProperty('--transition-speed', '0.01s');
}

/**
 * Add custom cursor effect on nav links (optional)
 */
navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================
console.log('%c🚀 Modern Sidebar Component Loaded!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cFeatures: Responsive, Animated, Accessible', 'color: #8b5cf6; font-size: 12px;');