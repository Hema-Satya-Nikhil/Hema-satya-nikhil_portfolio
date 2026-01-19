// ================================
// STATE MANAGEMENT
// ================================

let isMuted = false;
let lastScrollPosition = 0;
let ticking = false;

// Mouse tracking
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

// Cursor tracking
let cursorX = 0;
let cursorY = 0;
let cursorDotX = 0;
let cursorDotY = 0;

// ================================
// INTERACTIVE GRID BACKGROUND
// ================================

const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Grid configuration
const gridConfig = {
    cellSize: 40,
    glowRadius: 200,
    glowIntensity: 0.15,
    lineWidth: 1,
    lineColor: 'rgba(0, 212, 255, 0.04)',
    glowColor: 'rgba(0, 212, 255, 0.2)',
    animationSpeed: 0.1
};

// Mouse tracking
document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

// ================================
// CUSTOM CURSOR TRACKING
// ================================

const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const cursorGlow = document.querySelector('.cursor-glow');

if (cursorDot && cursorRing) {
    // Smooth position tracking for glow
    let glowX = 0;
    let glowY = 0;

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;

        // Update glow target position
        glowX = cursorX;
        glowY = cursorY;
    });

    // Smooth animation for glow
    function animateGlow() {
        if (cursorGlow) {
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
        }
        requestAnimationFrame(animateGlow);
    }

    animateGlow();

    // Animate cursor
    function animateCursor() {
        // Smooth follow for dot (faster)
        cursorDotX += (cursorX - cursorDotX) * 0.3;
        cursorDotY += (cursorY - cursorDotY) * 0.3;

        // Update positions
        cursorDot.style.left = cursorDotX + 'px';
        cursorDot.style.top = cursorDotY + 'px';
        cursorRing.style.left = cursorX + 'px';
        cursorRing.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .cta-primary, .cta-secondary, .skill-icon');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });

        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
        if (cursorGlow) {
            cursorGlow.style.opacity = '0';
        }
    });

    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        if (cursorGlow) {
            cursorGlow.style.opacity = '0.9';
        }
    });
}

// Smooth mouse following
function updateMousePosition() {
    mouseX += (targetX - mouseX) * gridConfig.animationSpeed;
    mouseY += (targetY - mouseY) * gridConfig.animationSpeed;
}

// Draw grid with glow effect
function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cols = Math.ceil(canvas.width / gridConfig.cellSize);
    const rows = Math.ceil(canvas.height / gridConfig.cellSize);

    // Draw vertical lines
    for (let i = 0; i <= cols; i++) {
        const x = i * gridConfig.cellSize;

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);

        // Calculate distance from mouse for glow effect
        const distanceFromMouse = Math.abs(mouseX - x);
        const glowStrength = Math.max(0, 1 - distanceFromMouse / gridConfig.glowRadius);

        if (glowStrength > 0) {
            const intensity = glowStrength * gridConfig.glowIntensity;
            ctx.strokeStyle = `rgba(0, 212, 255, ${intensity})`;
            ctx.lineWidth = gridConfig.lineWidth + (glowStrength * 0.8);
            ctx.shadowBlur = glowStrength * 8;
            ctx.shadowColor = gridConfig.glowColor;
        } else {
            ctx.strokeStyle = gridConfig.lineColor;
            ctx.lineWidth = gridConfig.lineWidth;
            ctx.shadowBlur = 0;
        }

        ctx.stroke();
    }

    // Draw horizontal lines
    for (let i = 0; i <= rows; i++) {
        const y = i * gridConfig.cellSize;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);

        // Calculate distance from mouse for glow effect
        const distanceFromMouse = Math.abs(mouseY - y);
        const glowStrength = Math.max(0, 1 - distanceFromMouse / gridConfig.glowRadius);

        if (glowStrength > 0) {
            const intensity = glowStrength * gridConfig.glowIntensity;
            ctx.strokeStyle = `rgba(0, 212, 255, ${intensity})`;
            ctx.lineWidth = gridConfig.lineWidth + (glowStrength * 0.8);
            ctx.shadowBlur = glowStrength * 8;
            ctx.shadowColor = gridConfig.glowColor;
        } else {
            ctx.strokeStyle = gridConfig.lineColor;
            ctx.lineWidth = gridConfig.lineWidth;
            ctx.shadowBlur = 0;
        }

        ctx.stroke();
    }

    // Draw mouse glow spot
    const gradient = ctx.createRadialGradient(
        mouseX, mouseY, 0,
        mouseX, mouseY, gridConfig.glowRadius
    );
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.03)');
    gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.01)');
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Animation loop
function animate() {
    updateMousePosition();
    drawGrid();
    requestAnimationFrame(animate);
}

