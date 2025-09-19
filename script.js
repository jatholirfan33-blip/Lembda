// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initPreloader();
    initNavigation();
    initThemeToggle();
    initScrollEffects();
    initAnimatedCounters();
    initParticles();
    initContactForm();
    initSmoothScrolling();
    initBackToTop();
    initPortfolioFilter();
    initScrollAnimations();
    initTypingAnimation();
    initScrollIndicator();
    initEnhancedParticles();
    initHeroAnimations();
});

// Preloader
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// Navigation
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');
    const body = document.body;
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show');
        });
    }
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    }
    
    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
    
    // Header scroll effect (theme-aware)
    const updateHeaderOnScroll = () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        if (window.scrollY > 100) {
            header.style.background = isDark ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = 'none';
        }
    };

    window.addEventListener('scroll', updateHeaderOnScroll);
    // Initialize once on load
    updateHeaderOnScroll();
    
    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector('.nav-link[href*=' + sectionId + ']');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                correspondingNavLink?.classList.add('active');
            } else {
                correspondingNavLink?.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    const header = document.getElementById('header');
    
    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        // Refresh header styling to match new theme
        if (typeof updateHeaderOnScroll === 'function') {
            updateHeaderOnScroll();
        } else {
            // Fallback: minimal adjust based on theme
            const isDark = newTheme === 'dark';
            header.style.background = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
        }
    });
    
    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Scroll Effects
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .blog-card, .value-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Animated Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / speed;
                
                animateCounter(counter, target, increment);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
    
    function animateCounter(counter, target, increment) {
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            counter.textContent = Math.ceil(current);
            
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            }
        }, 1);
    }
}

