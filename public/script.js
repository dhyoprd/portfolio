// ===== Register GSAP Plugins =====
gsap.registerPlugin(ScrollTrigger);

// ===== Check if Mobile =====
const isMobile = () => window.innerWidth <= 768;

// ===== Project Data =====
let projectsData = {
    1: {
        title: "Project Name",
        category: "Web Design / Development",
        description: "A comprehensive web design and development project that showcases modern UI/UX principles with responsive design patterns. This project involved creating a full-stack application with seamless user experience across all devices.",
        image: "Project 1",
        link: "#"
    },
    2: {
        title: "Another Project",
        category: "UI/UX Design",
        description: "An innovative UI/UX design solution focused on user experience optimization and intuitive interface design for maximum engagement. The project included extensive user research, wireframing, prototyping, and final implementation.",
        image: "Project 2",
        link: "#"
    },
    3: {
        title: "Creative Project",
        category: "Branding / Identity",
        description: "Complete brand identity design including logo, color palette, typography, and comprehensive brand guidelines for consistent visual communication. This project helped establish a strong market presence for the client.",
        image: "Project 3",
        link: "#"
    },
    4: {
        title: "Mobile App",
        category: "App Design",
        description: "A sleek mobile application design with focus on performance and user-friendly navigation. The app features intuitive gestures, smooth animations, and a clean interface that delights users.",
        image: "Project 4",
        link: "#"
    }
};

// ===== Project Modal =====
function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');
    const modalCta = document.getElementById('modalCta');
    const closeBtn = modal?.querySelector('.modal-close-btn');
    const projectLinks = document.querySelectorAll('.project-link');

    if (!modal) return;

    function openModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;

        // Populate modal content
        modalImage.textContent = project.image;
        modalTitle.textContent = project.title;
        modalCategory.textContent = project.category;
        modalDescription.textContent = project.description;
        modalCta.href = project.link;

        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // GSAP animation for extra flair
        gsap.fromTo(modal.querySelector('.project-modal'), 
            { scale: 0.5, rotateX: 20, opacity: 0 },
            { scale: 1, rotateX: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        );
    }

    function closeModal() {
        gsap.to(modal.querySelector('.project-modal'), {
            scale: 0.8,
            rotateX: -10,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Event listeners
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const card = link.closest('.project-card');
            const projectId = card?.dataset.project;
            if (projectId) {
                openModal(projectId);
            }
        });
    });

    closeBtn?.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ===== Read More Toggle =====
function initReadMore() {
    const readMoreBtns = document.querySelectorAll('.read-more-btn');

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const description = btn.previousElementSibling;
            
            if (description.classList.contains('expanded')) {
                description.classList.remove('expanded');
                btn.textContent = 'Read More';
            } else {
                description.classList.add('expanded');
                btn.textContent = 'Read Less';
            }
        });
    });
}

// ===== Theme Toggle =====
const themeToggle = document.querySelector('.theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

function getThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return prefersDarkScheme.matches ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

applyTheme(getThemePreference());

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

prefersDarkScheme.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
    }
});

