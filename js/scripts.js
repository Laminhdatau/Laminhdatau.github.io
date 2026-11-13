/**
 * Lamin H. Datau (Dev.Minjeey) — Obsidian Developer Personal Brand
 * Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Scrolled State
  const navbar = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backToTopBtn?.classList.add('show');
    } else {
      backToTopBtn?.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Back to top button
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 3. Auto-close mobile menu on nav link click
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .btn-personal-cta');
  const navbarCollapse = document.getElementById('navbarSupportedContent');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
          bsCollapse.hide();
        } else {
          navbarCollapse.classList.remove('show');
        }
      }
    });
  });

  // 4. ScrollSpy: Highlight active navbar item
  const sections = document.querySelectorAll('section[id], header[id]');
  const spyLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const scrollSpy = () => {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        spyLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', scrollSpy, { passive: true });
  scrollSpy();

  // 5. Scroll Reveal with IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.12
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('active'));
  }

  // 6. Copy Email to Clipboard helper
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyToast = document.getElementById('copyToast');

  if (copyEmailBtn && copyToast) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'laminhdataulamin2@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        copyToast.classList.add('show');
        setTimeout(() => {
          copyToast.classList.remove('show');
        }, 2500);
      }).catch(() => {
        prompt('Salin email saya:', email);
      });
    });
  }

  // 7. Interactive Contact Form -> WhatsApp Direct Message
  const contactForm = document.getElementById('directContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName')?.value.trim();
      const email = document.getElementById('formEmail')?.value.trim();
      const serviceType = document.getElementById('formServiceType')?.value || 'Diskusi Project Fullstack';
      const message = document.getElementById('formMessage')?.value.trim();

      if (!name || !email || !message) {
        alert('Mohon lengkapi Nama, Email, dan Pesan Anda.');
        return;
      }

      // Format WhatsApp message text
      const waText = encodeURIComponent(
        `Halo Lamin H. Datau (Dev.Minjeey),\n\nNama: ${name}\nEmail: ${email}\nTopik/Kebutuhan: ${serviceType}\n\nPesan:\n${message}`
      );

      const waNumber = '6282271305463';
      const waUrl = `https://wa.me/${waNumber}?text=${waText}`;

      // Temporary visual confirmation
      const formAlert = document.getElementById('formFeedback');
      if (formAlert) {
        formAlert.classList.remove('d-none');
        formAlert.innerHTML = `
          <div class="alert alert-dark border-info text-info d-flex align-items-center mb-4" role="alert">
            <i class="bi bi-whatsapp me-2 fs-5"></i>
            <div>Membuka WhatsApp untuk mengirim pesan langsung ke Lamin...</div>
          </div>
        `;
      }

      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 500);
    });
  }

  // 8. Project Category Filter
  const filterBtns = document.querySelectorAll('.btn-filter');
  const projectCols = document.querySelectorAll('.project-item-col');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCols.forEach((col) => {
        const cat = col.getAttribute('data-category') || '';
        if (filterValue === 'all' || cat.includes(filterValue)) {
          col.classList.remove('d-none-filter');
          col.classList.add('active');
        } else {
          col.classList.add('d-none-filter');
        }
      });
    });
  });
});
