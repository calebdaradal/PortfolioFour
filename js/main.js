// ==========================================================================
// Main JavaScript File
// ==========================================================================

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Initialize all components
    initNavbar();
    initHeroAnimations();
    initScrollEffects();
    initContactForm();
    initCollections();
    initGallery();
    initReviews();
});

// ==========================================================================
// Navbar Functionality
// ==========================================================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navbarToggle = document.getElementById('navbar-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebar-close');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const navbarLinks = document.querySelectorAll('.navbar-link');
    
    // Create sidebar overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.id = 'sidebar-overlay';
    document.body.appendChild(overlay);
    
    // Toggle mobile menu
    navbarToggle?.addEventListener('click', toggleSidebar);
    sidebarClose?.addEventListener('click', closeSidebar);
    overlay?.addEventListener('click', closeSidebar);
    
    // Close sidebar when clicking on links
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Active link highlighting
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
    
    function toggleSidebar() {
        const isOpen = sidebar.classList.contains('open');
        if (isOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }
    
    function openSidebar() {
        sidebar.classList.add('open');
        overlay.classList.add('show');
        navbarToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
        navbarToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function handleNavbarScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Update navbar links
                navbarLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
                
                // Update sidebar links
                sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ==========================================================================
// Hero Section Animations
// ==========================================================================
function initHeroAnimations() {
    createParticleSystem();
    initTypingEffect();
    initScrollIndicator();
}

function createParticleSystem() {
    const particlesContainer = document.getElementById('hero-particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: ${Math.random() > 0.5 ? '#00f5ff' : '#39ff14'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.8 + 0.2};
            animation: float ${Math.random() * 6 + 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

function initTypingEffect() {
    const titleElement = document.querySelector('.hero-title-main');
    if (!titleElement) return;
    
    const text = titleElement.textContent;
    titleElement.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            titleElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 1000);
}

function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (!scrollIndicator) return;
    
    scrollIndicator.addEventListener('click', () => {
        document.getElementById('about')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// ==========================================================================
// Scroll Effects
// ==========================================================================
function initScrollEffects() {
    // Parallax effect for hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        parallaxElements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
    
    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                skillBar.style.width = width + '%';
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => skillObserver.observe(bar));
}

// ==========================================================================
// Contact Form
// ==========================================================================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactSubmit);
    
    // Form input animations
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

async function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type=\"submit\"]');
    
    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    try {
        // Simulate form submission (replace with actual EmailJS integration)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        showNotification('Message sent successfully!', 'success');
        form.reset();
        
    } catch (error) {
        console.error('Form submission error:', error);
        showNotification('Failed to send message. Please try again.', 'error');
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// ==========================================================================
// Collections/Portfolio
// ==========================================================================
function initCollections() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const collectionsGrid = document.getElementById('collections-grid');
    
    if (!collectionsGrid) return;
    
    // Sample project data
    const projects = [
        {
            id: 1,
            title: 'E-commerce Platform',
            category: 'web',
            image: 'placeholder-image.jpg',
            description: 'Modern e-commerce solution with advanced features'
        },
        {
            id: 2,
            title: 'Mobile Banking App',
            category: 'mobile',
            image: 'placeholder-image.jpg',
            description: 'Secure and intuitive mobile banking application'
        },
        {
            id: 3,
            title: 'Brand Identity Design',
            category: 'design',
            image: 'placeholder-image.jpg',
            description: 'Complete brand identity and visual system'
        },
        {
            id: 4,
            title: 'SaaS Dashboard',
            category: 'web',
            image: 'placeholder-image.jpg',
            description: 'Analytics dashboard for SaaS applications'
        }
    ];
    
    // Render projects
    renderProjects(projects);
    
    // Filter functionality
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter projects
            const filteredProjects = filter === 'all' 
                ? projects 
                : projects.filter(project => project.category === filter);
            
            renderProjects(filteredProjects);
        });
    });
    
    function renderProjects(projectsToRender) {
        collectionsGrid.innerHTML = projectsToRender.map(project => `
            <div class=\"collection-item\" data-category=\"${project.category}\" data-aos=\"fade-up\">
                <div class=\"collection-image\">
                    <div class=\"image-placeholder\"></div>
                    <div class=\"collection-overlay\">
                        <button class=\"btn btn-primary btn-sm\" onclick=\"openProjectModal(${project.id})\">
                            View Details
                        </button>
                    </div>
                </div>
                <div class=\"collection-info\">
                    <h3 class=\"collection-title\">${project.title}</h3>
                    <p class=\"collection-description\">${project.description}</p>
                    <span class=\"collection-category\">${project.category}</span>
                </div>
            </div>
        `).join('');
        
        // Reinitialize AOS for new elements
        AOS.refresh();
    }
}

// ==========================================================================
// Gallery
// ==========================================================================
function initGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    // Sample gallery data
    const galleryItems = [
        { id: 1, src: 'placeholder-image.jpg', alt: 'Gallery Image 1' },
        { id: 2, src: 'placeholder-image.jpg', alt: 'Gallery Image 2' },
        { id: 3, src: 'placeholder-image.jpg', alt: 'Gallery Image 3' },
        { id: 4, src: 'placeholder-image.jpg', alt: 'Gallery Image 4' },
        { id: 5, src: 'placeholder-image.jpg', alt: 'Gallery Image 5' },
        { id: 6, src: 'placeholder-image.jpg', alt: 'Gallery Image 6' }
    ];
    
    // Render gallery
    galleryGrid.innerHTML = galleryItems.map(item => `
        <div class=\"gallery-item\" data-aos=\"fade-up\">
            <div class=\"gallery-image\">
                <div class=\"image-placeholder\"></div>
                <div class=\"gallery-overlay\" onclick=\"openLightbox(${item.id})\">
                    <span class=\"gallery-icon\">🔍</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// Reviews/Testimonials
// ==========================================================================
function initReviews() {
    const reviewsSlider = document.getElementById('reviews-slider');
    if (!reviewsSlider) return;
    
    // Sample reviews data
    const reviews = [
        {
            id: 1,
            name: 'John Doe',
            position: 'CEO',
            company: 'Tech Corp',
            rating: 5,
            text: 'Exceptional work! The website exceeded our expectations and delivered outstanding results.'
        },
        {
            id: 2,
            name: 'Jane Smith',
            position: 'Marketing Director',
            company: 'Creative Agency',
            rating: 5,
            text: 'Professional, creative, and delivered on time. Highly recommend for any web project.'
        },
        {
            id: 3,
            name: 'Mike Johnson',
            position: 'Founder',
            company: 'Startup Inc',
            rating: 5,
            text: 'Amazing attention to detail and great communication throughout the project.'
        }
    ];
    
    // Render reviews
    reviewsSlider.innerHTML = reviews.map(review => `
        <div class=\"review-item\" data-aos=\"fade-up\">
            <div class=\"review-content\">
                <div class=\"review-stars\">
                    ${'★'.repeat(review.rating)}
                </div>
                <p class=\"review-text\">\"${review.text}\"</p>
                <div class=\"review-author\">
                    <div class=\"author-avatar\">
                        <div class=\"avatar-placeholder\"></div>
                    </div>
                    <div class=\"author-info\">
                        <h4 class=\"author-name\">${review.name}</h4>
                        <p class=\"author-title\">${review.position}, ${review.company}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// Utility Functions
// ==========================================================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: var(--space-md) var(--space-lg);
        background: var(--color-bg-secondary);
        color: var(--color-text-primary);
        border: 1px solid var(--color-primary);
        border-radius: var(--radius-md);
        z-index: var(--z-tooltip);
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function openProjectModal(projectId) {
    console.log('Opening project modal for ID:', projectId);
    // Implement project modal functionality
}

function openLightbox(imageId) {
    console.log('Opening lightbox for image ID:', imageId);
    // Implement lightbox functionality
}

// ==========================================================================
// CSS Animations (to be added to CSS)
// ==========================================================================
const additionalCSS = `
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
}

@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

.particle {
    pointer-events: none;
}
`;

// Add additional CSS to the document
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);