// ===== Mobile Menu =====
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navOverlay = document.querySelector('.nav-overlay');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (!menuToggle || !navLinks) return;

    function openMenu() {
        menuToggle.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        navLinks.classList.add('active');
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function toggleMenu() {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    menuToggle.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', closeMenu);

    // Close menu when clicking a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            if (isMobile()) {
                closeMenu();
            }
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close menu on resize to desktop
    window.addEventListener('resize', () => {
        if (!isMobile() && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ===== Horizontal Scroll Setup =====
let horizontalScroll;

function initHorizontalScroll() {
    if (isMobile()) return;


    const container = document.querySelector('.horizontal-container');
    const panels = gsap.utils.toArray('.panel');
    const panelDots = document.querySelectorAll('.panel-dot');
    const progressBar = document.querySelector('.progress-bar');

    // Make first panel visible immediately
    const firstPanelContent = panels[0].querySelector('.panel-content');
    gsap.set(firstPanelContent, { opacity: 1, x: 0 });

    // Calculate total scroll width
    const totalWidth = container.scrollWidth - window.innerWidth;

    // Main horizontal scroll animation
    horizontalScroll = gsap.to(container, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-wrapper",
            pin: true,
            scrub: 1.8,
            end: () => `+=${totalWidth * 1.5}`,
            onUpdate: (self) => {
                // Update progress bar
                if (progressBar) {
                    progressBar.style.width = `${self.progress * 100}%`;
                }

                // Update active panel dot
                const panelIndex = Math.round(self.progress * (panels.length - 1));
                panelDots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === panelIndex);
                });
            }
        }
    });

    // Panel dot click navigation
    panelDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const targetProgress = index / (panels.length - 1);
            const targetScroll = targetProgress * totalWidth;

            gsap.to(window, {
                scrollTo: { y: targetScroll + document.querySelector('.horizontal-wrapper').offsetTop },
                duration: 1,
                ease: "power3.inOut"
            });
        });
    });

    // Panel content animations - scrub for smooth reversing in both directions
    panels.forEach((panel, index) => {
        const panelContent = panel.querySelector('.panel-content');

        // Skip first panel - it's already visible and handled by hero animation
        if (index === 0) {
            // First panel fades out when leaving with scale effect
            gsap.to(panelContent, {
                opacity: 0,
                x: -80,
                scale: 0.95,
                filter: "blur(4px)",
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: horizontalScroll,
                    start: "right 40%",
                    end: "right 0%",
                    scrub: 0.3,
                }
            });
            return;
        }

        // Set initial state for other panels
        gsap.set(panelContent, { opacity: 0, x: 80, scale: 0.95, filter: "blur(4px)" });

        // Create a timeline for each panel that scrubs both directions
        const panelTl = gsap.timeline({
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalScroll,
                start: "left 100%",
                end: "right 0%",
                scrub: 0.3,
            }
        });

        // Animate in (fade in with movement)
        panelTl.to(panelContent, {
            opacity: 1,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.35,
            ease: "power2.out"
        });

        // Stay visible in the middle (longer hold)
        panelTl.to(panelContent, {
            opacity: 1,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.35
        });

        // Animate out (fade out with movement - only if not the last panel)
        if (index < panels.length - 1) {
            panelTl.to(panelContent, {
                opacity: 0,
                x: -80,
                scale: 0.95,
                filter: "blur(4px)",
                duration: 0.3,
                ease: "power2.in"
            });
        }
    });

    // About section animation
    initAboutAnimation();

    // Experience section parallax animation
    initExperienceAnimation();

    // Project cards horizontal scroll animation
    initProjectsScroll();

    // Contact section text flip animation
    initContactAnimation();
}

// ===== About Section Animation =====
function initAboutAnimation() {
    const aboutPanel = document.querySelector('.panel.about');
    const sectionTitle = aboutPanel?.querySelector('.section-title');
    const aboutTexts = gsap.utils.toArray('.about-text p');
    const skillTags = gsap.utils.toArray('.skill-tag');
    const aboutImage = document.querySelector('.about-image');
    const floatingIcons = gsap.utils.toArray('.floating-icon');

    if (!aboutPanel) return;

    // Set initial states
    if (sectionTitle) {
        gsap.set(sectionTitle, { opacity: 0, x: -50 });
    }

    gsap.set(aboutTexts, { opacity: 0, y: 30 });
    gsap.set(skillTags, { opacity: 0, scale: 0.8, y: 20 });

    if (aboutImage) {
        gsap.set(aboutImage, { opacity: 0, x: 50, scale: 0.9 });
    }

    // Set initial states for floating icons (desktop only)
    if (!isMobile() && floatingIcons.length) {
        gsap.set(floatingIcons, { opacity: 0, scale: 0, rotation: -180 });
    }

    if (isMobile()) {
        // Mobile: Vertical scroll animation
        ScrollTrigger.create({
            trigger: aboutPanel,
            start: "top 70%",
            onEnter: () => {
                const tl = gsap.timeline();

                if (sectionTitle) {
                    tl.to(sectionTitle, {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        ease: "power3.out"
                    });
                }

                tl.to(aboutTexts, {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.15,
                    ease: "power2.out"
                }, "-=0.3");

                tl.to(skillTags, {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.05,
                    ease: "back.out(1.7)"
                }, "-=0.2");

                if (aboutImage) {
                    tl.to(aboutImage, {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: "power2.out"
                    }, "-=0.4");
                }
            },
            onLeaveBack: () => {
                gsap.to([sectionTitle, aboutTexts, skillTags, aboutImage], {
                    opacity: 0,
                    duration: 0.3
                });
            }
        });
    } else {
        // Desktop: Horizontal scroll animation
        const aboutTl = gsap.timeline({
            scrollTrigger: {
                trigger: aboutPanel,
                containerAnimation: horizontalScroll,
                start: "left 70%",
                end: "left 20%",
                scrub: 0.5,
            }
        });

        // Animate title
        if (sectionTitle) {
            aboutTl.to(sectionTitle, {
                opacity: 1,
                x: 0,
                duration: 0.3,
                ease: "power2.out"
            }, 0);
        }

        // Animate text paragraphs
        aboutTexts.forEach((text, index) => {
            aboutTl.to(text, {
                opacity: 1,
                y: 0,
                duration: 0.25,
                ease: "power2.out"
            }, 0.1 + index * 0.1);
        });

        // Animate skill tags
        skillTags.forEach((tag, index) => {
            aboutTl.to(tag, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.15,
                ease: "back.out(1.7)"
            }, 0.3 + index * 0.03);
        });

        // Animate image
        if (aboutImage) {
            aboutTl.to(aboutImage, {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 0.4,
                ease: "power2.out"
            }, 0.2);
        }

        // Animate floating 3D icons
        if (floatingIcons.length) {
            floatingIcons.forEach((icon, index) => {
                aboutTl.to(icon, {
                    opacity: 0.15,
                    scale: 1,
                    rotation: 0,
                    duration: 0.4,
                    ease: "back.out(2)"
                }, 0.1 + index * 0.08);
            });

            // Add parallax effect to icons based on scroll
            floatingIcons.forEach((icon) => {
                const speed = parseFloat(icon.dataset.speed) || 0.5;
                gsap.to(icon, {
                    x: () => 100 * speed,
                    y: () => -50 * speed,
                    scrollTrigger: {
                        trigger: aboutPanel,
                        containerAnimation: horizontalScroll,
                        start: "left right",
                        end: "right left",
                        scrub: 1,
                    }
                });
            });
        }
    }
}

