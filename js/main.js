// Main JavaScript for UsefulHadzNexus Ltd Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initVideoCarousel();
    initSmoothScroll();
    initContactForm();
    initScrollAnimations();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Video Carousel functionality
function initVideoCarousel() {
    const videos = document.querySelectorAll('.hero-video');
    const buttons = document.querySelectorAll('.carousel-btn');
    let currentSlide = 0;
    let autoplayInterval;
    
    function showSlide(index) {
        // Hide all videos
        videos.forEach(video => {
            video.classList.remove('active');
            video.pause();
            video.currentTime = 0;
        });
        
        // Remove active class from all buttons
        buttons.forEach(btn => btn.classList.remove('active'));
        
        // Show current video
        videos[index].classList.add('active');
        
        // Activate corresponding button
        buttons[index].classList.add('active');
        
        currentSlide = index;
        
        // Play the video with better error handling
        const currentVideo = videos[index];
        if (currentVideo) {
            // Ensure video is ready before playing
            currentVideo.load();
            
            const playPromise = currentVideo.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Video play failed:', error);
                    // Fallback: show first frame
                    currentVideo.currentTime = 0.1;
                });
            }
        }
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % videos.length;
        showSlide(currentSlide);
    }
    
    function startAutoplay() {
        // Clear any existing interval
        stopAutoplay();
        autoplayInterval = setInterval(nextSlide, 8000); // Increased to 8 seconds for better viewing
    }
    
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }
    
    // Set up button click handlers
    buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            stopAutoplay();
            showSlide(index);
            startAutoplay();
        });
    });
    
    // Handle video loading errors
    videos.forEach((video, index) => {
        video.addEventListener('error', (e) => {
            console.log(`Video ${index} failed to load:`, e);
            // Try to load next video
            if (index === currentSlide) {
                nextSlide();
            }
        });
        
        video.addEventListener('loadeddata', () => {
            console.log(`Video ${index} loaded successfully`);
        });
        
        video.addEventListener('ended', () => {
            // Auto-advance when video ends
            if (index === currentSlide) {
                nextSlide();
            }
        });
    });
    
    // Initialize carousel
    if (videos.length > 0) {
        // Start with first video
        showSlide(0);
        
        // Delay autoplay to ensure videos are loaded
        setTimeout(() => {
            startAutoplay();
        }, 3000);
        
        // Initialize play/pause button
        initVideoControls();
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            // Previous slide
            const prevSlide = (currentSlide - 1 + videos.length) % videos.length;
            stopAutoplay();
            showSlide(prevSlide);
            startAutoplay();
        } else if (e.key === 'ArrowRight') {
            // Next slide
            stopAutoplay();
            nextSlide();
            startAutoplay();
        } else if (e.key === ' ') {
            // Spacebar to pause/play current video
            e.preventDefault();
            toggleVideoPlayback();
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.service || !data.message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            if (!isValidEmail(data.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            submitForm(data);
        });
    }
}

// Form submission simulation
function submitForm(data) {
    // Show loading state
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset form
        document.getElementById('contactForm').reset();
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        
        // Store contact data in localStorage for demo purposes
        storeContactData(data);
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#34a853' : '#ea4335'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Manual close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Store contact data in localStorage
function storeContactData(data) {
    let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Video controls functionality
function initVideoControls() {
    const playPauseBtn = document.getElementById('videoPlayPause');
    const videos = document.querySelectorAll('.hero-video');
    
    if (!playPauseBtn || videos.length === 0) return;
    
    // Update play/pause icon based on video state
    function updatePlayPauseIcon() {
        const currentVideo = videos[currentSlide];
        const icon = playPauseBtn.querySelector('i');
        
        if (currentVideo.paused) {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        } else {
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        }
    }
    
    // Toggle video playback
    window.toggleVideoPlayback = function() {
        const currentVideo = videos[currentSlide];
        if (currentVideo.paused) {
            currentVideo.play();
        } else {
            currentVideo.pause();
        }
        updatePlayPauseIcon();
    };
    
    // Play/pause button click handler
    playPauseBtn.addEventListener('click', toggleVideoPlayback);
    
    // Update icon when video state changes
    videos.forEach(video => {
        video.addEventListener('play', updatePlayPauseIcon);
        video.addEventListener('pause', updatePlayPauseIcon);
        video.addEventListener('ended', updatePlayPauseIcon);
    });
    
    // Hide play/pause button when hovering over video (optional enhancement)
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
        videoContainer.addEventListener('mouseenter', () => {
            playPauseBtn.classList.remove('hidden');
        });
        
        videoContainer.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!playPauseBtn.matches(':hover')) {
                    playPauseBtn.classList.add('hidden');
                }
            }, 1000);
        });
        
        // Initially show the button
        playPauseBtn.classList.remove('hidden');
    }
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .about-content, .contact-content');
    animateElements.forEach(el => observer.observe(el));
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // In a real application, you might want to send this to a logging service
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('Page load time:', pageLoadTime + 'ms');
        }, 0);
    });
}

// Service Worker registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}