// Start animation
animate();

// ================================
// PROFILE IMAGE GLOW EFFECT
// ================================

const profileContainer = document.querySelector('.profile-image-container');

if (profileContainer) {
    profileContainer.addEventListener('mousemove', (e) => {
        const rect = profileContainer.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        profileContainer.style.setProperty('--glow-x', `${x}%`);
        profileContainer.style.setProperty('--glow-y', `${y}%`);
    });

    profileContainer.addEventListener('mouseleave', () => {
        profileContainer.style.setProperty('--glow-x', '50%');
        profileContainer.style.setProperty('--glow-y', '50%');
    });
}

// ================================
// AUDIO SETUP
// ================================

const scrollSound = document.getElementById('scrollSound');
const hoverSound = document.getElementById('hoverSound');
const trainHorn = document.getElementById('trainHorn');
const trainTrack = document.getElementById('trainTrack');
const muteToggle = document.getElementById('muteToggle');
const soundOnIcon = document.getElementById('soundOn');
const soundOffIcon = document.getElementById('soundOff');

// Set audio volumes
scrollSound.volume = 0.15;
hoverSound.volume = 0.1;
trainHorn.volume = 0.2;
trainTrack.volume = 0.08;

// Mute toggle functionality
muteToggle.addEventListener('click', () => {
    isMuted = !isMuted;

    if (isMuted) {
        soundOnIcon.classList.add('hidden');
        soundOffIcon.classList.remove('hidden');
        scrollSound.muted = true;
        hoverSound.muted = true;
        trainHorn.muted = true;
        trainTrack.muted = true;
    } else {
        soundOnIcon.classList.remove('hidden');
        soundOffIcon.classList.add('hidden');
        scrollSound.muted = false;
        hoverSound.muted = false;
        trainHorn.muted = false;
        trainTrack.muted = false;
    }
});

// ================================
// SCROLL INTERACTIONS
// ================================

const hero = document.getElementById('hero');
const heroContent = document.querySelector('.hero-content');
let hasPlayedScrollSound = false;

// Smooth scroll handling with requestAnimationFrame
function handleScroll() {
    lastScrollPosition = window.scrollY;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateScrollEffects(lastScrollPosition);
            ticking = false;
        });
        ticking = true;
    }
}

function updateScrollEffects(scrollPos) {
    const heroHeight = hero.offsetHeight;
    const scrollProgress = Math.min(scrollPos / heroHeight, 1);

    // Add scrolled class when user scrolls past 50px
    if (scrollPos > 50) {
        hero.classList.add('scrolled');

        // Play scroll sound once
        if (!hasPlayedScrollSound && !isMuted) {
            playSound(scrollSound);
            hasPlayedScrollSound = true;
        }
    } else {
        hero.classList.remove('scrolled');
        hasPlayedScrollSound = false;
    }

    // Parallax effect on content (subtle)
    if (scrollProgress < 1) {
        heroContent.style.transform = `translateY(${scrollProgress * 30}px)`;
        heroContent.style.opacity = 1 - (scrollProgress * 0.5);
    }
}

// Throttled scroll listener
window.addEventListener('scroll', handleScroll, { passive: true });

// ================================
// INTERSECTION OBSERVER
// ================================

