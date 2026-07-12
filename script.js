/**
 * BALAJI TELLAMEKALA - PORTFOLIO LOGIC
 * Core interactions, typewriter animations, dark/light theme toggle,
 * scroll reveals, API stat updates, and contact form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Safe access to centralized configurations
  const config = window.PORTFOLIO_CONFIG || {};

  // Initialize all elements using config data
  initializeFromConfig(config);

  // 2. Preloader Fadeout
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
      }, 500); // Small delay for visual pacing
    });
    // Fallback if load event doesn't fire fast enough
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 2500);
  }

  // 3. Mouse spotlight / Glow Tracker
  const glow = document.getElementById('mouse-glow');
  document.addEventListener('mousemove', (e) => {
    if (glow) {
      glow.style.setProperty('--x', `${e.clientX}px`);
      glow.style.setProperty('--y', `${e.clientY}px`);
    }
  });

  // Individual card glow track for hover reflection
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 4. Navigation Menu & Sticky State
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Sticky navbar trigger
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('sticky');
      } else {
        navbar.classList.remove('sticky');
      }
    }

    // Scroll progress bar indicator
    if (scrollProgress && documentHeight > 0) {
      const progress = (scrollY / documentHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.style.transform = 'translateY(0) scale(1)';
        backToTopBtn.style.opacity = '1';
      } else {
        backToTopBtn.style.transform = 'translateY(20px) scale(0.8)';
        backToTopBtn.style.opacity = '0';
      }
    }

    // Nav active section highlight
    highlightActiveSection();
  });

  // Mobile menu toggle
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('mobile-active');
    });

    // Close mobile menu on links click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('mobile-active');
      });
    });
  }

  // 5. Theme Toggle System
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Read saved preference
  const savedTheme = localStorage.getItem('theme') || 'dark-theme';
  body.className = savedTheme;

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (body.classList.contains('dark-theme')) {
        body.classList.replace('dark-theme', 'light-theme');
        localStorage.setItem('theme', 'light-theme');
      } else {
        body.classList.replace('light-theme', 'dark-theme');
        localStorage.setItem('theme', 'dark-theme');
      }
    });
  }

  // 6. Custom Typewriter Loop
  const typedTextSpan = document.getElementById('typed-text');
  const wordsToType = [
    "Java Developer",
    "Full Stack Developer",
    "Problem Solver",
    "Computer Science Engineer",
    "Tech Enthusiast"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typedTextSpan) return;

    const currentWord = wordsToType[wordIndex];
    
    if (isDeleting) {
      typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % wordsToType.length;
      // Brief pause before starting next word
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  // Start Typewriter
  if (typedTextSpan) {
    setTimeout(typeEffect, 1000);
  }

  // 7. Scroll Reveal Animate On Scroll setup
  const revealElements = document.querySelectorAll('.scroll-reveal-trigger');
  
  // Wrap targets in layout to animate child components easily
  const animateItems = document.querySelectorAll(
    '.about-text-card, .about-counters-grid, .timeline-item, .skill-category-card, .featured-project-card, .profile-card, .github-calendar-card, .github-repos-card, .cert-card, .resume-container, .contact-info-card, .contact-form'
  );
  
  animateItems.forEach(item => {
    item.classList.add('scroll-reveal');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Find all hidden scroll reveal items in this section and reveal them
        const targets = entry.target.querySelectorAll('.scroll-reveal');
        targets.forEach((target, index) => {
          // Delay items dynamically to cascade reveal
          setTimeout(() => {
            target.classList.add('reveal-visible');
          }, index * 100);
        });

        // Trigger number counters in this section
        if (entry.target.id === 'about') {
          triggerCounters();
        }

        // Trigger skill bar animation fills in this section
        if (entry.target.id === 'skills') {
          triggerSkillBars();
        }

        // Unobserve after showing
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Counter animation
  let countersFired = false;
  function triggerCounters() {
    if (countersFired) return;
    countersFired = true;

    const counters = document.querySelectorAll('.counter-num');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      let current = 0;

      const timer = setInterval(() => {
        current += Math.ceil(target / (duration / stepTime));
        if (current >= target) {
          counter.textContent = target + (counter.id === 'counter-problems' ? '+' : '');
          clearInterval(timer);
        } else {
          counter.textContent = current;
        }
      }, stepTime);
    });
  }

  // Skill progress bar trigger
  let skillBarsFired = false;
  function triggerSkillBars() {
    if (skillBarsFired) return;
    skillBarsFired = true;
    
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
      // Transition triggers standard width defined in HTML styles
      const targetWidth = fill.style.width;
      fill.style.width = '0%';
      setTimeout(() => {
        fill.style.width = targetWidth;
      }, 100);
    });
  }

  // Active navigation highlight helper
  const sections = document.querySelectorAll('section');
  function highlightActiveSection() {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // 8. GitHub Calendar Mock Rendering
  const calendarGrid = document.getElementById('github-calendar-grid');
  if (calendarGrid) {
    // Generate 53 columns x 7 rows = 371 grid tiles resembling GitHub profile activity
    calendarGrid.innerHTML = '';
    const dayCount = 53 * 7;
    for (let i = 0; i < dayCount; i++) {
      const day = document.createElement('div');
      day.className = 'calendar-day';
      
      // Seed random intensity colors (0 = none, 1-4 = light-to-dark green)
      let intensity = 0;
      const rand = Math.random();
      if (rand > 0.85) intensity = 4;
      else if (rand > 0.70) intensity = 3;
      else if (rand > 0.50) intensity = 2;
      else if (rand > 0.25) intensity = 1;
      
      day.classList.add(`legend-${intensity}`);
      
      // Interactive tooltip title
      const dateOffset = dayCount - i;
      const dayDate = new Date();
      dayDate.setDate(dayDate.getDate() - dateOffset);
      const dateString = dayDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const contributionText = intensity === 0 ? 'No contributions' : `${intensity * 2 + Math.floor(Math.random() * 3)} contributions`;
      day.title = `${contributionText} on ${dateString}`;
      
      calendarGrid.appendChild(day);
    }
  }

  // 9. Contact Form Validator & Interactive Confetti
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && submitBtn) {
    // Chip selection logic
    const serviceChips = document.querySelectorAll('#service-chips .form-chip');
    const budgetChips = document.querySelectorAll('#budget-chips .form-chip');
    const serviceInput = document.getElementById('service_required');
    const budgetInput = document.getElementById('project_budget');

    const setupChips = (chips, inputElem) => {
      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          chips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          if (inputElem) inputElem.value = chip.getAttribute('data-value');
        });
      });
    };

    if (serviceChips.length > 0) setupChips(serviceChips, serviceInput);
    if (budgetChips.length > 0) setupChips(budgetChips, budgetInput);

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Perform Validation checks
      let isValid = true;
      const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
      
      inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        if (!input.value.trim()) {
          formGroup.classList.add('invalid');
          isValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
          formGroup.classList.add('invalid');
          isValid = false;
        } else {
          formGroup.classList.remove('invalid');
        }

        // Live typing keyup validator clear
        input.addEventListener('input', () => {
          if (input.value.trim()) {
            formGroup.classList.remove('invalid');
          }
        });
      });

      if (isValid) {
        // Trigger submit request state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        const targetEmail = window.PORTFOLIO_CONFIG?.profile?.email || 'balajit7660@gmail.com';

        fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
            method: "POST",
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: contactForm.querySelector('#name').value,
                email: contactForm.querySelector('#email').value,
                service_required: contactForm.querySelector('#service_required')?.value || 'Not Specified',
                project_budget: contactForm.querySelector('#project_budget')?.value || 'Not Specified',
                message: contactForm.querySelector('#message').value,
                _subject: "New Portfolio Contact Form Message"
            })
        })
        .then(response => response.json())
        .then(data => {
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            // Confetti celebration trigger!
            if (typeof confetti === 'function') {
              confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#2563EB', '#7C3AED', '#06B6D4', '#10B981']
              });
            }

            // Reset forms after display
            setTimeout(() => {
              contactForm.reset();
              submitBtn.classList.remove('success');
              submitBtn.disabled = false;
            }, 3000);
        })
        .catch(error => {
            console.error('Error submitting form:', error);
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            alert('There was an error sending your message. Please try again later.');
        });
      }
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // 10. Dynamic Fetch Coding Stats Integrations (GitHub & LeetCode APIs)
  fetchCodingStats(config);
});

/**
 * Helper function to pop and inject variables from configuration
 */
