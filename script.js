// Background selector functionality
const backgrounds = document.querySelectorAll('.hero-background');
const bgOptions = document.querySelectorAll('.bg-option');

// Function to change background
function changeBackground(bgType) {
    // Hide all backgrounds
    backgrounds.forEach(bg => {
        bg.classList.remove('active');
    });
    
    // Show selected background
    const selectedBg = document.getElementById(`bg-${bgType}`);
    if (selectedBg) {
        selectedBg.classList.add('active');
    }
    
    // Update active option
    bgOptions.forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-bg') === bgType) {
            option.classList.add('active');
        }
    });
}

// Add event listeners to background options
bgOptions.forEach(option => {
    option.addEventListener('click', () => {
        const bgType = option.getAttribute('data-bg');
        changeBackground(bgType);
    });
});

// Auto cycle backgrounds every 8 seconds
let currentBgIndex = 0;
const bgTypes = ['premium', 'beach', 'city', 'highway'];

function autoCycleBackgrounds() {
    currentBgIndex = (currentBgIndex + 1) % bgTypes.length;
    changeBackground(bgTypes[currentBgIndex]);
}

// Start auto cycle
let autoCycle = setInterval(autoCycleBackgrounds, 8000);

// Pause auto cycle when user interacts with selector
bgOptions.forEach(option => {
    option.addEventListener('click', () => {
        clearInterval(autoCycle);
        // Restart auto cycle after 30 seconds of inactivity
        setTimeout(() => {
            autoCycle = setInterval(autoCycleBackgrounds, 8000);
        }, 30000);
    });
});

// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-menu a');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Update active nav link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Highlight active section based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    changeBackground('premium');
});

// Add click-to-call functionality to all phone numbers
document.querySelectorAll('.phone').forEach(phoneElement => {
    phoneElement.addEventListener('click', function() {
        const phoneNumber = this.querySelector('span').textContent.replace(/\s/g, '');
        window.location.href = `tel:${phoneNumber}`;
    });
});

// Add WhatsApp click functionality
document.querySelectorAll('.btn-secondary[href*="whatsapp"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Add animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Social media hover effects
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});