// Observe when hero section leaves viewport
const heroObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                hero.classList.add('out-of-view');
            } else {
                hero.classList.remove('out-of-view');
            }
        });
    },
    {
        threshold: 0.1,
        rootMargin: '-50px'
    }
);

heroObserver.observe(hero);

// ================================
// CTA BUTTON INTERACTIONS
// ================================

const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary:not([disabled])');

ctaButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        if (!isMuted) {
            playSound(hoverSound);
        }
    });

    button.addEventListener('click', (e) => {
        // Smooth scroll for anchor links
        if (button.getAttribute('href')?.startsWith('#')) {
            e.preventDefault();
            const targetId = button.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ================================
// AUDIO HELPER
// ================================

function playSound(audioElement) {
    if (!audioElement || isMuted) return;

    // Reset audio to start and play
    audioElement.currentTime = 0;

    // Handle audio play promise
    const playPromise = audioElement.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            // Auto-play was prevented
            console.log('Audio play prevented:', error);
        });
    }
}

// ================================
// VIDEO OPTIMIZATION
// ================================

// Grid performance optimization for mobile
function optimizeGridForDevice() {
    if (window.innerWidth < 768) {
        gridConfig.cellSize = 60;
        gridConfig.glowRadius = 150;
    } else {
        gridConfig.cellSize = 40;
        gridConfig.glowRadius = 200;
    }
    resizeCanvas();
}

window.addEventListener('resize', optimizeGridForDevice);
optimizeGridForDevice();

// ================================
// RESPONSIVE VIDEO HANDLING
// ================================

// Pause grid animation when tab is not visible (performance)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Tab is hidden - grid animation continues but could be paused if needed
        console.log('Tab hidden - grid running in background');
    } else {
        // Tab is visible
        console.log('Tab visible - grid active');
    }
});

// ================================
// PERFORMANCE OPTIMIZATION
// ================================

// Preload critical resources
window.addEventListener('load', () => {
    // Mark hero as loaded
    hero.classList.add('loaded');

    // Preload hover sound on first interaction
    document.addEventListener('mousemove', () => {
        hoverSound.load();
    }, { once: true });
});

// ================================
// KEYBOARD NAVIGATION
// ================================

document.addEventListener('keydown', (e) => {
    // Space or Enter on mute toggle
    if (e.target === muteToggle && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        muteToggle.click();
    }

    // Escape to mute audio
    if (e.key === 'Escape' && !isMuted) {
        muteToggle.click();
    }
});

// ================================
// ACCESSIBILITY ENHANCEMENTS
// ================================

// Announce mute status to screen readers
muteToggle.addEventListener('click', () => {
    const announcement = isMuted ? 'Sound muted' : 'Sound unmuted';
    muteToggle.setAttribute('aria-label', `Toggle sound - ${announcement}`);
});

// Reduce motion support
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable scroll sounds for users who prefer reduced motion
    scrollSound.volume = 0;
    hoverSound.volume = 0;
}

// ================================
// SMOOTH REVEAL ON PAGE LOAD
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ================================
// DEBUG HELPERS (Remove in production)
// ================================

// Log scroll position for debugging
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    let debugTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(debugTimeout);
        debugTimeout = setTimeout(() => {
            console.log('Scroll position:', window.scrollY);
        }, 100);
    });
}

// ================================
// SCROLL ANIMATIONS (AOS)
// ================================

