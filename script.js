/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Interactive Features & Form Validation
   ============================================ */

/**
 * DOM Elements Reference
 */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('nav a');
const contactForm = document.querySelector('.contact-form');
const projectLinks = document.querySelectorAll('.project-link');
const projectCards = document.querySelectorAll('.project-card');
const filterButtons = document.querySelectorAll('.filter-btn');

// Lightbox elements
let lightboxModal = null;
let lightboxImage = null;

/**
 * STEP 1: HAMBURGER MENU TOGGLE
 * Toggle navigation menu visibility on mobile devices
 */
function toggleMenu() {
    try {
        if (hamburger && navMenu) {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Log for debugging
            console.log('Menu toggled. Active state:', navMenu.classList.contains('active'));
        }
    } catch (error) {
        console.error('Error in toggleMenu:', error);
    }
}

/**
 * Close menu when a link is clicked
 */
function closeMenuOnLinkClick() {
    try {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger?.classList.remove('active');
                console.log('Menu closed on link click');
            });
        });
    } catch (error) {
        console.error('Error in closeMenuOnLinkClick:', error);
    }
}

/**
 * STEP 2: SMOOTH SCROLLING
 * Smooth scrolling behavior for internal navigation links
 */
function initSmoothScrolling() {
    try {
        // Prevent default link behavior and scroll smoothly
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                // Only prevent default if it's not the hamburger toggle
                if (href !== '#') {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        console.log(`Scrolled to section: ${targetId}`);
                    }
                }
            });
        });
    } catch (error) {
        console.error('Error in initSmoothScrolling:', error);
    }
}

/**
 * STEP 3: LIGHTBOX FOR PROJECT IMAGES
 * Display project images in a modal lightbox view
 */
function createLightbox() {
    try {
        // Create modal if it doesn't exist
        if (!document.querySelector('.lightbox-modal')) {
            const modal = document.createElement('div');
            modal.className = 'lightbox-modal';
            modal.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close" aria-label="Close lightbox">×</button>
                    <img class="lightbox-image" src="" alt="Enlarged project image">
                    <div class="lightbox-caption"></div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // Store references
            lightboxModal = modal;
            lightboxImage = modal.querySelector('.lightbox-image');
            
            // Close lightbox on button click
            const closeBtn = modal.querySelector('.lightbox-close');
            closeBtn.addEventListener('click', closeLightbox);
            
            // Close on background click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeLightbox();
                }
            });
            
            // Close on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                    closeLightbox();
                }
            });
            
            console.log('Lightbox created successfully');
        }
    } catch (error) {
        console.error('Error in createLightbox:', error);
    }
}

/**
 * Open lightbox with image
 */
function openLightbox(imageSrc, imageAlt) {
    try {
        if (lightboxModal && lightboxImage) {
            lightboxImage.src = imageSrc;
            lightboxImage.alt = imageAlt;
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            console.log('Lightbox opened:', imageSrc);
        }
    } catch (error) {
        console.error('Error in openLightbox:', error);
    }
}

/**
 * Close lightbox
 */
function closeLightbox() {
    try {
        if (lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Re-enable scrolling
            console.log('Lightbox closed');
        }
    } catch (error) {
        console.error('Error in closeLightbox:', error);
    }
}

/**
 * Attach lightbox click handlers to project images
 */
function initLightbox() {
    try {
        const projectImages = document.querySelectorAll('.project-card img');
        projectImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', function () {
                const alt = this.getAttribute('alt');
                openLightbox(this.src, alt);
            });
        });
        console.log(`Lightbox initialized for ${projectImages.length} images`);
    } catch (error) {
        console.error('Error in initLightbox:', error);
    }
}

/**
 * STEP 4: PROJECT FILTERING
 * Filter projects by category/technology
 */
function filterProjects(category) {
    try {
        projectCards.forEach(card => {
            const tags = card.querySelectorAll('.tag');
            const hasCategory = Array.from(tags).some(tag => 
                tag.textContent.trim().toLowerCase() === category.toLowerCase()
            );

            if (category === 'all' || hasCategory) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });

        // Update active filter button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            }
        });

        console.log(`Projects filtered by: ${category}`);
    } catch (error) {
        console.error('Error in filterProjects:', error);
    }
}

/**
 * Initialize project filter buttons
 */
function initProjectFilters() {
    try {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.getAttribute('data-filter');
                filterProjects(category);
            });
        });
        console.log('Project filters initialized');
    } catch (error) {
        console.error('Error in initProjectFilters:', error);
    }
}

/**
 * STEP 5: FORM VALIDATION
 * Validate contact form fields
 */
