/**
 * Main JavaScript — Website Profil Statis Desa Sipeso
 * Fase 2: Sticky Navbar, Mobile Drawer, Scrollspy, Toggle Sejarah
 * Fase 3: Render & Filter Perangkat Desa, Lembaga Desa, Potensi Desa, Fasilitas Umum
 * Fase 4: Berita Statis + Modal Detail, Galeri Foto + Filter & Lightbox, Kontak Dinamis
 */

(function () {
  'use strict';

  const ICONS = {
    'graduation-cap':
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>',
    'book-open':
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>',
    'heart-pulse':
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>',
    building:
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
    store:
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    landmark:
      '<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg>',
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const SipesoApp = {
    init() {
      this.data = window.SIPESO_DATA || {};
      this.initNavbarScroll();
      this.initMobileDrawer();
      this.initScrollSpy();
      this.initSejarahToggle();
      this.initPemerintahanSection();
      this.initPotensiSection();
      this.initFasilitasSection();
      this.initBeritaSection();
      this.initGaleriSection();
      this.initKontakSection();
    },

    /**
     * Transisi navbar transparan (di atas Hero) menjadi solid putih saat scroll.
     */
    initNavbarScroll() {
      const header = document.getElementById('site-header');
      if (!header) return;

      const updateHeader = () => {
        const isDrawerOpen = !document.getElementById('mobile-drawer')?.classList.contains('hidden');
        if (window.scrollY > 40 || isDrawerOpen) {
          header.classList.remove('navbar-transparent');
          header.classList.add('navbar-solid');
        } else {
          header.classList.remove('navbar-solid');
          header.classList.add('navbar-transparent');
        }
      };

      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
      this._updateHeader = updateHeader;
    },

    /**
     * Mobile navigation drawer dengan dukungan klik luar & tombol Escape.
     */
    initMobileDrawer() {
      const toggleBtn = document.getElementById('mobile-menu-btn');
      const drawer = document.getElementById('mobile-drawer');
      const backdrop = document.getElementById('mobile-drawer-backdrop');
      const iconOpen = document.getElementById('icon-menu-open');
      const iconClose = document.getElementById('icon-menu-close');
      const mobileLinks = document.querySelectorAll('[data-mobile-link]');

      if (!toggleBtn || !drawer || !backdrop) return;

      const setOpen = (open) => {
        drawer.classList.toggle('hidden', !open);
        backdrop.classList.toggle('hidden', !open);
        iconOpen?.classList.toggle('hidden', open);
        iconClose?.classList.toggle('hidden', !open);
        toggleBtn.setAttribute('aria-expanded', String(open));
        toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        if (typeof this._updateHeader === 'function') {
          this._updateHeader();
        }
      };

      toggleBtn.addEventListener('click', () => {
        const isOpen = !drawer.classList.contains('hidden');
        setOpen(!isOpen);
      });

      backdrop.addEventListener('click', () => setOpen(false));
      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !drawer.classList.contains('hidden')) {
          setOpen(false);
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && !drawer.classList.contains('hidden')) {
          setOpen(false);
        }
      });
    },

    /**
     * Active Scrollspy pada link navigasi desktop berdasarkan posisi section.
     */
    initScrollSpy() {
      const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
      if (!navLinks.length) return;

      const sectionIds = navLinks
        .map((link) => link.getAttribute('href'))
        .filter((href) => href && href.startsWith('#'))
        .map((href) => href.slice(1));

      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (!sections.length) return;

      const setActive = (activeId) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('nav-link-active', isMatch);
        });
      };

      const onScroll = () => {
        const scrollPos = window.scrollY + 130;
        let currentId = sections[0].id;

        for (const section of sections) {
          if (section.offsetTop <= scrollPos) {
            currentId = section.id;
          }
        }
        setActive(currentId);
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    },

    /**
     * Tombol "Baca Selengkapnya" pada narasi Sejarah Desa Sipeso (Section 3).
     */
    initSejarahToggle() {
      const btn = document.getElementById('toggle-sejarah-btn');
      const content = document.getElementById('sejarah-more-content');
      const label = document.getElementById('toggle-sejarah-label');
      const icon = document.getElementById('toggle-sejarah-icon');

      if (!btn || !content) return;

      btn.addEventListener('click', () => {
        const willExpand = content.classList.contains('hidden');
        content.classList.toggle('hidden', !willExpand);
        btn.setAttribute('aria-expanded', String(willExpand));
        if (label) {
          label.textContent = willExpand ? 'Tampilkan Lebih Sedikit' : 'Baca Selengkapnya';
        }
        if (icon) {
          icon.classList.toggle('rotate-180', willExpand);
        }
      });
    },

    /**
     * Section 4: Pemerintahan — Sambutan, Grid Perangkat (dengan filter), dan Lembaga Desa.
     */
    initPemerintahanSection() {
      const sambutan = this.data.sambutanKepalaDesa;
      if (sambutan) {
        const fotoEl = document.getElementById('kades-foto');
        const kutipanEl = document.getElementById('kades-kutipan');
        const namaEl = document.getElementById('kades-nama');
        const jabatanEl = document.getElementById('kades-jabatan');

        if (fotoEl && sambutan.foto) fotoEl.src = sambutan.foto;
        if (kutipanEl && sambutan.kutipan) kutipanEl.textContent = `“${sambutan.kutipan}”`;
        if (namaEl && sambutan.nama) namaEl.textContent = sambutan.nama;
        if (jabatanEl && sambutan.jabatan) {
          jabatanEl.textContent = `${sambutan.jabatan} • ${sambutan.periode || ''}`;
        }
      }

      const grid = document.getElementById('perangkat-grid');
      const filterBtns = Array.from(document.querySelectorAll('[data-perangkat-filter]'));
      const list = Array.isArray(this.data.perangkatDesa) ? this.data.perangkatDesa : [];

      const renderPerangkat = (filterKey) => {
        if (!grid) return;
        const filtered = filterKey === 'all' ? list : list.filter((item) => item.kategori === filterKey);

        grid.innerHTML = filtered
          .map((item) => {
            const isDusun = item.kategori === 'dusun';
            const badgeClass = isDusun
              ? 'bg-sipeso-secondary-light text-sipeso-secondary'
              : 'bg-sipeso-primary-light text-sipeso-primary';

            return `
              <article class="sipeso-card overflow-hidden flex flex-col">
                <div class="overflow-hidden bg-sipeso-surface">
                  <img
                    src="${escapeHtml(item.foto)}"
                    alt="${escapeHtml(item.jabatan)} — ${escapeHtml(item.nama)}"
                    loading="lazy"
                    class="aspect-[4/5] w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div class="flex flex-1 flex-col justify-between p-4 text-center">
                  <h4 class="font-heading text-sm font-bold text-sipeso-ink sm:text-base">
                    ${escapeHtml(item.nama)}
                  </h4>
                  <div class="mt-2.5">
                    <span class="inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${badgeClass}">
                      ${escapeHtml(item.jabatan)}
                    </span>
                  </div>
                </div>
              </article>
            `;
          })
          .join('');
      };

      if (grid && list.length) {
        renderPerangkat('all');
        filterBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const selected = btn.getAttribute('data-perangkat-filter') || 'all';
            filterBtns.forEach((other) => {
              const isActive = other === btn;
              other.classList.toggle('is-active', isActive);
              other.setAttribute('aria-pressed', String(isActive));
            });
            renderPerangkat(selected);
          });
        });
      }

      const lembagaEl = document.getElementById('lembaga-list');
      const lembagaList = Array.isArray(this.data.lembagaDesa) ? this.data.lembagaDesa : [];
      if (lembagaEl && lembagaList.length) {
        lembagaEl.innerHTML = lembagaList
          .map(
            (lembaga) => `
              <div class="flex items-center gap-3 rounded-xl border border-sipeso-border bg-white px-4 py-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sipeso-primary-light font-heading text-xs font-extrabold text-sipeso-primary">
                  ${escapeHtml(lembaga.nama.slice(0, 3))}
                </span>
                <div class="min-w-0">
                  <p class="font-heading text-sm font-bold text-sipeso-ink">${escapeHtml(lembaga.nama)}</p>
                  <p class="truncate text-xs text-sipeso-muted">${escapeHtml(lembaga.kepanjangan)}</p>
                </div>
              </div>
            `
          )
          .join('');
      }
    },

    /**
     * Section 5: Potensi Desa — Featured Air Terjun Sipeso + Grid dengan Filter Kategori.
     */
    initPotensiSection() {
      const grid = document.getElementById('potensi-grid');
      const featuredEl = document.getElementById('potensi-featured');
      const filterBtns = Array.from(document.querySelectorAll('[data-potensi-filter]'));
      const list = Array.isArray(this.data.potensiList) ? this.data.potensiList : [];

      const renderPotensi = (filterKey) => {
        if (featuredEl) {
          const showFeatured = filterKey === 'all' || filterKey === 'wisata';
          featuredEl.classList.toggle('hidden', !showFeatured);
        }

        if (!grid) return;
        const filtered = filterKey === 'all' ? list : list.filter((item) => item.kategori === filterKey);

        grid.innerHTML = filtered
          .map((item) => {
            const isWisata = item.kategori === 'wisata';
            const badgeClass = isWisata
              ? 'bg-sipeso-secondary-light text-sipeso-secondary'
              : 'bg-sipeso-primary-light text-sipeso-primary';

            return `
              <article class="sipeso-card overflow-hidden flex flex-col">
                <div class="relative overflow-hidden aspect-[16/10] bg-sipeso-surface">
                  <img
                    src="${escapeHtml(item.gambar)}"
                    alt="${escapeHtml(item.judul)} Desa Sipeso"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span class="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${badgeClass}">
                    ${escapeHtml(item.labelKategori)}
                  </span>
                </div>
                <div class="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 class="font-heading text-lg font-bold text-sipeso-ink">
                    ${escapeHtml(item.judul)}
                  </h3>
                  <p class="mt-2.5 text-sm leading-relaxed text-sipeso-muted">
                    ${escapeHtml(item.deskripsi)}
                  </p>
                </div>
              </article>
            `;
          })
          .join('');
      };

      if (grid && list.length) {
        renderPotensi('all');
        filterBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const selected = btn.getAttribute('data-potensi-filter') || 'all';
            filterBtns.forEach((other) => {
              const isActive = other === btn;
              other.classList.toggle('is-active', isActive);
              other.setAttribute('aria-pressed', String(isActive));
            });
            renderPotensi(selected);
          });
        });
      }
    },

    /**
     * Section 6: Fasilitas Umum Desa Sipeso.
     */
    initFasilitasSection() {
      const grid = document.getElementById('fasilitas-grid');
      const list = Array.isArray(this.data.fasilitasUmum) ? this.data.fasilitasUmum : [];
      if (!grid || !list.length) return;

      grid.innerHTML = list
        .map((item) => {
          const iconSvg = ICONS[item.ikon] || ICONS.landmark;
          return `
            <article class="sipeso-card p-6 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-sipeso-primary-light text-sipeso-primary">
                    ${iconSvg}
                  </span>
                  <span class="rounded-full bg-sipeso-surface border border-sipeso-border px-3 py-1 text-[11px] font-semibold text-sipeso-muted">
                    ${escapeHtml(item.kategori)}
                  </span>
                </div>
                <h3 class="mt-5 font-heading text-lg font-bold text-sipeso-ink">
                  ${escapeHtml(item.nama)}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-sipeso-muted">
                  ${escapeHtml(item.deskripsi)}
                </p>
              </div>
              <div class="mt-5 flex items-center gap-1.5 border-t border-sipeso-border pt-4 text-xs font-medium text-sipeso-secondary">
                <svg class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>${escapeHtml(item.lokasi)}</span>
              </div>
            </article>
          `;
        })
        .join('');
    },

    /**
     * Section 7: Berita & Pengumuman Statis + Modal Baca Detail Artikel.
     */
    initBeritaSection() {
      const grid = document.getElementById('berita-grid');
      const modal = document.getElementById('berita-modal');
      const backdrop = document.getElementById('berita-modal-backdrop');
      const closeBtn = document.getElementById('berita-modal-close');
      const closeBottomBtn = document.getElementById('berita-modal-close-bottom');
      const list = Array.isArray(this.data.berita) ? this.data.berita : [];

      if (!grid || !list.length) return;

      const badgeColor = (kategori) => {
        const lower = String(kategori || '').toLowerCase();
        if (lower.includes('kesehatan')) return 'bg-sipeso-secondary-light text-sipeso-secondary';
        if (lower.includes('pengumuman')) return 'bg-sipeso-accent-light text-amber-800';
        return 'bg-sipeso-primary-light text-sipeso-primary';
      };

      grid.innerHTML = list
        .map(
          (item) => `
            <article class="sipeso-card overflow-hidden flex flex-col">
              <div class="relative aspect-[16/10] overflow-hidden bg-sipeso-surface">
                <img
                  src="${escapeHtml(item.gambar)}"
                  alt="${escapeHtml(item.judul)}"
                  loading="lazy"
                  class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5 text-xs">
                    <span class="rounded-full px-3 py-1 font-bold ${badgeColor(item.kategori)}">
                      ${escapeHtml(item.kategori)}
                    </span>
                    <span class="inline-flex items-center gap-1 text-sipeso-muted">
                      <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      ${escapeHtml(item.tanggal)}
                    </span>
                  </div>
                  <h3 class="mt-3.5 font-heading text-lg font-bold leading-snug text-sipeso-ink line-clamp-2">
                    ${escapeHtml(item.judul)}
                  </h3>
                  <p class="mt-2.5 text-sm leading-relaxed text-sipeso-muted line-clamp-3">
                    ${escapeHtml(item.ringkasan)}
                  </p>
                </div>
                <div class="mt-5 pt-4 border-t border-sipeso-border">
                  <button
                    type="button"
                    data-open-berita="${escapeHtml(item.id)}"
                    class="inline-flex items-center gap-1.5 text-sm font-semibold text-sipeso-primary transition-colors hover:text-sipeso-primary-hover focus:outline-none"
                  >
                    <span>Baca Selengkapnya</span>
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          `
        )
        .join('');

      if (!modal) return;

      const openModal = (beritaId) => {
        const article = list.find((b) => b.id === beritaId);
        if (!article) return;

        const imgEl = document.getElementById('berita-modal-img');
        const katEl = document.getElementById('berita-modal-kategori');
        const tglEl = document.getElementById('berita-modal-tanggal');
        const penEl = document.getElementById('berita-modal-penulis');
        const titleEl = document.getElementById('berita-modal-title');
        const bodyEl = document.getElementById('berita-modal-body');

        if (imgEl) {
          imgEl.src = article.gambar;
          imgEl.alt = article.judul;
        }
        if (katEl) {
          katEl.textContent = article.kategori;
          katEl.className = `rounded-full px-3 py-1 font-bold ${badgeColor(article.kategori)}`;
        }
        if (tglEl) tglEl.textContent = article.tanggal;
        if (penEl) penEl.textContent = article.penulis || 'Admin Desa Sipeso';
        if (titleEl) titleEl.textContent = article.judul;
        if (bodyEl) {
          const paragraphs = Array.isArray(article.konten) ? article.konten : [article.ringkasan];
          bodyEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('modal-open');
        closeBtn?.focus();
      };

      const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('modal-open');
      };

      grid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-open-berita]');
        if (trigger) {
          openModal(trigger.getAttribute('data-open-berita'));
        }
      });

      closeBtn?.addEventListener('click', closeModal);
      closeBottomBtn?.addEventListener('click', closeModal);
      backdrop?.addEventListener('click', closeModal);
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });
    },

    /**
     * Section 8: Galeri Foto Desa — Filter Kategori & Lightbox Preview.
     */
    initGaleriSection() {
      const grid = document.getElementById('galeri-grid');
      const filterBtns = Array.from(document.querySelectorAll('[data-galeri-filter]'));
      const lightbox = document.getElementById('galeri-lightbox');
      const lbImg = document.getElementById('lightbox-img');
      const lbKategori = document.getElementById('lightbox-kategori');
      const lbCounter = document.getElementById('lightbox-counter');
      const lbTitle = document.getElementById('lightbox-title');
      const lbDesc = document.getElementById('lightbox-desc');
      const lbClose = document.getElementById('lightbox-close');
      const lbPrev = document.getElementById('lightbox-prev');
      const lbNext = document.getElementById('lightbox-next');

      const allItems = Array.isArray(this.data.galeri) ? this.data.galeri : [];
      if (!grid || !allItems.length) return;

      let currentItems = [...allItems];
      let activeIndex = 0;

      const renderGaleri = (filterKey) => {
        currentItems = filterKey === 'all' ? [...allItems] : allItems.filter((item) => item.kategori === filterKey);

        grid.innerHTML = currentItems
          .map(
            (item, idx) => `
              <button
                type="button"
                data-lightbox-index="${idx}"
                class="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-sipeso-border bg-sipeso-surface text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-sipeso-primary"
              >
                <img
                  src="${escapeHtml(item.gambar)}"
                  alt="${escapeHtml(item.judul)}"
                  loading="lazy"
                  class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div class="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                  <span class="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                    ${escapeHtml(item.labelKategori)}
                  </span>
                  <p class="mt-1.5 font-heading text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                    ${escapeHtml(item.judul)}
                  </p>
                </div>
              </button>
            `
          )
          .join('');
      };

      const updateLightboxView = () => {
        const item = currentItems[activeIndex];
        if (!item) return;

        if (lbImg) {
          lbImg.src = item.gambar;
          lbImg.alt = item.judul;
        }
        if (lbKategori) lbKategori.textContent = item.labelKategori;
        if (lbCounter) lbCounter.textContent = `${activeIndex + 1} / ${currentItems.length}`;
        if (lbTitle) lbTitle.textContent = item.judul;
        if (lbDesc) lbDesc.textContent = item.deskripsi;
      };

      const openLightbox = (index) => {
        if (!lightbox || !currentItems.length) return;
        activeIndex = (index + currentItems.length) % currentItems.length;
        updateLightboxView();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.classList.add('modal-open');
        lbClose?.focus();
      };

      const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.classList.remove('modal-open');
      };

      const stepLightbox = (delta) => {
        if (!currentItems.length) return;
        activeIndex = (activeIndex + delta + currentItems.length) % currentItems.length;
        updateLightboxView();
      };

      renderGaleri('all');

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const selected = btn.getAttribute('data-galeri-filter') || 'all';
          filterBtns.forEach((other) => {
            const isActive = other === btn;
            other.classList.toggle('is-active', isActive);
            other.setAttribute('aria-pressed', String(isActive));
          });
          renderGaleri(selected);
        });
      });

      grid.addEventListener('click', (event) => {
        const tile = event.target.closest('[data-lightbox-index]');
        if (tile) {
          const idx = Number(tile.getAttribute('data-lightbox-index'));
          if (!Number.isNaN(idx)) {
            openLightbox(idx);
          }
        }
      });

      lbClose?.addEventListener('click', closeLightbox);
      lbPrev?.addEventListener('click', () => stepLightbox(-1));
      lbNext?.addEventListener('click', () => stepLightbox(1));

      lightbox?.addEventListener('click', (event) => {
        if (event.target === lightbox) {
          closeLightbox();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (!lightbox || lightbox.classList.contains('hidden')) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') stepLightbox(-1);
        if (event.key === 'ArrowRight') stepLightbox(1);
      });
    },

    /**
     * Section 9: Sinkronisasi detail kontak Kantor Desa dari data.js.
     */
    initKontakSection() {
      const profil = this.data.profil;
      if (!profil) return;

      const alamatEl = document.getElementById('kontak-alamat');
      const jamEl = document.getElementById('kontak-jam');
      const emailEl = document.getElementById('kontak-email');
      const waTextEl = document.getElementById('kontak-wa-text');
      const waBtn = document.getElementById('kontak-wa-btn');
      const emailBtn = document.getElementById('kontak-email-btn');
      const mapsLink = document.getElementById('kontak-maps-link');

      if (alamatEl && profil.alamatKantor) alamatEl.textContent = profil.alamatKantor;
      if (jamEl && profil.jamLayanan) jamEl.textContent = profil.jamLayanan;
      if (emailEl && profil.emailResmi) emailEl.textContent = profil.emailResmi;
      if (waTextEl && profil.whatsappTampil) {
        waTextEl.textContent = profil.whatsappTampil;
      }
      if (waBtn && profil.whatsappNomor) {
        const pesan = encodeURIComponent(
          `Halo Admin ${profil.namaDesa}, saya ingin menanyakan informasi terkait Desa Sipeso.`
        );
        waBtn.href = `https://wa.me/${profil.whatsappNomor}?text=${pesan}`;
      }
      if (emailBtn && profil.emailResmi) {
        emailBtn.href = `mailto:${profil.emailResmi}?subject=${encodeURIComponent('Pertanyaan Informasi Desa Sipeso')}`;
      }
      if (mapsLink && profil.mapsUrl) {
        mapsLink.href = profil.mapsUrl;
      }
    },
  };

  document.addEventListener('DOMContentLoaded', () => {
    SipesoApp.init();
  });
})();