// ===== Experience Section Parallax Animation =====
function initExperienceAnimation() {
    const experiencePanel = document.querySelector('.panel.experience');
    const sectionTitle = experiencePanel?.querySelector('.section-title');
    const experienceCards = gsap.utils.toArray('.experience-card');
    const timelineLine = document.querySelector('.timeline-line');
    const parallaxLayers = gsap.utils.toArray('.parallax-layer');
    const parallaxShapes = gsap.utils.toArray('.parallax-shape');

    if (!experiencePanel) return;

    // Set initial states
    if (sectionTitle) {
        gsap.set(sectionTitle, { opacity: 0, y: -30 });
    }

    if (timelineLine) {
        gsap.set(timelineLine, { scaleY: 0, transformOrigin: 'top center' });
    }

    experienceCards.forEach((card) => {
        gsap.set(card, { opacity: 0, x: 50 });
    });

    // Parallax shapes start visible for parallax effect
    parallaxShapes.forEach((shape) => {
        gsap.set(shape, { opacity: 0.1 });
    });

    if (isMobile()) {
        // Mobile: Vertical scroll animation
        ScrollTrigger.create({
            trigger: experiencePanel,
            start: "top 70%",
            onEnter: () => {
                const tl = gsap.timeline();

                if (sectionTitle) {
                    tl.to(sectionTitle, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out"
                    });
                }

                if (timelineLine) {
                    tl.to(timelineLine, {
                        scaleY: 1,
                        duration: 1,
                        ease: "power2.out"
                    }, "-=0.3");
                }

                experienceCards.forEach((card, index) => {
                    tl.to(card, {
                        opacity: 1,
                        x: 0,
                        rotateY: 0,
                        duration: 0.5,
                        ease: "power2.out"
                    }, `-=${0.3}`);
                });
            },
            onLeaveBack: () => {
                gsap.to([sectionTitle, timelineLine, ...experienceCards], {
                    opacity: 0,
                    duration: 0.3
                });
            }
        });
    } else {
        // Desktop: Horizontal scroll animation with parallax
        const experienceTl = gsap.timeline({
            scrollTrigger: {
                trigger: experiencePanel,
                containerAnimation: horizontalScroll,
                start: "left 80%",
                end: "left 20%",
                scrub: 0.5,
            }
        });

        // Animate title
        if (sectionTitle) {
            experienceTl.to(sectionTitle, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            }, 0);
        }

        // Animate timeline line
        if (timelineLine) {
            experienceTl.to(timelineLine, {
                scaleY: 1,
                duration: 0.5,
                ease: "power2.out"
            }, 0.1);
        }

        // Animate experience cards with stagger
        experienceCards.forEach((card, index) => {
            experienceTl.to(card, {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: "power3.out"
            }, 0.2 + index * 0.1);
        });

        // Parallax effect for background layers - moves opposite to scroll direction
        parallaxLayers.forEach((layer) => {
            const depth = parseFloat(layer.dataset.depth) || 0.5;
            gsap.fromTo(layer, 
                { x: -100 * depth },
                {
                    x: 100 * depth,
                    scrollTrigger: {
                        trigger: experiencePanel,
                        containerAnimation: horizontalScroll,
                        start: "left right",
                        end: "right left",
                        scrub: true,
                    }
                }
            );
        });

        // Individual shape parallax with different speeds
        parallaxShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.2);
            const direction = index % 2 === 0 ? 1 : -1;
            
            gsap.fromTo(shape,
                { 
                    x: -80 * speed,
                    y: 30 * direction 
                },
                {
                    x: 80 * speed,
                    y: -30 * direction,
                    rotation: 15 * direction,
                    scrollTrigger: {
                        trigger: experiencePanel,
                        containerAnimation: horizontalScroll,
                        start: "left right",
                        end: "right left",
                        scrub: true,
                    }
                }
            );
        });

        // 3D tilt effect on experience cards based on mouse position
        experienceCards.forEach((card) => {
            const content = card.querySelector('.experience-content');
            
            content.addEventListener('mousemove', (e) => {
                const rect = content.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                
                gsap.to(content, {
                    rotateY: x * 10,
                    rotateX: -y * 10,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            content.addEventListener('mouseleave', () => {
                gsap.to(content, {
                    rotateY: 0,
                    rotateX: 0,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.5)"
                });
            });
        });
    }
}

// ===== Projects Horizontal Scroll within Work Panel =====
function initProjectsScroll() {
    const workPanel = document.querySelector('.panel.work');
    const projectsTrack = document.querySelector('.projects-track');
    const projectCards = gsap.utils.toArray('.project-card');

    if (!workPanel || !projectsTrack || !projectCards.length) return;

    // Set initial state for cards
    gsap.set(projectCards, {
        opacity: 0,
        x: isMobile() ? 0 : 100,
        y: isMobile() ? 50 : 0,
        scale: 0.9
    });

    if (isMobile()) {
        // Mobile: Simple stagger animation on vertical scroll
        ScrollTrigger.create({
            trigger: workPanel,
            start: "top 80%",
            onEnter: () => {
                gsap.to(projectCards, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: "power3.out"
                });
            },
            onLeaveBack: () => {
                gsap.to(projectCards, {
                    opacity: 0,
                    y: 50,
                    scale: 0.9,
                    duration: 0.3,
                    stagger: 0.05,
                    ease: "power2.in"
                });
            }
        });
    } else {
        // Desktop: Horizontal scroll animation
        const cardWidth = 400 + 32; // card width + gap
        const totalCardsWidth = (projectCards.length * cardWidth) - window.innerWidth + 200;

        // Animate cards in when Work panel enters
        ScrollTrigger.create({
            trigger: workPanel,
            containerAnimation: horizontalScroll,
            start: "left 60%",
            onEnter: () => {
                gsap.to(projectCards, {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out"
                });
            },
            onLeaveBack: () => {
                gsap.to(projectCards, {
                    opacity: 0,
                    x: 100,
                    scale: 0.9,
                    duration: 0.4,
                    stagger: 0.05,
                    ease: "power2.in"
                });
            }
        });

        // Create the horizontal scroll effect for the cards
        gsap.to(projectsTrack, {
            x: -totalCardsWidth,
            ease: "none",
            scrollTrigger: {
                trigger: workPanel,
                containerAnimation: horizontalScroll,
                start: "left 30%",
                end: "right 70%",
                scrub: 0.5,
            }
        });
    }
}

