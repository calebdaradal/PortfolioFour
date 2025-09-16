// ==========================================================================
// Navigation Component - Shared Navigation Functionality
// ==========================================================================

// Setup navigation links based on current location
function setupNavigationLinks() {
    const isInPages = window.location.pathname.includes('/pages/');
    const basePath = isInPages ? '../' : './';
    
    // Update all navigation links
    const allNavLinks = document.querySelectorAll('a[data-page]');
    allNavLinks.forEach(link => {
        const page = link.getAttribute('data-page');
        let href;
        
        if (page === 'home') {
            href = isInPages ? '../index.html' : './index.html';
        } else {
            href = isInPages ? `./${page}.html` : `./pages/${page}.html`;
        }
        
        link.setAttribute('href', href);
    });
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadSharedComponents();
    initNavigation();
});

// Load shared header and footer components
async function loadSharedComponents() {
    try {
        // Determine the correct path based on current location
        const isInPages = window.location.pathname.includes('/pages/');
        const basePath = isInPages ? '../' : './';
        
        // Load header
        const headerResponse = await fetch(`${basePath}shared/header.html`);
        const headerHTML = await headerResponse.text();
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            headerPlaceholder.innerHTML = headerHTML;
            // Set up navigation links after header is loaded
            setupNavigationLinks();
        }
        
        // Load footer
        const footerResponse = await fetch(`${basePath}shared/footer.html`);
        const footerHTML = await footerResponse.text();
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.innerHTML = footerHTML;
        }
        
        // Initialize navigation after components are loaded
        setTimeout(initNavigation, 100);
        
    } catch (error) {
        console.error('Error loading shared components:', error);
        // Fallback: initialize navigation anyway
        initNavigation();
    }
}

// Initialize navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navbarToggle = document.getElementById('navbar-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebar-close');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const navbarLinks = document.querySelectorAll('.navbar-link');
    
    // Create sidebar overlay if it doesn't exist
    let overlay = document.getElementById('sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.id = 'sidebar-overlay';
        document.body.appendChild(overlay);
    }
    
    // Mobile menu toggle functionality
    if (navbarToggle) {
        navbarToggle.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }
    
    // Close sidebar when clicking on links
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Active link highlighting
    updateActiveNavLink();
    
    // Handle page transitions
    setupPageTransitions();
    
    function toggleSidebar() {
        if (!sidebar) return;
        const isOpen = sidebar.classList.contains('open');
        if (isOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }
    
    function openSidebar() {
        if (!sidebar || !overlay || !navbarToggle) return;
        sidebar.classList.add('open');
        overlay.classList.add('show');
        navbarToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeSidebar() {
        if (!sidebar || !overlay || !navbarToggle) return;
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
        navbarToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function handleNavbarScroll() {
        if (!navbar) return;
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    function updateActiveNavLink() {
        const currentPath = window.location.pathname;
        
        // Update navbar links
        navbarLinks.forEach(link => {
            link.classList.remove('active');
            const linkPath = new URL(link.href).pathname;
            
            // Handle home page
            if (currentPath === '/' || currentPath === '/index.html') {
                if (linkPath === '/' || linkPath.endsWith('index.html')) {
                    link.classList.add('active');
                }
            } else if (currentPath.includes(linkPath) && linkPath !== '/') {
                link.classList.add('active');
            }
        });
        
        // Update sidebar links
        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            const linkPath = new URL(link.href).pathname;
            
            // Handle home page
            if (currentPath === '/' || currentPath === '/index.html') {
                if (linkPath === '/' || linkPath.endsWith('index.html')) {
                    link.classList.add('active');
                }
            } else if (currentPath.includes(linkPath) && linkPath !== '/') {
                link.classList.add('active');
            }
        });
    }
    
    function setupPageTransitions() {
        // Add smooth page transition effects
        const links = document.querySelectorAll('a[href^="/"], a[href^="./"], a[href^="../"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if it's an external link or anchor
                if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) {
                    return;
                }
                
                // Add loading state
                document.body.classList.add('page-transitioning');
                
                // Allow the browser to handle the navigation
                setTimeout(() => {
                    document.body.classList.remove('page-transitioning');
                }, 500);
            });
        });
    }
}

// Utility function to get current page name
function getCurrentPageName() {
    const path = window.location.pathname;
    if (path === '/' || path.endsWith('index.html')) {
        return 'home';
    }
    const pageName = path.split('/').pop().replace('.html', '');
    return pageName || 'home';
}

// Utility function to show notification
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
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Initialize AOS animations
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
}

// Call AOS initialization when components are loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for AOS library to load
    setTimeout(initAOS, 200);
});

// Add CSS animations
const additionalCSS = `
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

.page-transitioning {
    pointer-events: none;
}

.page-transitioning * {
    transition: opacity 0.3s ease-out;
}

/* Additional navigation styles */
.navbar-link.active {
    color: var(--color-primary) !important;
}

.sidebar-link.active {
    color: var(--color-primary) !important;
    background: rgba(0, 245, 255, 0.1) !important;
    border-left-color: var(--color-primary) !important;
}
`;

// Add additional CSS to the document
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);