function initializeFromConfig(config) {
  // Profile bindings
  if (config.profile) {
    const nameEl = document.querySelector('.hero-name');
    if (nameEl && config.profile.name) nameEl.textContent = config.profile.name;

    const bioEl = document.getElementById('about-bio-text');
    if (bioEl && config.profile.bio) bioEl.textContent = config.profile.bio;

    const locEl = document.getElementById('about-location');
    if (locEl && config.profile.location) locEl.textContent = `${config.profile.location}, India`;
    const locContactEl = document.getElementById('contact-loc');
    if (locContactEl && config.profile.location) locContactEl.textContent = `${config.profile.location}, India`;

    const emailContact = document.getElementById('contact-email');
    if (emailContact && config.profile.email) {
      emailContact.textContent = config.profile.email;
      emailContact.href = `mailto:${config.profile.email}`;
    }

    const phoneContact = document.getElementById('contact-phone');
    if (phoneContact && config.profile.phone) {
      phoneContact.textContent = config.profile.phone;
      phoneContact.href = `tel:${config.profile.phone}`;
    }

    // Resume bindings
    const resumePdfPaths = ['hero-download-resume', 'resume-download-btn', 'resume-view-btn', 'form-download-resume'];
    resumePdfPaths.forEach(id => {
      const el = document.getElementById(id);
      if (el && config.profile.resumeUrl) el.href = config.profile.resumeUrl;
    });

    // Profile photo binding
    const profileImg = document.getElementById('hero-profile-img');
    if (profileImg && config.profile.avatar) profileImg.src = config.profile.avatar;
  }

  // Social bindings
  if (config.socials) {
    const githubLink = document.getElementById('social-github');
    if (githubLink && config.socials.github) githubLink.href = config.socials.github;
    const linkedinLink = document.getElementById('social-linkedin');
    if (linkedinLink && config.socials.linkedin) linkedinLink.href = config.socials.linkedin;
    const instagramLink = document.getElementById('social-instagram');
    if (instagramLink && config.socials.instagram) instagramLink.href = config.socials.instagram;
  }

  // Static stats counters fallbacks setup
  if (config.stats) {
    const projCounter = document.getElementById('counter-projects');
    if (projCounter) projCounter.setAttribute('data-target', config.stats.projectsCompleted);
    const certCounter = document.getElementById('counter-certs');
    if (certCounter) certCounter.setAttribute('data-target', config.stats.certifications);
    const problemCounter = document.getElementById('counter-problems');
    if (problemCounter) problemCounter.setAttribute('data-target', config.stats.codingProblemsSolved);
    const techCounter = document.getElementById('counter-techs');
    if (techCounter) techCounter.setAttribute('data-target', config.stats.technologiesLearned);
  }

  // Academic Timeline populator
  if (config.education && config.education.length > 0) {
    const btech = config.education[0];
    const btechDeg = document.getElementById('timeline-btech-degree');
    if (btechDeg) btechDeg.textContent = btech.degree;
    const btechColl = document.getElementById('timeline-btech-college');
    if (btechColl) btechColl.textContent = btech.institution;
    const btechCgpa = document.getElementById('timeline-btech-cgpa');
    if (btechCgpa) btechCgpa.textContent = btech.gradeValue;

    if (config.education.length > 1) {
      const inter = config.education[1];
      const interDeg = document.getElementById('timeline-inter-degree');
      if (interDeg) interDeg.textContent = inter.degree;
      const interColl = document.getElementById('timeline-inter-college');
      if (interColl) interColl.textContent = inter.institution;
      const interCgpa = document.getElementById('timeline-inter-cgpa');
      if (interCgpa) interCgpa.textContent = inter.gradeValue;
    }
  }

  // Work Timeline populator
  if (config.experience && config.experience.length > 0) {
    const exp = config.experience[0];
    const roleEl = document.getElementById('timeline-intern-role');
    if (roleEl) roleEl.textContent = exp.role;
    const compEl = document.getElementById('timeline-intern-company');
    if (compEl) compEl.textContent = exp.company;
    const bulletContainer = document.getElementById('timeline-intern-bullets');
    if (bulletContainer && exp.responsibilities) {
      bulletContainer.innerHTML = '';
      exp.responsibilities.forEach(resp => {
        const li = document.createElement('li');
        li.textContent = resp;
        bulletContainer.appendChild(li);
      });
    }
  }

  // Skills dynamic list builder
  if (config.skills && config.skills.programming) {
    const skillsContainer = document.getElementById('programming-skills-container');
    if (skillsContainer) {
      skillsContainer.innerHTML = '';
      config.skills.programming.forEach(skill => {
        const starHTML = Array(5).fill(0).map((_, i) => 
          i < skill.rating ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>'
        ).join('');
        
        const percent = skill.rating * 20;

        const wrapper = document.createElement('div');
        wrapper.className = 'skill-bar-wrapper';
        wrapper.innerHTML = `
          <div class="skill-info">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-stars">${starHTML}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width: ${percent}%;"></div></div>
        `;
        skillsContainer.appendChild(wrapper);
      });
    }
  }

  // Featured Project variables
  if (config.projects && config.projects.length > 0) {
    const proj = config.projects[0];
    
    const pTitle = document.getElementById('project-title');
    if (pTitle) pTitle.textContent = proj.title;

    const pDesc = document.getElementById('project-desc');
    if (pDesc) pDesc.textContent = proj.description;

    const pImg = document.getElementById('project-screenshot-img');
    if (pImg && proj.image) {
      pImg.src = proj.image;
      pImg.style.display = 'block';
      
      // Hide mockup text fallback overlay if we set actual image
      const fallbackOverlay = document.querySelector('.screen-fallback-overlay');
      if (fallbackOverlay) fallbackOverlay.style.display = 'none';
    }

    const bulletList = document.getElementById('project-features');
    if (bulletList && proj.keyMetrics) {
      bulletList.innerHTML = '';
      proj.keyMetrics.forEach(metric => {
        const li = document.createElement('li');
        // Clean highlight headers if present
        li.innerHTML = metric.replace(/(.*?:)/, '<strong>$1</strong>');
        bulletList.appendChild(li);
      });
    }

    const tagsContainer = document.getElementById('project-tech-tags');
    if (tagsContainer && proj.technologies) {
      tagsContainer.innerHTML = '';
      proj.technologies.forEach(tech => {
        const badge = document.createElement('span');
        badge.className = 'tech-tag-badge';
        badge.textContent = tech;
        tagsContainer.appendChild(badge);
      });
    }

    const liveBtn = document.getElementById('project-live-btn');
    if (liveBtn) liveBtn.href = proj.liveUrl || '#';

    const gitBtn = document.getElementById('project-git-btn');
    if (gitBtn) gitBtn.href = proj.githubUrl || '#';
  }

  // Render dynamic secondary projects
  const secondaryContainer = document.getElementById('secondary-projects-container');
  if (secondaryContainer && config.projects && config.projects.length > 1) {
    secondaryContainer.innerHTML = '';
    
    const secondaryProjects = config.projects.slice(1);
    secondaryProjects.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'glass-card secondary-project-card scroll-reveal reveal-visible';
      
      const techTagsHTML = proj.technologies.map(tech => 
        `<span class="tech-tag-badge">${tech}</span>`
      ).join('');
      
      let actionsHTML = '';
      if (proj.liveUrl && proj.liveUrl !== '#') {
        actionsHTML += `<a href="${proj.liveUrl}" class="btn btn-primary" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`;
      }
      actionsHTML += `<a href="${proj.githubUrl}" class="btn btn-secondary" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>`;

      card.innerHTML = `
        <div style="display:flex; justify-content:center; align-items:center;">
          <div style="background: ${proj.gradient || 'linear-gradient(135deg, #1e293b, #0f172a)'}; border-radius: 12px; padding: 50px 40px; text-align: center; width: 100%;">
            <i class="fa-solid ${proj.icon || 'fa-code'}" style="font-size: 4rem; color: #818cf8; margin-bottom: 15px; display: block; animation: bounce-pulse 3s infinite ease-in-out;"></i>
            <span style="font-family: var(--font-primary); font-weight: 600; font-size: 0.95rem; color: #c7d2fe; text-transform: uppercase; letter-spacing: 0.05em;">${proj.portalLabel || 'Project Portal'}</span>
          </div>
        </div>
        <div>
          <span class="project-tag">${proj.tag || 'Project'}</span>
          <h3 class="project-title" style="font-size: 1.8rem; margin-bottom: 15px;">${proj.title}</h3>
          <p class="project-description">${proj.description}</p>
          <div class="project-tech-tags" style="margin: 20px 0;">
            ${techTagsHTML}
          </div>
          <div class="project-actions">
            ${actionsHTML}
          </div>
        </div>
      `;
      
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
      
      secondaryContainer.appendChild(card);
    });
  }

  // Profiles usernames & Visit Links binding
  if (config.codingProfiles) {
    const platforms = ['github', 'leetcode', 'codechef', 'hackerrank', 'geeksforgeeks'];
    platforms.forEach(platform => {
      const data = config.codingProfiles[platform];
      if (!data) return;

      const unameEl = document.getElementById(`${platform}-uname`);
      if (unameEl) unameEl.textContent = `@${data.username}`;

      const linkEl = document.getElementById(`${platform}-link`);
      if (linkEl) linkEl.href = data.profileUrl;

      // Contact socials too
      const contactSocial = document.getElementById(`social-${platform}`);
      if (contactSocial) contactSocial.href = data.profileUrl;
      
      // Pre-fill baseline statistics values from configuration
      if (data.stats) {
        Object.keys(data.stats).forEach(key => {
          const valEl = document.getElementById(`${platform}-${key}`);
          if (valEl) valEl.textContent = data.stats[key];
        });
      }
    });
  }

  // Certifications list generator
  if (config.certifications && config.certifications.length > 0) {
    const certsGrid = document.getElementById('certifications-grid');
    if (certsGrid) {
      certsGrid.innerHTML = '';
      config.certifications.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'cert-card glass-card';
        card.innerHTML = `
          <div class="cert-icon-box"><i class="fa-solid fa-file-signature"></i></div>
          <h3 class="cert-title">${cert.title}</h3>
          <p class="cert-org">${cert.organization}</p>
          <span class="cert-date">Issued ${cert.issueDate}</span>
          <a href="${cert.credentialUrl}" class="btn btn-secondary btn-sm cert-verify-btn" target="_blank">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> View Certificate
          </a>
        `;
        certsGrid.appendChild(card);
      });
    }
  }
}

