document.addEventListener('DOMContentLoaded', function () {
      const form = document.getElementById('contactForm');
      const result = document.getElementById('formResult');

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(form);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        result.style.display = 'block';
        result.className = 'text-center text-xs font-bold p-3 rounded-lg mt-2 bg-slate-100 text-slate-700';
        result.textContent = 'Sending message...';

        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        })
        .then(async (response) => {
          let jsonResponse = await response.json();
          if (response.status == 200) {
            result.className = 'text-center text-xs font-bold p-3 rounded-lg mt-2 bg-emerald-50 text-emerald-800 border border-emerald-200';
            result.textContent = 'Success! Your message has been sent. We will contact you soon.';
            form.reset();
          } else {
            result.className = 'text-center text-xs font-bold p-3 rounded-lg mt-2 bg-red-50 text-red-800 border border-red-200';
            result.textContent = jsonResponse.message || 'Something went wrong. Please try again.';
          }
        })
        .catch(error => {
          console.error(error);
          result.className = 'text-center text-xs font-bold p-3 rounded-lg mt-2 bg-red-50 text-red-800 border border-red-200';
          result.textContent = 'Network error. Please check your connection and try again.';
        })
        .then(function() {
          setTimeout(() => {
            if (!result.classList.contains('bg-red-50')) {
              result.style.display = 'none';
            }
          }, 6000);
        });
      });
    });

document.addEventListener('DOMContentLoaded', function () {
      // 1. Initialize Icons & Year
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
      const yearEl = document.getElementById('year');
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }

      // 2. Mobile Menu Drawer
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      const menuIcon = document.getElementById('menuIcon');
      const closeIcon = document.getElementById('closeIcon');

      function closeMenu() {
        if (!mobileMenu) return;
        mobileMenu.style.maxHeight = '0px';
        mobileMenu.classList.remove('opacity-100');
        mobileMenu.classList.add('opacity-0');
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }

      function toggleMenu() {
        if (!mobileMenu) return;
        const isOpen = mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px';
        if (isOpen) {
          closeMenu();
        } else {
          mobileMenu.style.maxHeight = '420px';
          mobileMenu.classList.remove('opacity-0');
          mobileMenu.classList.add('opacity-100');
          if (menuIcon) menuIcon.classList.add('hidden');
          if (closeIcon) closeIcon.classList.remove('hidden');
        }
      }

      if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
      }

      // 3. Robust Header-Offset Navigation (Fixes overlapping and mis-navigation)
      const stickyHeader = document.getElementById('stickyHeader');
      const navLinks = document.querySelectorAll('a[href^="#"]');

      navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
          const targetId = this.getAttribute('href');
          if (!targetId || targetId === '#') return;

          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            closeMenu();

            // Calculate exact offset based on dynamic header height
            const headerHeight = stickyHeader ? stickyHeader.offsetHeight : 80;
            const elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight;

            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth'
            });

            history.pushState(null, null, targetId);
          }
        });
      });

      // 4. Project Experience Carousel Controls
      const projectCarousel = document.getElementById('projectCarousel');
      const projectPrevBtn = document.getElementById('projectPrevBtn');
      const projectNextBtn = document.getElementById('projectNextBtn');
      const projectCards = document.querySelectorAll('.project-card');

      function getProjectScrollStep() {
        const visibleCard = Array.from(projectCards).find(c => !c.classList.contains('hidden'));
        return visibleCard ? visibleCard.offsetWidth + 20 : 320;
      }

      if (projectNextBtn && projectCarousel) {
        projectNextBtn.onclick = function (e) {
          e.preventDefault();
          projectCarousel.scrollBy({ left: getProjectScrollStep(), behavior: 'smooth' });
        };
      }

      if (projectPrevBtn && projectCarousel) {
        projectPrevBtn.onclick = function (e) {
          e.preventDefault();
          projectCarousel.scrollBy({ left: -getProjectScrollStep(), behavior: 'smooth' });
        };
      }

      // 5. Project Filter Pills
      const filterContainer = document.getElementById('projectFilterGroup');
      const filterButtons = document.querySelectorAll('.filter-pill');

      if (filterContainer) {
        filterContainer.onclick = function (e) {
          const btn = e.target.closest('.filter-pill');
          if (!btn) return;
          e.preventDefault();

          filterButtons.forEach(b => {
            b.className = 'filter-pill px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200 bg-white text-[#0B2545] border border-gray-300 hover:border-[#0B2545] cursor-pointer';
          });

          btn.className = 'filter-pill px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200 bg-[#0B2545] text-white border border-[#0B2545] shadow-sm cursor-pointer';

          const selectedFilter = btn.getAttribute('data-filter');

          projectCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '').split(' ');
            if (selectedFilter === 'all' || categories.includes(selectedFilter)) {
              card.classList.remove('hidden');
              card.classList.add('flex');
            } else {
              card.classList.add('hidden');
              card.classList.remove('flex');
            }
          });

          if (projectCarousel) {
            projectCarousel.scrollTo({ left: 0, behavior: 'smooth' });
          }
        };
      }
    });
	// ================= SCROLL SPY ACTIVE NAVBAR HIGHLIGHT =================
  const sections = document.querySelectorAll('section[id], footer[id]');
  const desktopNavLinks = document.querySelectorAll('nav a[href^="#"]');
  const mobileNavLinks = document.querySelectorAll('#mobileMenu a[href^="#"]');

  window.addEventListener('scroll', function () {
    let scrollPos = window.scrollY + 120; // Offset for sticky header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        // Highlight Desktop Links
        desktopNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-brand-orange', 'font-black');
            link.classList.remove('text-slate-700');
          } else {
            link.classList.remove('text-brand-orange', 'font-black');
            link.classList.add('text-slate-700');
          }
        });

        // Highlight Mobile Dropdown Links
        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-brand-orange', 'bg-slate-50');
          } else {
            link.classList.remove('text-brand-orange', 'bg-slate-50');
          }
        });
      }
    });
  });