// ===== Contact Section Text Flip Animation =====
// ===== Contact Section Text Flip Animation =====
function initContactAnimation() {
    const contactPanel = document.querySelector('.panel.contact');
    const flipTexts = gsap.utils.toArray('.flip-text');
    const contactDetails = document.querySelector('.contact-details');

    if (!contactPanel || !flipTexts.length) return;

    // Set initial states
    // All texts start hidden and rotated
    gsap.set(flipTexts, {
        opacity: 0,
        rotateX: -90,
        y: 50,
        transformOrigin: "50% 50% -50px" // Add depth
    });

    gsap.set(contactDetails, {
        opacity: 0,
        y: 30
    });

    // Create the master timeline
    const tl = gsap.timeline({ paused: true });

    // Sequence 1: "Thank You"
    tl.to(flipTexts[0], {
        opacity: 1,
        rotateX: 0,
        y: 0,
        duration: 0.4,
        ease: "back.out(1.7)"
    })
        .to(flipTexts[0], {
            opacity: 0,
            rotateX: 90,
            y: -30,
            duration: 0.3,
            ease: "power2.in"
        }, "+=0.5"); // Stay for 0.5s

    // Sequence 2: "For Visiting :)"
    tl.to(flipTexts[1], {
        opacity: 1,
        rotateX: 0,
        y: 0,
        duration: 0.4,
        ease: "back.out(1.7)"
    }, "-=0.1") // Overlap slightly with exit
        .to(flipTexts[1], {
            opacity: 0,
            rotateX: 90,
            y: -30,
            duration: 0.3,
            ease: "power2.in"
        }, "+=0.5");

    // Sequence 3: "Let's Work Together"
    tl.to(flipTexts[2], {
        opacity: 1,
        rotateX: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.6)"
    }, "-=0.1");

    // Reveal Details
    tl.to(contactDetails, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
    }, "-=0.2");

    // Trigger Logic for Desktop vs Mobile
    if (isMobile()) {
        ScrollTrigger.create({
            trigger: contactPanel,
            start: "top 60%",
            toggleActions: "play none none reverse",
            animation: tl
        });
    } else {
        ScrollTrigger.create({
            trigger: contactPanel,
            containerAnimation: horizontalScroll,
            start: "left 60%",
            toggleActions: "play none none reverse",
            animation: tl
        });
    }
}