/**
 * Dynamics APIs bindings to update statistics panels
 */
async function fetchCodingStats(config) {
  const cProfiles = config.codingProfiles || {};

  // 1. Fetch GitHub dynamic active repositories and user counts
  if (cProfiles.github && cProfiles.github.username) {
    const ghUser = cProfiles.github.username; // now "balaji7660"
    
    // Fetch user details for contributions / counts
    fetch(`https://api.github.com/users/${ghUser}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.public_repos) {
          const reposVal = document.getElementById('github-repositories');
          if (reposVal) reposVal.textContent = data.public_repos;
          
          const reposValCard = document.getElementById('github-repos');
          if (reposValCard) reposValCard.textContent = data.public_repos;
        }
      })
      .catch(err => console.log('GitHub API Limit or Network error:', err));

    // Fetch active repository listings
    fetch(`https://api.github.com/users/${ghUser}/repos?sort=updated&per_page=4`)
      .then(res => res.json())
      .then(repos => {
        const reposList = document.getElementById('github-repos-list');
        if (reposList && Array.isArray(repos) && repos.length > 0) {
          reposList.innerHTML = '';
          // Filter fork repos to show original work
          const originalRepos = repos.filter(r => !r.fork).slice(0, 3);
          const reposToShow = originalRepos.length > 0 ? originalRepos : repos.slice(0, 3);

          reposToShow.forEach(repo => {
            const dateStr = new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            const langStr = repo.language || 'Java';
            
            const item = document.createElement('div');
            item.className = 'repo-item';
            item.innerHTML = `
              <a href="${repo.html_url}" class="repo-title" target="_blank">${repo.name}</a>
              <p class="repo-desc">${repo.description || 'Personal project portfolio codebase.'}</p>
              <div class="repo-footer">
                <span class="repo-lang"><span class="lang-color java-color"></span> ${langStr}</span>
                <span class="repo-stars"><i class="fa-solid fa-star"></i> ${repo.stargazers_count}</span>
                <span>Updated ${dateStr}</span>
              </div>
            `;
            reposList.appendChild(item);
          });
        }
      })
      .catch(err => console.log('GitHub Repos API fetch error:', err));
  }

  // 2. Fetch LeetCode counts client side using public API proxy
  if (cProfiles.leetcode && cProfiles.leetcode.username) {
    const lcUser = cProfiles.leetcode.username;
    
    fetch(`https://leetcode-stats-api.herokuapp.com/${lcUser}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.status === 'success') {
          const solvedEl = document.getElementById('leetcode-solved');
          if (solvedEl) solvedEl.textContent = data.totalSolved;

          const rankEl = document.getElementById('leetcode-rank');
          if (rankEl && data.ranking) {
            // format rank to display nicely
            const formattedRank = data.ranking > 100000 ? `${Math.round(data.ranking/1000)}k` : data.ranking;
            rankEl.textContent = `Rank ${formattedRank}`;
          }

          // Update Counter with fresh numbers too!
          const problemCounter = document.getElementById('counter-problems');
          if (problemCounter) {
            problemCounter.setAttribute('data-target', data.totalSolved);
            // Re-trigger if already animation run
            problemCounter.textContent = data.totalSolved + '+';
          }
        }
      })
      .catch(err => console.log('LeetCode API fetch error or timeout:', err));
  }

  // 3. Fetch GeeksforGeeks stats dynamically using unofficial API
  if (cProfiles.geeksforgeeks && cProfiles.geeksforgeeks.username) {
    const gfgUser = cProfiles.geeksforgeeks.username;
    
    fetch(`https://gfgstatscard.vercel.app/${gfgUser}?raw=true`)
      .then(res => res.json())
      .then(data => {
        if (data && data.userHandle) {
          const solvedEl = document.getElementById('gfg-solved');
          if (solvedEl) solvedEl.textContent = data.total_problems_solved;

          const scoreEl = document.getElementById('gfg-score');
          if (scoreEl) scoreEl.textContent = data.total_score;
        }
      })
      .catch(err => console.log('GeeksforGeeks API fetch error:', err));
  }
}