// Observe elements for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.addEventListener('DOMContentLoaded', () => {
    const aosElements = document.querySelectorAll('[data-aos]');
    aosElements.forEach(el => {
        // Add base styles
        el.style.opacity = '0';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';

        // Get animation type
        const animationType = el.getAttribute('data-aos');
        const delay = el.getAttribute('data-aos-delay') || 0;

        // Set initial state based on animation type
        switch (animationType) {
            case 'fade-up':
                el.style.transform = 'translateY(50px)';
                break;
            case 'fade-down':
                el.style.transform = 'translateY(-50px)';
                break;
            case 'fade-left':
                el.style.transform = 'translateX(50px)';
                break;
            case 'fade-right':
                el.style.transform = 'translateX(-50px)';
                break;
            case 'zoom-in':
                el.style.transform = 'scale(0.9)';
                break;
            case 'flip-left':
                el.style.transform = 'perspective(1000px) rotateY(-45deg)';
                break;
        }

        if (delay) {
            el.style.transitionDelay = `${delay}ms`;
        }

        // Add animate class on scroll
        el.classList.add('aos-element');
        observeOnScroll.observe(el);
    });
});

// Add animation class
const observeOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'none';
            observeOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

// ================================
// PROJECT FILTERS
// ================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        // Play hover sound
        if (!isMuted) {
            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => { });
        }

        // Filter projects with optimized animation
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
                // Use requestAnimationFrame for smoother animation
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                });
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                // Hide after transition completes
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ================================
// IMAGE CAROUSEL FOR PROJECT CARDS
// ================================

document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.image-carousel');

    carousels.forEach(carousel => {
        const images = carousel.querySelectorAll('.carousel-img');
        const dots = carousel.querySelectorAll('.dot');
        let currentSlide = 0;
        let carouselInterval;

        function showSlide(index) {
            // Remove active class from all
            images.forEach(img => img.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Add active class to current
            images[index].classList.add('active');
            dots[index].classList.add('active');

            currentSlide = index;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % images.length;
            showSlide(currentSlide);
        }

        function startCarousel() {
            carouselInterval = setInterval(nextSlide, 3000); // Change every 3 seconds
        }

        function stopCarousel() {
            clearInterval(carouselInterval);
        }

        // Dot click handlers
        dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                stopCarousel();
                showSlide(index);
                startCarousel();
            });
        });

        // Start auto-play
        startCarousel();

        // Pause on hover
        carousel.addEventListener('mouseenter', stopCarousel);
        carousel.addEventListener('mouseleave', startCarousel);
    });
});

// ================================
// STATS COUNTER ANIMATION
// ================================

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target;
            const targetCount = parseInt(statNumber.getAttribute('data-count'));
            let currentCount = 0;
            const duration = 2000; // 2 seconds
            const increment = targetCount / (duration / 16); // 60fps

            const updateCount = () => {
                currentCount += increment;
                if (currentCount < targetCount) {
                    statNumber.textContent = Math.ceil(currentCount);
                    requestAnimationFrame(updateCount);
                } else {
                    statNumber.textContent = targetCount + '+';
                }
            };

            updateCount();
            statsObserver.unobserve(statNumber);
        }
    });
}, { threshold: 0.5 });

// Observe all stat numbers
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(num => statsObserver.observe(num));
});

// ================================
// PROJECT CARD HOVER EFFECTS
// ================================

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!isMuted) {
            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => { });
        }
    });
});

// ================================
// ACHIEVEMENT CARDS HOVER SOUND
// ================================

const achievementCards = document.querySelectorAll('.achievement-card');
achievementCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!isMuted) {
            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => { });
        }
    });
});

// ================================
// SMOOTH SCROLL FOR NAVIGATION
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// PARALLAX EFFECT FOR SECTIONS
// ================================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.education-section, .projects-section, .achievements-section');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;

        if (scrollPercent > 0 && scrollPercent < 1) {
            const sectionHeader = section.querySelector('.section-header');
            if (sectionHeader) {
                sectionHeader.style.transform = `translateY(${scrollPercent * 20 - 20}px)`;
            }
        }
    });
});

// ================================
// TIMELINE ANIMATION ON SCROLL
// ================================

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        timelineObserver.observe(item);
    });
});

// ================================
// EXPERIENCE GALLERY ANIMATIONS
// ================================

const experienceCards = document.querySelectorAll('.experience-card');

