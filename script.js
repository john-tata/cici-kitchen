/* ═══════════════════════════════════════════
   CHEF TURKEY KITCHEN — script.js
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Sticky nav shadow on scroll ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });


  /* ── 2. Hero background subtle parallax + animate in ── */
  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    setTimeout(() => heroBg.classList.add('loaded'), 120);
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `translateY(${y * 0.28}px)`;
    }, { passive: true });
  }


  /* ── 3. Hamburger / mobile nav ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile nav when a link is tapped
  document.querySelectorAll('.m-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Keyboard support for hamburger
  hamburger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      hamburger.click();
    }
  });


  /* ── 4. Fade-in on scroll (IntersectionObserver) ── */
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cards slightly for a cascade effect
        const delay = entry.target.closest('.menu-grid, .testi-grid') ? i * 60 : i * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  fadeEls.forEach(el => fadeObserver.observe(el));


  /* ── 5. Menu filter tabs ── */
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const mealCards = document.querySelectorAll('.meal-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      mealCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          card.classList.remove('hidden');
          // Re-trigger fade animation for visible cards
          card.classList.remove('visible');
          requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), 60);
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  /* ── 6. Modal open / close ── */
  const modalOverlay  = document.getElementById('modalOverlay');
  const openModalBtn  = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal() {
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus first input for accessibility
    setTimeout(() => {
      const first = modalOverlay.querySelector('input, select, textarea');
      if (first) first.focus();
    }, 100);
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (openModalBtn)  openModalBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  // Close on overlay backdrop click
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
  });


  /* ── 7. Order form → WhatsApp ── */
  const submitOrderBtn = document.getElementById('submitOrderBtn');

  if (submitOrderBtn) {
    submitOrderBtn.addEventListener('click', () => {
      const name    = document.getElementById('fname').value.trim();
      const phone   = document.getElementById('fphone').value.trim();
      const meal    = document.getElementById('fmeal').value;
      const details = document.getElementById('fdetails').value.trim();

      // Basic validation
      if (!name) {
        alert('Please enter your name.');
        document.getElementById('fname').focus();
        return;
      }
      if (!phone) {
        alert('Please enter your phone number.');
        document.getElementById('fphone').focus();
        return;
      }

      const msg = [
        'Hello Chef Turkey! 🍲',
        '',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Meal:* ${meal || 'Not specified'}`,
        `*Details:* ${details || 'None'}`,
        '',
        'Please confirm my order, thank you!'
      ].join('\n');

      const url = `https://wa.me/2349070714274?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
      closeModal();

      // Reset form
      document.getElementById('fname').value    = '';
      document.getElementById('fphone').value   = '';
      document.getElementById('fmeal').value    = '';
      document.getElementById('fdetails').value = '';
    });
  }


  /* ── 8. Smooth-scroll for anchor links (fallback for older browsers) ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // height of fixed nav
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

}); // end DOMContentLoaded
