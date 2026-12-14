// Daftar bagian HTML yang dimuat secara terpisah dari folder sections/
const sectionFiles = [
  { slotId: 'hero-slot', file: 'sections/hero.html' },
  { slotId: 'about-slot', file: 'sections/about.html' },
  { slotId: 'projects-slot', file: 'sections/projects.html' },
  { slotId: 'certifications-slot', file: 'sections/certifications.html' },
  { slotId: 'organizational-slot', file: 'sections/organizational.html' },
  { slotId: 'contact-slot', file: 'sections/contact.html' }
];

// Memuat semua file section lalu mengaktifkan fitur interaktif
Promise.all(
  sectionFiles.map(async ({ slotId, file }) => {
    const slot = document.getElementById(slotId);
    if (!slot) return;
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error(`Gagal memuat ${file}`);
      slot.innerHTML = await response.text();
    } catch (err) {
      slot.innerHTML = `
        <div class="folder-wrapper" style="text-align:center;">
          <p><strong>Catatan:</strong> Jalankan lewat <em>VS Code Live Server</em> atau unggah ke <em>Vercel</em> agar <code>${file}</code> dapat tampil.</p>
        </div>
      `;
    }
  })
).then(() => {
  initPortfolioFeatures();
});

function initPortfolioFeatures() {
  // 1. Filter kategori proyek
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 2. Salin email ke clipboard
  const copyBtn = document.getElementById('copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('maysaadeaa@gmail.com').then(() => {
        copyBtn.textContent = 'Email Tersalin!';
        setTimeout(() => {
          copyBtn.textContent = 'Email';
        }, 2000);
      });
    });
  }

  // 3. Tombol kembali ke atas & penanda menu aktif
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('header[id], section[id], div[id="organizational"]');

  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      if (window.scrollY > 320) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }

    let current = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Animasi muncul halus saat di-scroll
  const animatedItems = document.querySelectorAll('.folder-wrapper, .card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    animatedItems.forEach((item) => {
      item.classList.add('reveal-item');
      observer.observe(item);
    });
  }
}
