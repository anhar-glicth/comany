/**
 * NusaTech Solutions - Company Profile Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. THEME SWITCHER (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const body = document.body;

    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
    } else {
        body.classList.remove('dark-theme');
    }

    // Toggle theme event listener
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });


    /* ==========================================================================
       2. MOBILE MENU HAMBURGER NAVIGATION
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const hamburgerIcon = mobileMenuToggle.querySelector('i');

    const toggleMobileMenu = () => {
        mobileMenu.classList.toggle('open');
        const isOpen = mobileMenu.classList.contains('open');
        
        // Toggle hamburger icon
        if (isOpen) {
            hamburgerIcon.className = 'fa-solid fa-xmark';
        } else {
            hamburgerIcon.className = 'fa-solid fa-bars';
        }
    };

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking any mobile link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================================================
       3. SCROLL PROGRESS BAR & HEADER SCROLLED CLASS
       ========================================================================== */
    const progressBar = document.getElementById('scroll-progress-bar');
    const mainHeader = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        const scrollDistance = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Update top progress bar
        if (documentHeight > 0) {
            const scrollPercentage = (scrollDistance / documentHeight) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        }

        // Add class to header when scrolled past 50px
        if (scrollDistance > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }

        // Show/hide Back to Top Button
        if (scrollDistance > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Back to top button action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================================================
       4. TYPING TEXT ANIMATION (HERO SECTION)
       ========================================================================== */
    const typingTextElement = document.getElementById('typing-text');
    const words = ["Web Development.", "Mobile Application.", "UI/UX Design.", "Cloud Integration.", "Digital Marketing."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    const typeAnimation = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete character
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Deleting is faster
        } else {
            // Type character
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // Normal typing speed
        }

        // If typing is complete
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 1500; // Delay before start deleting
        } 
        // If deleting is complete
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Delay before typing next word
        }

        setTimeout(typeAnimation, typeSpeed);
    };

    if (typingTextElement) {
        setTimeout(typeAnimation, 1000);
    }


    /* ==========================================================================
       5. ACTIVE NAVIGATION LINK ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-link');

    const highlightActiveLink = () => {
        const scrollPosition = window.scrollY + 100; // offset for nav height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveLink);


    /* ==========================================================================
       6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ==========================================================================
       7. STATS COUNTER ANIMATION (ABOUT US SECTION)
       ========================================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = current;
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animateCounters();
                animatedStats = true;
            }
        });
    }, {
        threshold: 0.5
    });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       8. PORTFOLIO FILTER SYSTEM
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    // Show item
                    item.classList.add('show');
                } else {
                    // Hide item
                    item.classList.remove('show');
                }
            });
        });
    });


    /* ==========================================================================
       9. PORTFOLIO DETAIL MODALS
       ========================================================================== */
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');
    const modals = document.querySelectorAll('.project-modal');

    // Open Modal
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // prevent bg scroll
            }
        });
    });

    // Close Modal
    const closeModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // restore scroll
    };

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.project-modal');
            closeModal(modal);
        });
    });

    // Close on click outside modal content
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.project-modal.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });


    /* ==========================================================================
       10. TESTIMONIALS CAROUSEL / SLIDER
       ========================================================================== */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dotIndicators = document.querySelectorAll('.dot-indicator');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    const slideCount = testimonialSlides.length;
    let autoSlideInterval;

    const showSlide = (index) => {
        // Wrap index if out of bounds
        if (index >= slideCount) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slideCount - 1;
        } else {
            currentSlide = index;
        }

        // Apply slide active class
        testimonialSlides.forEach((slide, idx) => {
            slide.classList.remove('active');
            if (idx === currentSlide) {
                slide.classList.add('active');
            }
        });

        // Translate the slides wrapper container
        const slider = document.getElementById('testimonials-slider');
        if (slider) {
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        }

        // Update dots indicators active states
        dotIndicators.forEach((dot, idx) => {
            dot.classList.remove('active');
            if (idx === currentSlide) {
                dot.classList.add('active');
            }
        });
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    // Button controls
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }

    // Dot indicators click events
    dotIndicators.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const slideIdx = parseInt(e.target.getAttribute('data-slide'), 10);
            showSlide(slideIdx);
            resetAutoSlide();
        });
    });

    // Auto sliding interval
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 8000); // changes every 8s
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    if (slideCount > 0) {
        startAutoSlide();
    }


    /* ==========================================================================
       11. CONTACT FORM VALIDATION & SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const successAlert = document.getElementById('form-success-alert');
    const closeAlertBtn = document.getElementById('close-alert-btn');

    // Helper for validating email format
    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    // Helper to toggle validation error class
    const setValidationResult = (inputElement, errorElement, isValid) => {
        const formGroup = inputElement.closest('.form-group');
        if (isValid) {
            formGroup.classList.remove('invalid');
        } else {
            formGroup.classList.add('invalid');
        }
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');

            // Perform check validations
            const isNameValid = nameInput.value.trim() !== "";
            const isEmailValid = emailInput.value.trim() !== "" && isValidEmail(emailInput.value.trim());
            const isSubjectValid = subjectInput.value.trim() !== "";
            const isMessageValid = messageInput.value.trim() !== "";

            setValidationResult(nameInput, document.getElementById('error-name'), isNameValid);
            setValidationResult(emailInput, document.getElementById('error-email'), isEmailValid);
            setValidationResult(subjectInput, document.getElementById('error-subject'), isSubjectValid);
            setValidationResult(messageInput, document.getElementById('error-message'), isMessageValid);

            const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

            if (isFormValid) {
                // Show loading state
                const btnText = submitBtn.querySelector('.btn-text-content');
                const btnSpinner = submitBtn.querySelector('.loading-spinner');

                btnText.classList.add('hidden');
                btnSpinner.classList.remove('hidden');
                submitBtn.disabled = true;

                // Simulate API post call (2 seconds delay)
                setTimeout(() => {
                    // Hide spinner, reset button
                    btnText.classList.remove('hidden');
                    btnSpinner.classList.add('hidden');
                    submitBtn.disabled = false;

                    // Show success feedback window
                    successAlert.classList.remove('hidden');
                    contactForm.reset();
                }, 2000);
            }
        });
    }

    // Close success feedback alert panel
    if (closeAlertBtn) {
        closeAlertBtn.addEventListener('click', () => {
            successAlert.classList.add('hidden');
        });
    }


    /* ==========================================================================
       12. FLOATING WHATSAPP CHAT WIDGET
       ========================================================================== */
    const waTriggerBtn = document.getElementById('wa-trigger-btn');
    const waChatWindow = document.getElementById('wa-chat-window');
    const waCloseBtn = document.getElementById('wa-close-btn');

    if (waTriggerBtn && waChatWindow) {
        waTriggerBtn.addEventListener('click', () => {
            waChatWindow.classList.toggle('hidden');
        });
    }

    if (waCloseBtn) {
        waCloseBtn.addEventListener('click', () => {
            waChatWindow.classList.add('hidden');
        });
    }

    // Close WhatsApp window if clicking anywhere else outside of the widget container
    document.addEventListener('click', (e) => {
        const waWidget = document.getElementById('wa-widget');
        if (waWidget && !waWidget.contains(e.target)) {
            waChatWindow.classList.add('hidden');
        }
    });

});