experienceCards.forEach(card => {
    // Hover sound effect
    card.addEventListener('mouseenter', () => {
        if (!isMuted) {
            hoverSound.currentTime = 0;
            hoverSound.play().catch(() => { });
        }
    });

    // 3D tilt effect on mouse move
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ================================
// ACHIEVEMENT ITEMS ANIMATION
// ================================

const achievementItemsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
            achievementItemsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        achievementItemsObserver.observe(item);
    });
});

// ================================
// MAGNETIC CURSOR EFFECT FOR CARDS
// ================================

const magneticElements = document.querySelectorAll('.project-card, .filter-btn, .cta-primary, .cta-secondary');

magneticElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = 100;

        if (distance < maxDistance) {
            const intensity = (maxDistance - distance) / maxDistance;
            element.style.transform = `translate(${x * intensity * 0.2}px, ${y * intensity * 0.2}px)`;
        }
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0)';
    });
});

// ================================
// SECTION REVEAL ANIMATIONS
// ================================

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');

            // Animate section header
            const header = entry.target.querySelector('.section-header');
            if (header) {
                header.style.opacity = '1';
                header.style.transform = 'translateY(0)';
            }
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const header = section.querySelector('.section-header');
        if (header) {
            header.style.opacity = '0';
            header.style.transform = 'translateY(30px)';
            header.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        }
        sectionObserver.observe(section);
    });
});

// ================================
// PARALLAX SCROLLING EFFECT
// ================================

let lastScrollTop = 0;
const parallaxElements = [];

document.addEventListener('DOMContentLoaded', () => {
    // Collect elements for parallax
    const sections = document.querySelectorAll('.section-header, .project-card, .timeline-content');
    sections.forEach(el => {
        parallaxElements.push({
            element: el,
            speed: 0.3
        });
    });
});

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            parallaxElements.forEach(item => {
                const rect = item.element.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

                if (isVisible) {
                    const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                    const translateY = (scrollPercent - 0.5) * 30 * item.speed;

                    // Only apply if not hovering
                    if (!item.element.matches(':hover')) {
                        item.element.style.transform = `translateY(${translateY}px)`;
                    }
                }
            });

            lastScrollTop = scrollTop;
            ticking = false;
        });

        ticking = true;
    }
});

// ================================
// SMOOTH REVEAL ON SCROLL
// ================================

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.project-card, .stat-card, .timeline-item, .experience-card');

    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.95)';
        el.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s`;

        revealObserver.observe(el);
    });
});

// Add revealed class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) scale(1) !important;
    }
`;
document.head.appendChild(style);

// ================================
// PAGE LOAD ANIMATION
// ================================

window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');

    // Trigger hero section animation
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
    }
});

// ================================
// TRAIN SOUNDS FOR EDUCATION SECTION
// ================================

// Observer for education section to play train sounds
const educationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !isMuted) {
            // Play train track background sound
            trainTrack.play().catch(e => console.log('Train track audio prevented:', e));

            // Play train horn every 15 seconds (matching animation duration)
            const hornInterval = setInterval(() => {
                if (!isMuted && entry.isIntersecting) {
                    trainHorn.currentTime = 0;
                    trainHorn.play().catch(e => console.log('Train horn audio prevented:', e));
                }
            }, 15000);

            // Play initial horn
            trainHorn.play().catch(e => console.log('Train horn audio prevented:', e));

            // Store interval for cleanup
            entry.target.hornInterval = hornInterval;
        } else {
            // Stop sounds when section is not visible
            trainTrack.pause();
            trainHorn.pause();

            // Clear interval
            if (entry.target.hornInterval) {
                clearInterval(entry.target.hornInterval);
                entry.target.hornInterval = null;
            }
        }
    });
}, { threshold: 0.3 });

// Observe education section
document.addEventListener('DOMContentLoaded', () => {
    const educationSection = document.querySelector('.education-section');
    if (educationSection) {
        educationObserver.observe(educationSection);
    }
});

// ================================
// PERFORMANCE OPTIMIZATION
// ================================

// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Scroll ended - perform cleanup if needed
    }, 100);
}, { passive: true });

