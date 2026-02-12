// DOM Elements
const navLinks = document.querySelectorAll('.nav-link, .footer-link');
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const errorLinks = document.querySelectorAll('.error-link');
const errorModal = document.getElementById('errorModal');
const modalClose = document.querySelector('.modal-close');
const modalGoHome = document.getElementById('modal-go-home');
const navbar = document.querySelector('.navbar');
const mainLogo = document.getElementById('main-logo');
const footerLogo = document.getElementById('footer-logo');

// Variables
let lastScrollY = window.scrollY;
let scrollTimeout;

// Track current state
let currentState = {
    section: 'home',
    modalOpen: false
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded - initializing...');
    
    // Initialize all components
    initLogoBehavior();
    initNavbarScroll();
    setupStatsAnimation();
    initMobileMenu();
    initErrorModal();
    initForms();
    initSmoothScrolling();
    initHistoryAPI();
    preloadImages();
    handleInitialHash();
});

// ===== HISTORY API FOR BACK/FORWARD BUTTONS =====
function initHistoryAPI() {
    if (!history.state) {
        history.replaceState({ 
            section: 'home', 
            modalOpen: false,
            timestamp: Date.now()
        }, '', '#home');
    }
    
    window.addEventListener('popstate', function(e) {
        console.log('Popstate triggered:', e.state);
        
        if (e.state) {
            if (e.state.modalOpen === true) {
                errorModal.classList.add('active');
                currentState.modalOpen = true;
            } else {
                errorModal.classList.remove('active');
                currentState.modalOpen = false;
                
                if (e.state.section) {
                    const sectionId = e.state.section;
                    const targetSection = document.getElementById(sectionId);
                    
                    if (targetSection) {
                        const navbarHeight = navbar.offsetHeight;
                        const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        
                        updateNavToSection(sectionId);
                    }
                }
            }
        } else {
            errorModal.classList.remove('active');
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            updateNavToHome();
            history.replaceState({ 
                section: 'home', 
                modalOpen: false,
                timestamp: Date.now()
            }, '', '#home');
        }
    });
}

function handleInitialHash() {
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetSection = document.getElementById(hash);
        if (targetSection) {
            setTimeout(() => {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                updateNavToSection(hash);
                
                history.replaceState({ 
                    section: hash, 
                    modalOpen: false,
                    timestamp: Date.now()
                }, '', `#${hash}`);
            }, 100);
        }
    }
}

// ===== LOGO BEHAVIOR - SIMULATE REFRESH =====
function initLogoBehavior() {
    if (mainLogo) {
        mainLogo.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Main logo clicked - simulating refresh...');
            simulateLogoRefresh();
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            updateNavToHome();
            errorModal.classList.remove('active');
            
            history.pushState({ 
                section: 'home', 
                modalOpen: false,
                timestamp: Date.now()
            }, '', '#home');
            
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    }
    
    if (footerLogo) {
        footerLogo.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Footer logo clicked - simulating refresh...');
            simulateLogoRefresh();
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            updateNavToHome();
            errorModal.classList.remove('active');
            
            history.pushState({ 
                section: 'home', 
                modalOpen: false,
                timestamp: Date.now()
            }, '', '#home');
        });
    }
}

