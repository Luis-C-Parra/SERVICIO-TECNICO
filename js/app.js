// =========================================================
// SERVICIO TÉCNICO IBÁÑEZ - LÓGICA MULTIPÁGINA Y GALERÍA
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú móvil y resaltado automático de la página actual
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.querySelectorAll('a').forEach(link => {
      const linkHref = link.getAttribute('href');
      if (linkHref === currentPage) {
        link.classList.add('active-link');
      }
      link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }

  // 2. Modal de consulta rápida por servicio (solo se activa en servicios.html)
  const serviceModal = document.getElementById('serviceModal');
  const closeModal = document.getElementById('closeModal');
  const modalServiceTitle = document.getElementById('modalServiceTitle');
  const modalWaMatias = document.getElementById('modalWaMatias');
  const modalWaJavi = document.getElementById('modalWaJavi');

  if (serviceModal) {
    document.querySelectorAll('.service-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const serviceName = btn.getAttribute('data-service');
        modalServiceTitle.textContent = `Consultar por: ${serviceName}`;

        const msgMatias = encodeURIComponent(
          `Hola Matías, te escribo desde la web de Servicio Técnico Ibáñez. Necesito presupuesto/reparación para: ${serviceName}.`
        );
        const msgJavi = encodeURIComponent(
          `Hola Javi, te escribo desde la web de Servicio Técnico Ibáñez. Necesito presupuesto/reparación para: ${serviceName}.`
        );

        modalWaMatias.href = `https://wa.me/5491170026037?text=${msgMatias}`;
        modalWaJavi.href = `https://wa.me/5491132350830?text=${msgJavi}`;

        serviceModal.classList.add('open');
      });
    });

    if (closeModal) {
      closeModal.addEventListener('click', () => serviceModal.classList.remove('open'));
    }
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) serviceModal.classList.remove('open');
    });
  }

  // 3. Galería Directa Correlativa desde carpeta assets/galeria/ (solo en trabajos.html)
  const galleryGrid = document.getElementById('galleryGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightbox = document.getElementById('closeLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function openLightbox(src, caption) {
    if (!lightboxModal) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxModal.classList.add('open');
  }

  if (lightboxModal) {
    if (closeLightbox) {
      closeLightbox.addEventListener('click', () => lightboxModal.classList.remove('open'));
    }
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.remove('open');
    });
  }

  function appendGalleryCard(src, label) {
    const card = document.createElement('div');
    card.className = 'gallery-item';
    card.innerHTML = `
      <img src="${src}" alt="${label}" loading="lazy" />
      <span class="gallery-tag">${label}</span>
    `;
    card.addEventListener('click', () => openLightbox(src, label));
    galleryGrid.appendChild(card);
  }

  function checkImageExists(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = `${url}?t=${Date.now()}`;
    });
  }

  async function loadFolderGallery() {
    if (!galleryGrid) return;

    const extensions = ['jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG', 'webp'];
    let index = 1;
    let consecutiveMisses = 0;
    let totalFound = 0;

    while (index <= 100 && consecutiveMisses < 3) {
      let found = false;

      for (const ext of extensions) {
        const candidate = `assets/galeria/${index}.${ext}`;
        const exists = await checkImageExists(candidate);
        if (exists) {
          appendGalleryCard(`${candidate}?t=${Date.now()}`, `Trabajo #${index}`);
          found = true;
          totalFound++;
          break;
        }
      }

      if (found) {
        consecutiveMisses = 0;
      } else {
        consecutiveMisses++;
      }
      index++;
    }

    if (totalFound === 0) {
      galleryGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding: 28px; background:#fff; border-radius:12px; border:1px dashed #cbd5e1;">
          <p style="color:#475569; font-size:0.95rem;">
            Guardá tus fotos numeradas (<code>1.jpg</code>, <code>2.jpg</code>, <code>3.jpg</code>...) dentro de la carpeta <code>assets/galeria/</code> para que aparezcan aquí automáticamente.
          </p>
        </div>
      `;
    }
  }

  loadFolderGallery();
});