// ===== Nav Link Click for Horizontal Scroll =====
function initNavLinks() {
    const navLinks = document.querySelectorAll('.nav-links a, .hero-cta a');
    const panels = document.querySelectorAll('.panel');
    const panelIds = Array.from(panels).map(p => p.id);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href.startsWith('#')) return;

            e.preventDefault();
            const targetId = href.substring(1);
            const panelIndex = panelIds.indexOf(targetId);

            if (panelIndex === -1) return;

            if (isMobile()) {
                // Normal scroll on mobile
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Horizontal scroll on desktop
                const totalWidth = document.querySelector('.horizontal-container').scrollWidth - window.innerWidth;
                const targetProgress = panelIndex / (panels.length - 1);
                const targetScroll = targetProgress * totalWidth;
                const wrapperOffset = document.querySelector('.horizontal-wrapper').offsetTop;

                gsap.to(window, {
                    scrollTo: { y: targetScroll + wrapperOffset },
                    duration: 1.5,
                    ease: "power3.inOut"
                });
            }
        });
    });
}

// ===== Hero Animation =====
function initHeroAnimation() {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    gsap.set('.hero-greeting, .hero-name, .hero-title, .hero-description, .hero-cta, .scroll-hint', {
        opacity: 0,
        y: 50
    });

    tl.to('.hero-greeting', { opacity: 1, y: 0, duration: 0.8 })
        .to('.hero-name', { opacity: 1, y: 0, duration: 1 }, "-=0.5")
        .to('.hero-title', { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
        .to('.hero-description', { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .to('.scroll-hint', { opacity: 1, y: 0, duration: 0.8 }, "-=0.3");
}

// ===== Magnetic Buttons =====
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn, .social-link, .panel-dot');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// ===== Project Card Tilt =====
function initTiltEffect() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });
}

// ===== Navigation Scroll Effect =====
function initNavScroll() {
    ScrollTrigger.create({
        start: "top -50",
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: '.nav' }
    });
}