function simulateLogoRefresh() {
    if (document.getElementById('logo-loading-overlay')) {
        return;
    }
    
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'logo-loading-overlay';
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0A0A2A 0%, #12123B 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;
    
    const loadingContent = document.createElement('div');
    loadingContent.style.cssText = `
        text-align: center;
    `;
    
    const loadingLogo = document.createElement('div');
    loadingLogo.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 40px;
    `;
    
    const logoIcon = document.createElement('div');
    logoIcon.textContent = '🚀';
    logoIcon.style.cssText = `
        font-size: 80px;
        background: linear-gradient(135deg, #FFD700, #7B2CBF);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 4px 8px rgba(255, 215, 0, 0.5));
        margin-right: 20px;
    `;
    
    const logoText = document.createElement('div');
    logoText.textContent = 'STACKLY';
    logoText.style.cssText = `
        font-family: 'Playfair Display', serif;
        font-weight: 700;
        font-size: 48px;
        color: #FFFFFF;
        text-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
    `;
    
    const spinner = document.createElement('div');
    spinner.style.cssText = `
        width: 60px;
        height: 60px;
        border: 5px solid rgba(255, 215, 0, 0.2);
        border-top: 5px solid #FFD700;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 30px;
    `;
    
    const loadingText = document.createElement('div');
    loadingText.textContent = 'Initializing Stackly...';
    loadingText.style.cssText = `
        color: #C5C5E0;
        font-size: 1.2rem;
        font-weight: 500;
        letter-spacing: 1px;
    `;
    
    const style = document.createElement('style');
    style.id = 'loading-spinner-style';
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    loadingLogo.appendChild(logoIcon);
    loadingLogo.appendChild(logoText);
    loadingContent.appendChild(loadingLogo);
    loadingContent.appendChild(spinner);
    loadingContent.appendChild(loadingText);
    loadingOverlay.appendChild(loadingContent);
    document.body.appendChild(loadingOverlay);
    
    setTimeout(() => {
        loadingOverlay.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            if (loadingOverlay.parentNode) {
                document.body.removeChild(loadingOverlay);
            }
            const spinnerStyle = document.getElementById('loading-spinner-style');
            if (spinnerStyle) {
                document.head.removeChild(spinnerStyle);
            }
        }, 500);
    }, 1500);
}

function updateNavToHome() {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#home') {
            link.classList.add('active');
        }
    });
    
    currentState.section = 'home';
    currentState.modalOpen = false;
}

function updateNavToSection(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
    
    currentState.section = sectionId;
    currentState.modalOpen = false;
}

// ===== NAVBAR SCROLL BEHAVIOR =====
function initNavbarScroll() {
    handleNavbarScroll();
    
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleNavbarScroll, 10);
    });
}

function handleNavbarScroll() {
    const currentScrollY = window.scrollY;
    
    navbar.classList.remove('hidden');
    
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
}

// ===== STATISTICS ANIMATION =====
function setupStatsAnimation() {
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    observer.observe(statsContainer);
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const originalText = stat.textContent;
        const isPercentage = originalText.includes('%');
        const isPlus = originalText.includes('+');
        const targetValue = parseInt(originalText.replace(/[^0-9]/g, ''));
        let currentValue = 0;
        const duration = 2000;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            currentValue = Math.floor(targetValue * easeOutQuart);
            
            if (progress < 1) {
                stat.textContent = currentValue + (isPercentage ? '%' : isPlus ? '+' : '');
                requestAnimationFrame(animate);
            } else {
                stat.textContent = originalText;
            }
        };
        
        animate();
    });
}

// ===== MOBILE MENU - FIXED VERTICAL LINES ISSUE =====
function initMobileMenu() {
    mobileToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-menu') && !e.target.closest('.mobile-toggle') && window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.add('fa-bars');
            mobileToggle.querySelector('i').classList.remove('fa-times');
        }
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.add('fa-bars');
                mobileToggle.querySelector('i').classList.remove('fa-times');
            }
        });
    });
}

// ===== ERROR MODAL =====
function initErrorModal() {
    errorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Error link clicked:', this.textContent);
            
            errorModal.classList.add('active');
            currentState.modalOpen = true;
            
            history.pushState({ 
                section: currentState.section, 
                modalOpen: true,
                timestamp: Date.now()
            }, '', window.location.hash || '#home');
        });
    });
    
    modalClose.addEventListener('click', function() {
        errorModal.classList.remove('active');
        currentState.modalOpen = false;
        
        history.pushState({ 
            section: currentState.section, 
            modalOpen: false,
            timestamp: Date.now()
        }, '', window.location.hash || '#home');
    });
    
    errorModal.addEventListener('click', function(e) {
        if (e.target === errorModal) {
            errorModal.classList.remove('active');
            currentState.modalOpen = false;
            
            history.pushState({ 
                section: currentState.section, 
                modalOpen: false,
                timestamp: Date.now()
            }, '', window.location.hash || '#home');
        }
    });
    
    modalGoHome.addEventListener('click', function(e) {
        e.preventDefault();
        errorModal.classList.remove('active');
        currentState.modalOpen = false;
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        updateNavToHome();
        
        history.pushState({ 
            section: 'home', 
            modalOpen: false,
            timestamp: Date.now()
        }, '', '#home');
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && errorModal.classList.contains('active')) {
            errorModal.classList.remove('active');
            currentState.modalOpen = false;
            
            history.pushState({ 
                section: currentState.section, 
                modalOpen: false,
                timestamp: Date.now()
            }, '', window.location.hash || '#home');
        }
    });
}

// ===== FORM HANDLING =====
function initForms() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#contact-name')?.value;
            const email = this.querySelector('#contact-email')?.value;
            const subject = this.querySelector('#contact-subject')?.value;
            const message = this.querySelector('#contact-message')?.value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
            this.reset();
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('#newsletter-email').value;
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            alert(`Thank you! You've been subscribed to our newsletter with email: ${email}`);
            this.reset();
        });
    }
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (this.classList.contains('error-link')) return;
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    errorModal.classList.remove('active');
                    currentState.modalOpen = false;
                    
                    history.pushState({ 
                        section: targetId, 
                        modalOpen: false,
                        timestamp: Date.now()
                    }, '', href);
                    
                    updateNavToSection(targetId);
                }
            }
        });
    });
}

// ===== PRELOAD IMAGES =====
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ===== RESIZE HANDLER =====
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        }
    }, 250);
});

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        }
        
        if (errorModal.classList.contains('active')) {
            errorModal.classList.remove('active');
            currentState.modalOpen = false;
            
            history.pushState({ 
                section: currentState.section, 
                modalOpen: false,
                timestamp: Date.now()
            }, '', window.location.hash || '#home');
        }
    }
});