/* ============================================================
   script.js — Portfolio Hero Interactions
   ============================================================ */

(function () {
  'use strict';

  // ---- Config (easy to tweak) --------------------------------
  const ACTIVE_GIF = 'assets/active_fast.gif';
  const STATIC_PNG = 'assets/active_static.png';

  const TERMINAL_LINE_DELAY  = 900;   // ms between each terminal line
  const TERMINAL_FADE_DELAY  = 700;   // ms after last line before overlay fades
  const PARALLAX_STRENGTH    = 18;    // px — max avatar shift
  const BURST_PARTICLE_COUNT = 14;

  // ---- DOM refs -----------------------------------------------
  const overlay       = document.getElementById('terminal-overlay');
  const lines         = document.querySelectorAll('.terminal-line');
  const heroInner     = document.querySelector('.hero-inner');
  const avatarWrapper = document.getElementById('avatar-wrapper');
  const avatarImg     = document.getElementById('avatar');
  const burstContainer = document.getElementById('burst-container');
  const particlesEl   = document.getElementById('particles');

  const preload = new Image();
  preload.src = ACTIVE_GIF;

  // ============================================================
  //  2. Avatar Interaction — Play on Hover
  // ============================================================
  avatarWrapper.addEventListener('mouseenter', () => {
    avatarImg.src = ACTIVE_GIF;
  });

  avatarWrapper.addEventListener('mouseleave', () => {
    avatarImg.src = STATIC_PNG;
  });

  // ============================================================
  //  1. Terminal Intro Sequence
  // ============================================================
  function runTerminalIntro() {
    let delay = 400;

    lines.forEach((line, i) => {
      setTimeout(() => {
        line.classList.add('visible');

        // Add blinking cursor to last visible line
        // Remove cursor from previous line
        if (i > 0) {
          const prevCursor = lines[i - 1].querySelector('.cursor-blink');
          if (prevCursor) prevCursor.remove();
        }
        const cursor = document.createElement('span');
        cursor.className = 'cursor-blink';
        line.appendChild(cursor);

        // If last line, schedule overlay fade
        if (i === lines.length - 1) {
          setTimeout(() => {
            // Remove last cursor
            const lastCursor = line.querySelector('.cursor-blink');
            if (lastCursor) lastCursor.remove();

            overlay.classList.add('hide');
            document.body.style.overflow = '';   // re-enable scroll
            heroInner.classList.add('revealed');
          }, TERMINAL_FADE_DELAY);
        }
      }, delay);

      delay += TERMINAL_LINE_DELAY;
    });
  }



  // ============================================================
  //  3. Avatar Click — Burst / Shake
  // ============================================================
  avatarWrapper.addEventListener('click', () => {
    // Trigger shake
    avatarWrapper.classList.remove('burst');
    // Force reflow so re-adding the class restarts animation
    void avatarWrapper.offsetWidth;
    avatarWrapper.classList.add('burst');

    // Spawn burst particles
    spawnBurst();
  });

  avatarWrapper.addEventListener('animationend', () => {
    avatarWrapper.classList.remove('burst');
  });

  function spawnBurst() {
    // Clear old particles
    burstContainer.innerHTML = '';

    for (let i = 0; i < BURST_PARTICLE_COUNT; i++) {
      const p = document.createElement('span');
      p.className = 'burst-particle';

      const angle = (Math.PI * 2 * i) / BURST_PARTICLE_COUNT + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 50;

      p.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--by', `${Math.sin(angle) * dist}px`);
      p.style.animationDuration = `${0.5 + Math.random() * 0.35}s`;

      // Vary colors between accent shades
      const colors = ['#7c3aed', '#a78bfa', '#c4b5fd', '#818cf8'];
      p.style.background = colors[Math.floor(Math.random() * colors.length)];

      burstContainer.appendChild(p);
    }

    // Cleanup after animation
    setTimeout(() => {
      burstContainer.innerHTML = '';
    }, 900);
  }



  // ============================================================
  //  4. Typing Animation (Hero Role)
  // ============================================================
  const roles = ["Data Analyst", "AI/ML Engineer"];
  const typeTextElement = document.getElementById('typewriter-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  function typeEffect() {
    if (!typeTextElement) return;

    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typeTextElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50;
    } else {
      typeTextElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100; // Faster typing for pixel vibe
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingDelay = 2500; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingDelay = 500; // Pause before new word
    }

    setTimeout(typeEffect, typingDelay);
  }

  // ============================================================
  //  4b. Global Parallax Effect
  // ============================================================
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    // Avatar parallax
    if (avatarWrapper && !avatarWrapper.classList.contains('burst')) {
      avatarWrapper.style.transform = `translate(${x * PARALLAX_STRENGTH}px, ${y * PARALLAX_STRENGTH}px)`;
    }
  });

  // ============================================================
  //  5. Floating Pixel Particles (background ambience)
  // ============================================================
  function createParticles(count) {
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'pixel-particle';

      const size = 2 + Math.random() * 4;
      dot.style.setProperty('--size', `${size}px`);
      dot.style.setProperty('--x', `${Math.random() * 100}%`);
      dot.style.setProperty('--dur', `${8 + Math.random() * 14}s`);
      dot.style.setProperty('--delay', `${Math.random() * 10}s`);
      dot.style.setProperty('--opa', `${0.15 + Math.random() * 0.25}`);
      dot.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);

      particlesEl.appendChild(dot);
    }
  }

  // ============================================================
  //  6. What I Do — GIFs autoplay (no interaction needed)
  // ============================================================

  // ============================================================
  //  7. What I Do — Click Expand / Collapse + Sparks
  // ============================================================
  const toggleButtons = document.querySelectorAll('.skill-toggle');
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const details = document.getElementById(targetId);
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        details.classList.remove('expanded');
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('.toggle-text').textContent = 'View Skills';
      } else {
        details.classList.add('expanded');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.toggle-text').textContent = 'Hide Skills';
        // Spawn sparks on the GIF
        const block = btn.closest('.skill-block');
        const sparksEl = block.querySelector('.skill-sparks');
        spawnSparks(sparksEl);
      }
    });
  });

  function spawnSparks(container) {
    container.innerHTML = '';
    const count = 10;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'skill-spark';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 40 + Math.random() * 30;
      s.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
      s.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
      s.style.animationDuration = `${0.4 + Math.random() * 0.3}s`;
      const colors = ['#7c3aed', '#a78bfa', '#c4b5fd', '#818cf8'];
      s.style.background = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(s);
    }
    setTimeout(() => { container.innerHTML = ''; }, 700);
  }

  // ============================================================
  //  8. Scroll Reveal (IntersectionObserver)
  // ============================================================
  const revealEls = document.querySelectorAll('[data-scroll-reveal]');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  }

  // ============================================================
  //  9. Hobbies — Click Popup
  // ============================================================
  const hobbyChars = document.querySelectorAll('.hobby-character');
  const hobbyPopup = document.getElementById('hobby-popup');
  const hobbyPopupText = document.getElementById('hobby-popup-text');
  let activeHobby = null;

  if (hobbyChars.length && hobbyPopup) {
    hobbyChars.forEach(char => {
      char.addEventListener('click', (e) => {
        e.stopPropagation();
        const desc = char.dataset.desc;
        const rect = char.getBoundingClientRect();
        const sceneRect = char.closest('.room-scene').getBoundingClientRect();

        // Position popup above the character
        const charCenterX = rect.left + rect.width / 2 - sceneRect.left;
        const charTop = rect.top - sceneRect.top;

        hobbyPopupText.textContent = desc;

        // Show popup
        hobbyPopup.style.left = `${Math.max(10, Math.min(charCenterX - 140, sceneRect.width - 290))}px`;
        hobbyPopup.style.top = `${Math.max(10, charTop - 90)}px`;

        if (activeHobby === char) {
          hobbyPopup.classList.remove('visible');
          activeHobby = null;
        } else {
          hobbyPopup.classList.add('visible');
          activeHobby = char;
        }
      });
    });

    // Click outside to dismiss
    document.addEventListener('click', (e) => {
      if (activeHobby && !hobbyPopup.contains(e.target)) {
        hobbyPopup.classList.remove('visible');
        activeHobby = null;
      }
    });
  }

  // ============================================================
  //  10. Theme Switcher
  // ============================================================
  const themeBtns = document.querySelectorAll('.theme-btn');
  const rootElement = document.documentElement;

  // Set default theme attribute explicitly
  rootElement.setAttribute('data-theme', 'purple');

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.getAttribute('data-theme');
      rootElement.setAttribute('data-theme', theme);
    });
  });

  // ============================================================
  //  Init
  // ============================================================
  createParticles(40);
  runTerminalIntro();
  setTimeout(typeEffect, 2000); // Start typing animation after intro
})();