// Particles Animation
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Wrap around edges
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }
    }
    
    // Create particles
    function createParticles() {
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new Particle());
        }
    }
    
    // Draw connections between particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (120 - distance) / 120 * 0.2;
                    ctx.globalAlpha = opacity;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        drawConnections();
        requestAnimationFrame(animate);
    }
    
    createParticles();
    animate();
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        if (validateForm()) {
            // Simulate form submission
            submitForm();
        }
    });
    
    function validateForm() {
        let isValid = true;
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Name validation
        if (name === '') {
            showError('name-error', 'Name is required');
            isValid = false;
        } else if (name.length < 2) {
            showError('name-error', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Email validation
        if (email === '') {
            showError('email-error', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email-error', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Subject validation
        if (subject === '') {
            showError('subject-error', 'Subject is required');
            isValid = false;
        } else if (subject.length < 3) {
            showError('subject-error', 'Subject must be at least 3 characters');
            isValid = false;
        }
        
        // Message validation
        if (message === '') {
            showError('message-error', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showError('message-error', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    function clearErrors() {
        const errorElements = document.querySelectorAll('.form-error');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }
    
    function submitForm() {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            showSuccessMessage();
            form.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }
    
    function showSuccessMessage() {
        // Create and show success notification
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 0.75rem;
                box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
                z-index: 10000;
                animation: slideInRight 0.5s ease-out;
            ">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-check-circle"></i>
                    <span>Message sent successfully!</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Modern Portfolio System
function initPortfolioSystem() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const modal = document.getElementById('portfolio-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');
    
    // Portfolio filtering
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter portfolio cards with animation
            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
    
    // Portfolio modal functionality
    portfolioCards.forEach(card => {
        const viewBtn = card.querySelector('[data-action="view"]');
        const externalBtn = card.querySelector('[data-action="external"]');
        
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = viewBtn.getAttribute('data-project');
                openPortfolioModal(projectId);
            });
        }
        
        if (externalBtn) {
            externalBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                // Simulate external link (in real app, would open actual project URL)
                window.open('#', '_blank');
            });
        }
    });
    
    // Modal close functionality
    if (modalClose) {
        modalClose.addEventListener('click', closePortfolioModal);
    }
    
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closePortfolioModal);
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closePortfolioModal();
        }
    });
    
    function openPortfolioModal(projectId) {
        const projectData = getProjectData(projectId);
        
        modalBody.innerHTML = `
            <div class="modal-project">
                <div class="modal-project-header">
                    <div class="modal-project-image">
                        <div class="modal-placeholder">
                            <i class="${projectData.icon}"></i>
                        </div>
                    </div>
                    <div class="modal-project-info">
                        <h2>${projectData.title}</h2>
                        <p class="modal-project-subtitle">${projectData.subtitle}</p>
                        <div class="modal-tags">
                            ${projectData.technologies.map(tech => `<span class="modal-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="modal-project-content">
                    <div class="modal-section">
                        <h3>Project Overview</h3>
                        <p>${projectData.description}</p>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Key Features</h3>
                        <ul>
                            ${projectData.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Technical Highlights</h3>
                        <ul>
                            ${projectData.technical.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="modal-actions">
                        <a href="#" class="modal-btn primary">View Live Demo</a>
                        <a href="#" class="modal-btn secondary">View Source</a>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closePortfolioModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function getProjectData(projectId) {
        const projects = {
            'ecommerce': {
                title: 'E-Commerce Platform',
                subtitle: 'Modern online shopping experience',
                icon: 'fas fa-shopping-cart',
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                description: 'A comprehensive e-commerce solution built with modern web technologies. Features include product catalog management, shopping cart functionality, secure payment processing, and order tracking.',
                features: [
                    'Responsive product catalog with advanced filtering',
                    'Secure payment integration with Stripe',
                    'Real-time inventory management',
                    'Customer account management and order history',
                    'Admin dashboard for store management'
                ],
                technical: [
                    'React.js frontend with Redux state management',
                    'Node.js/Express backend with RESTful APIs',
                    'MongoDB database with Mongoose ODM',
                    'JWT authentication and authorization',
                    'AWS S3 for image storage and CDN'
                ]
            },
            'healthcare': {
                title: 'HealthCare App',
                subtitle: 'Revolutionary patient management system',
                icon: 'fas fa-heartbeat',
                technologies: ['Flutter', 'Firebase', 'Node.js', 'WebRTC'],
                description: 'A comprehensive healthcare management application that connects patients with healthcare providers through telemedicine features and real-time health monitoring.',
                features: [
                    'Video consultation with healthcare providers',
                    'Appointment scheduling and management',
                    'Electronic health records (EHR) integration',
                    'Medication reminders and tracking',
                    'Real-time health monitoring dashboard'
                ],
                technical: [
                    'Flutter for cross-platform mobile development',
                    'Firebase for real-time database and authentication',
                    'WebRTC for video communication',
                    'Node.js backend for API services',
                    'HIPAA-compliant security implementation'
                ]
            },
            'ai-analytics': {
                title: 'AI Analytics Dashboard',
                subtitle: 'Intelligent business insights platform',
                icon: 'fas fa-chart-network',
                technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
                description: 'An advanced analytics platform that leverages artificial intelligence to provide predictive insights and business intelligence for data-driven decision making.',
                features: [
                    'Predictive analytics using machine learning',
                    'Real-time data visualization and reporting',
                    'Custom dashboard creation tools',
                    'Automated alert and notification system',
                    'Integration with multiple data sources'
                ],
                technical: [
                    'Python backend with TensorFlow/Scikit-learn',
                    'React.js frontend with D3.js visualizations',
                    'PostgreSQL database with time-series optimization',
                    'Apache Kafka for real-time data streaming',
                    'Docker containerization and Kubernetes orchestration'
                ]
            },
            'finance': {
                title: 'Finance Management',
                subtitle: 'Comprehensive financial tracking solution',
                icon: 'fas fa-calculator',
                technologies: ['Vue.js', 'Express', 'MySQL', 'Chart.js'],
                description: 'A sophisticated financial management platform that helps businesses track expenses, manage budgets, and generate comprehensive financial reports.',
                features: [
                    'Expense tracking and categorization',
                    'Budget planning and monitoring',
                    'Financial reporting and analytics',
                    'Multi-currency support',
                    'Bank account integration'
                ],
                technical: [
                    'Vue.js frontend with Vuex state management',
                    'Express.js RESTful API backend',
                    'MySQL database with financial data optimization',
                    'Chart.js for interactive financial visualizations',
                    'Plaid API for bank account connectivity'
                ]
            },
            'learning': {
                title: 'Learning Management',
                subtitle: 'Interactive educational platform',
                icon: 'fas fa-graduation-cap',
                technologies: ['React Native', 'GraphQL', 'PostgreSQL', 'AWS'],
                description: 'An innovative learning management system that provides personalized learning experiences with interactive content, progress tracking, and social learning features.',
                features: [
                    'Personalized learning paths and recommendations',
                    'Interactive course content with multimedia',
                    'Progress tracking and achievement system',
                    'Social learning and discussion forums',
                    'Offline content synchronization'
                ],
                technical: [
                    'React Native for cross-platform mobile app',
                    'GraphQL API with Apollo Server',
                    'PostgreSQL database with full-text search',
                    'AWS services for content delivery and storage',
                    'Redis for caching and session management'
                ]
            },
            'cloud': {
                title: 'Cloud Infrastructure',
                subtitle: 'Scalable enterprise solution',
                icon: 'fas fa-server',
                technologies: ['AWS', 'Kubernetes', 'Terraform', 'Docker'],
                description: 'A robust cloud infrastructure solution designed for enterprise scalability, featuring auto-scaling capabilities, load balancing, and comprehensive security measures.',
                features: [
                    'Auto-scaling infrastructure based on demand',
                    'Load balancing and high availability',
                    'Comprehensive monitoring and alerting',
                    'Security compliance and encryption',
                    'Cost optimization and resource management'
                ],
                technical: [
                    'AWS cloud services (EC2, RDS, S3, CloudFront)',
                    'Kubernetes orchestration for container management',
                    'Terraform for infrastructure as code',
                    'Docker containerization for applications',
                    'CI/CD pipeline with Jenkins and GitLab'
                ]
            }
        };
        
        return projects[projectId] || projects['ecommerce'];
    }
}

// Scroll Animations
function initScrollAnimations() {
    // Animate elements on scroll
    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    };
    
    const observer = new IntersectionObserver(animateOnScroll, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe sections for animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => observer.observe(section));
}

// Newsletter Form
document.querySelector('.newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = this.querySelector('input[type="email"]').value;
    
    if (email) {
        // Simulate newsletter subscription
        const button = this.querySelector('button');
        const originalHTML = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i>';
            this.querySelector('input').value = '';
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.disabled = false;
            }, 2000);
        }, 1500);
    }
});

