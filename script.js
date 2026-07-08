// Smooth scrolling for navigation links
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

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getAnimation(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function getAnimation(element) {
    if (element.classList.contains('section-title')) {
        return 'slideInDown 0.8s ease-out forwards';
    }
    if (element.classList.contains('product-card')) {
        return 'cardFloat 0.6s ease-out forwards';
    }
    return 'slideInUp 0.8s ease-out forwards';
}

// Observe all animated elements
document.querySelectorAll('.product-card, .section-title, .feature').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add hover effect to product cards
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// CTA Button click effect
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const productsSection = document.querySelector('#products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Add to Cart button functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.product-card');
        const productName = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        
        // Create notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #FF8C42, #FF6B35);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(255, 140, 66, 0.4);
            z-index: 2000;
            animation: slideInRight 0.5s ease-out;
            font-weight: bold;
        `;
        notification.textContent = `Added ${productName} (${price}) to cart!`;
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
        
        // Button feedback
        this.textContent = 'Added ✓';
        this.style.background = 'linear-gradient(135deg, #7B2CBF, #5A189A)';
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.background = 'linear-gradient(135deg, #FF8C42, #FF6B35)';
        }, 2000);
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        
        // Create success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #7B2CBF, #5A189A);
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(123, 44, 191, 0.4);
            z-index: 2000;
            animation: slideInDown 0.5s ease-out;
            font-weight: bold;
            text-align: center;
        `;
        successMsg.textContent = 'Thank you for your message! We will get back to you soon.';
        document.body.appendChild(successMsg);
        
        // Reset form
        this.reset();
        
        // Remove message after 4 seconds
        setTimeout(() => {
            successMsg.style.animation = 'slideOutUp 0.5s ease-in';
            setTimeout(() => successMsg.remove(), 500);
        }, 4000);
    });
}

// Mouse tracking for 3D effect
const floatingCube = document.querySelector('.floating-cube');
if (floatingCube) {
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;
        floatingCube.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
    });
}

// Scroll animations
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    
    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero::before');
    if (heroBg) {
        document.documentElement.style.setProperty('--scroll-y', scrollPosition + 'px');
    }
    
    // Update navigation background opacity
    const navbar = document.querySelector('.navbar');
    if (scrollPosition > 100) {
        navbar.style.background = 'rgba(123, 44, 191, 0.98)';
    } else {
        navbar.style.background = 'rgba(123, 44, 191, 0.95)';
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.style.display = 'none';
    }
});

// Preload animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-100px);
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Active nav link highlighting
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#FFB380';
        } else {
            link.style.color = 'white';
        }
    });
});

// Lazy loading images and elements
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.opacity = '1';
                observer.unobserve(el);
            }
        });
    });
    
    document.querySelectorAll('.product-image, .product-card').forEach(el => {
        imageObserver.observe(el);
    });
}

console.log('Ahomzon website loaded successfully! 🏠');