function validateForm(event) {
    try {
        event.preventDefault();

        // Get form elements
        const nameInput = document.querySelector('#name');
        const emailInput = document.querySelector('#email');
        const subjectInput = document.querySelector('#subject');
        const messageInput = document.querySelector('#message');

        // Reset previous error states
        clearFormErrors();

        // Validation flags
        let isValid = true;

        // Validate name
        if (!nameInput.value.trim()) {
            showFieldError(nameInput, 'Name is required');
            isValid = false;
        } else if (nameInput.value.trim().length < 2) {
            showFieldError(nameInput, 'Name must be at least 2 characters');
            isValid = false;
        }

        // Validate email
        if (!emailInput.value.trim()) {
            showFieldError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate subject
        if (!subjectInput.value.trim()) {
            showFieldError(subjectInput, 'Subject is required');
            isValid = false;
        }

        // Validate message
        if (!messageInput.value.trim()) {
            showFieldError(messageInput, 'Message is required');
            isValid = false;
        } else if (messageInput.value.trim().length < 10) {
            showFieldError(messageInput, 'Message must be at least 10 characters');
            isValid = false;
        }

        // If valid, handle submission
        if (isValid) {
            handleFormSubmission(nameInput.value, emailInput.value, subjectInput.value, messageInput.value);
        } else {
            console.log('Form validation failed');
        }

    } catch (error) {
        console.error('Error in validateForm:', error);
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show error message for a form field
 */
function showFieldError(input, errorMessage) {
    try {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');

        // Create error message element if it doesn't exist
        let errorElement = input.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            input.parentNode.insertBefore(errorElement, input.nextElementSibling);
        }

        errorElement.textContent = errorMessage;
        errorElement.style.display = 'block';
        
        console.log(`Error shown for ${input.id}: ${errorMessage}`);
    } catch (error) {
        console.error('Error in showFieldError:', error);
    }
}

/**
 * Clear all form error states
 */
function clearFormErrors() {
    try {
        document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
            input.classList.remove('error');
            input.setAttribute('aria-invalid', 'false');
        });

        document.querySelectorAll('.error-message').forEach(msg => {
            msg.style.display = 'none';
        });
    } catch (error) {
        console.error('Error in clearFormErrors:', error);
    }
}

/**
 * Handle form submission
 */
function handleFormSubmission(name, email, subject, message) {
    try {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.setAttribute('role', 'alert');
        successMessage.innerHTML = `
            <h3>Thank you, ${escapeHtml(name)}!</h3>
            <p>Your message has been received. I'll get back to you soon at ${escapeHtml(email)}.</p>
        `;

        // Insert success message
        const form = document.querySelector('.contact-form');
        form.parentNode.insertBefore(successMessage, form);

        // Reset form
        form.reset();

        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);

        console.log('Form submitted successfully by:', name);

        // Log form data (in production, send to server)
        console.log('Form Data:', { name, email, subject, message });

    } catch (error) {
        console.error('Error in handleFormSubmission:', error);
    }
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Real-time form validation feedback
 */
function initRealTimeValidation() {
    try {
        const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });

        console.log('Real-time validation initialized');
    } catch (error) {
        console.error('Error in initRealTimeValidation:', error);
    }
}

/**
 * Validate individual field
 */
function validateField(input) {
    try {
        const value = input.value.trim();
        const fieldId = input.id;
        let isValid = true;
        let errorMessage = '';

        switch (fieldId) {
            case 'name':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Name is required';
                } else if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'Name must be at least 2 characters';
                }
                break;

            case 'email':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Email is required';
                } else if (!isValidEmail(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email';
                }
                break;

            case 'subject':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Subject is required';
                }
                break;

            case 'message':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Message is required';
                } else if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'Message must be at least 10 characters';
                }
                break;
        }

        // Update UI based on validation
        if (isValid) {
            input.classList.remove('error');
            input.setAttribute('aria-invalid', 'false');
            const errorMsg = input.parentNode.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.style.display = 'none';
            }
        } else {
            showFieldError(input, errorMessage);
        }

    } catch (error) {
        console.error('Error in validateField:', error);
    }
}

/**
 * INITIALIZATION
 * Initialize all interactive features when DOM is ready
 */
function initializePortfolio() {
    try {
        console.log('Portfolio initialization started');

        // Initialize hamburger menu
        if (hamburger) {
            hamburger.addEventListener('click', toggleMenu);
            closeMenuOnLinkClick(); // Initialize menu close on link click
            console.log('Hamburger menu event listener attached');
        }

        // Initialize smooth scrolling
        initSmoothScrolling();

        // Initialize lightbox
        createLightbox();
        initLightbox();

        // Initialize project filters
        if (filterButtons.length > 0) {
            initProjectFilters();
        }

        // Initialize form validation
        if (contactForm) {
            contactForm.addEventListener('submit', validateForm);
            initRealTimeValidation();
            console.log('Form validation initialized');
        }

        console.log('Portfolio initialization complete');
    } catch (error) {
        console.error('Error during portfolio initialization:', error);
    }
}

/**
 * DOM Ready Check
 * Execute initialization when DOM is fully loaded
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
    // DOM is already loaded (e.g., script is deferred)
    initializePortfolio();
}

/**
 * DEBUGGING & TESTING
 * Expose functions globally for console testing (remove in production)
 */
window.portfolioDebug = {
    toggleMenu,
    filterProjects,
    openLightbox,
    closeLightbox,
    validateForm
};

console.log('Portfolio script loaded successfully');
console.log('Debug functions available at window.portfolioDebug');