// Add loading animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .animate {
        animation: fadeInUp 0.8s ease-out;
    }
    
    /* Additional hover effects for interactive elements */
    .service-card {
        cursor: pointer;
    }
    
    .portfolio-item {
        cursor: pointer;
    }
    
    .blog-card {
        cursor: pointer;
    }
    
    .job-card {
        cursor: pointer;
    }
`;
document.head.appendChild(style);

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    // Handle scroll events here if needed
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Enhanced Hero Functionality

// Typing Animation
function initTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing-text');
    
    typingElements.forEach((element, index) => {
        const text = element.getAttribute('data-text');
        const delay = parseInt(element.getAttribute('data-delay')) || 0;
        
        // Clear the element initially
        element.textContent = '';
        element.style.borderRight = '3px solid #fff';
        
        setTimeout(() => {
            typeText(element, text, 100);
        }, delay);
    });
}

function typeText(element, text, speed) {
    let i = 0;
    element.style.width = '0';
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            element.style.width = 'auto';
            i++;
        } else {
            clearInterval(timer);
            // Remove typing cursor after completion
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }, speed);
}

// Scroll Indicator
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const scrollArrow = document.querySelector('.scroll-arrow');
    
    if (scrollIndicator && scrollArrow) {
        scrollArrow.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
        
        // Hide scroll indicator when user scrolls down
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(20px)';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(0)';
            }
        });
    }
}

// Enhanced Particles for Hero
function initEnhancedParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: 0, y: 0 };
    
    // Track mouse movement
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Enhanced Particle class
    class EnhancedParticle {
        constructor() {
            this.reset();
            this.opacity = Math.random() * 0.6 + 0.2;
            this.baseOpacity = this.opacity;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 3 + 1;
            this.color = this.getRandomColor();
        }
        
        getRandomColor() {
            const colors = ['#2563eb', '#7c3aed', '#06b6d4', '#8b5cf6'];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            // Mouse interaction
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                this.vx += (dx / distance) * force * 0.1;
                this.vy += (dy / distance) * force * 0.1;
                this.opacity = Math.min(1, this.baseOpacity + force * 0.5);
            } else {
                this.opacity = this.baseOpacity;
            }
            
            this.x += this.vx;
            this.y += this.vy;
            
            // Wrap around edges
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
            
            // Add some randomness
            this.vx += (Math.random() - 0.5) * 0.02;
            this.vy += (Math.random() - 0.5) * 0.02;
            
            // Limit velocity
            this.vx = Math.max(-2, Math.min(2, this.vx));
            this.vy = Math.max(-2, Math.min(2, this.vy));
        }
        
        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            
            // Create gradient
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.radius
            );
            gradient.addColorStop(0, this.color);
            gradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = gradient;
            ctx.fill();
        }
    }
    
    // Create enhanced particles
    function createEnhancedParticles() {
        particles = [];
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new EnhancedParticle());
        }
    }
    
    // Draw connections between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const opacity = (150 - distance) / 150 * 0.3;
                    ctx.globalAlpha = opacity;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animateEnhanced() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        drawConnections();
        requestAnimationFrame(animateEnhanced);
    }
    
    createEnhancedParticles();
    animateEnhanced();
    
    // Recreate particles on resize
    window.addEventListener('resize', createEnhancedParticles);
}

// Hero Animations
function initHeroAnimations() {
    // Enhanced counter animation for hero stats
    const heroCounters = document.querySelectorAll('.hero-stat .stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateHeroCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    heroCounters.forEach(counter => observer.observe(counter));
    
    // Parallax effect for tech illustration
    const techIllustration = document.querySelector('.tech-illustration');
    if (techIllustration) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.1;
            techIllustration.style.transform = `translateY(${parallax}px)`;
        });
    }
    
    // 3D tilt effect on hover for hero buttons
    const heroButtons = document.querySelectorAll('.hero-btn-primary, .hero-btn-secondary');
    heroButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            button.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
    });
}

function animateHeroCounter(counter, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            counter.textContent = target + '+';
            clearInterval(timer);
        } else {
            counter.textContent = Math.ceil(current);
        }
    }, 16); // 60fps
}