// ===== Fetch Dynamic Content =====
async function fetchContent() {
    try {
        const response = await fetch('/api/content');
        const data = await response.json();

        // Update Text Content
        if (data.content) {
            const set = (sel, val) => {
                const el = document.querySelector(sel);
                if (el && val) el.textContent = val;
            };

            set('.hero-name', data.content.hero_name);
            set('.hero-title', data.content.hero_title);
            set('.hero-description', data.content.hero_description);

            // About text - handle simple structure
            const aboutContainer = document.querySelector('.about-text');
            if (aboutContainer && data.content.about_text) {
                // Preserve the structure or just overwrite
                aboutContainer.innerHTML = `<p>${data.content.about_text.replace(/\n/g, '<br>')}</p>`;
            }

            const emailLink = document.querySelector('.contact-email');
            if (emailLink && data.content.contact_email) {
                emailLink.textContent = data.content.contact_email;
                emailLink.href = `mailto:${data.content.contact_email}`;
            }
        }

        // Update Projects
        if (data.projects && data.projects.length > 0) {
            const track = document.querySelector('.projects-track');
            if (track) {
                track.innerHTML = ''; // Clear hardcoded projects

                data.projects.forEach((project, index) => {
                    const article = document.createElement('article');
                    article.className = 'project-card';
                    article.dataset.project = String(index + 1);

                    // Store project data for modal
                    projectsData[index + 1] = {
                        title: project.title,
                        category: project.category || 'Project',
                        description: project.description || '',
                        image: project.title,
                        link: project.link || '#'
                    };

                    // Create image/placeholder
                    let imageHTML = `<div class="project-placeholder">${project.title}</div>`;
                    if (project.image && project.image.trim() !== '') {
                        imageHTML = `<img src="${project.image}" alt="${project.title}" style="width:100%;height:100%;object-fit:cover;display:block;">`;
                    }

                    article.innerHTML = `
                        <div class="project-image">
                            ${imageHTML}
                            <div class="project-overlay">
                                <button class="project-link">View Project →</button>
                            </div>
                        </div>
                        <div class="project-info">
                            <h3 class="project-title">${project.title}</h3>
                            <p class="project-category">${project.category || 'Project'}</p>
                            <div class="project-description">
                                <p class="description-text">${project.description || ''}</p>
                                <button class="read-more-btn">Read More</button>
                            </div>
                        </div>
                    `;
                    track.appendChild(article);
                });

                // Reinitialize modal and read more handlers for new dynamic content
                initProjectModal();
                initReadMore();
            }
        }

    } catch (err) {
        console.error('Failed to fetch dynamic content:', err);
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', async () => {
    // Fetch content first
    await fetchContent();

    // Then initialize animations
    initHeroAnimation();
    initNavLinks();
    initMagneticButtons();
    initTiltEffect();
    initNavScroll();
    initMobileMenu();
    initProjectModal();
    initReadMore();

    // Only init horizontal scroll on desktop
    if (!isMobile()) {
        initHorizontalScroll();
    } else {
        // Initialize mobile-specific animations
        initAboutAnimation();
        initProjectsScroll();
        initContactAnimation();
    }

    ScrollTrigger.refresh();
});

// Handle resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Kill all ScrollTriggers and reinitialize
        ScrollTrigger.getAll().forEach(st => st.kill());

        if (!isMobile()) {
            initHorizontalScroll();
        } else {
            // Reinitialize mobile animations
            initAboutAnimation();
            initExperienceAnimation();
            initProjectsScroll();
            initContactAnimation();
        }

        ScrollTrigger.refresh();
    }, 250);
});

window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// ===== 3D Icons Mouse Interaction =====
function init3DIconsInteraction() {
    const floatingIcons = document.querySelectorAll('.floating-icon');
    const aboutSection = document.querySelector('.panel.about');
    
    if (!floatingIcons.length || !aboutSection || isMobile()) return;

    aboutSection.addEventListener('mousemove', (e) => {
        const rect = aboutSection.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

        floatingIcons.forEach((icon) => {
            const speed = parseFloat(icon.dataset.speed) || 0.5;
            const icon3d = icon.querySelector('.icon-3d');
            
            gsap.to(icon3d, {
                rotateY: mouseX * 30 * speed,
                rotateX: -mouseY * 30 * speed,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });

    aboutSection.addEventListener('mouseleave', () => {
        floatingIcons.forEach((icon) => {
            const icon3d = icon.querySelector('.icon-3d');
            gsap.to(icon3d, {
                rotateY: 0,
                rotateX: 0,
                duration: 0.8,
                ease: "elastic.out(1, 0.5)"
            });
        });
    });
}

// Initialize 3D icons interaction
init3DIconsInteraction();
