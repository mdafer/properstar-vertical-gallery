(() => {
  const EXT_ID = 'ps-airbnb-gallery';
  if (document.getElementById(EXT_ID)) return;

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ----------------------------------
      Background Collector (Streaming)
  ---------------------------------- */
  const streamImages = async (onNewImage) => {
    const urls = new Set();
    const gallery = document.querySelector('.image-gallery');
    const nextBtn = document.querySelector('.image-gallery-right-nav');
    if (!gallery || !nextBtn) return;

    const processImages = () => {
      const found = [...gallery.querySelectorAll('img')]
        .map(img => img.currentSrc || img.src)
        .filter(Boolean)
        .map(u => u.replace(/width=\d+&height=\d+/g, 'width=1200&height=900'));

      found.forEach(u => {
        if (!urls.has(u)) {
          urls.add(u);
          onNewImage(u, urls.size - 1); 
        }
      });
    };

    let stagnant = 0;
    for (let i = 0; i < 80; i++) {
      processImages();
      nextBtn.click();
      await sleep(450); // Balanced for DOM rendering speed

      const before = urls.size;
      processImages();

      stagnant = urls.size === before ? stagnant + 1 : 0;
      if (stagnant >= 6) break;
    }
  };

  /* ----------------------------------
      Lightbox
  ---------------------------------- */
  const openLightbox = (images, startIndex) => {
    let index = startIndex;
    const lb = document.createElement('div');
    lb.id = `${EXT_ID}-lightbox`;
    lb.innerHTML = `
      <style>
        #${EXT_ID}-lightbox { position: fixed; inset: 0; background: rgba(0,0,0,.95); z-index: 1000000; display: flex; align-items: center; justify-content: center; }
        #${EXT_ID}-lightbox img { max-width: 95vw; max-height: 95vh; border-radius: 8px; }
        #${EXT_ID}-lightbox .nav { position: fixed; top: 50%; transform: translateY(-50%); font-size: 48px; color: #fff; cursor: pointer; padding: 12px; user-select: none; }
        #${EXT_ID}-lightbox .prev { left: 24px; }
        #${EXT_ID}-lightbox .next { right: 24px; }
        #${EXT_ID}-lightbox .close { position: fixed; top: 24px; right: 24px; font-size: 28px; cursor: pointer; color: #fff; }
      </style>
      <div class="nav prev">‹</div>
      <img src="${images[index]}">
      <div class="nav next">›</div>
      <div class="close">✕</div>
    `;

    const img = lb.querySelector('img');
    const update = () => (img.src = images[index]);
    lb.querySelector('.prev').onclick = () => { index = (index - 1 + images.length) % images.length; update(); };
    lb.querySelector('.next').onclick = () => { index = (index + 1) % images.length; update(); };
    lb.querySelector('.close').onclick = () => lb.remove();

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') lb.remove();
      if (e.key === 'ArrowLeft') lb.querySelector('.prev').click();
      if (e.key === 'ArrowRight') lb.querySelector('.next').click();
    }, { once: true });

    document.body.appendChild(lb);
  };

  /* ----------------------------------
      Thumbnail Modal (Updated for Streaming)
  ---------------------------------- */
  const openGallery = () => {
    if (document.getElementById(EXT_ID)) return;

    const allImages = [];

    const modal = document.createElement('div');
    modal.id = EXT_ID;
    modal.innerHTML = `
      <style>
        #${EXT_ID} { position: fixed; inset: 0; background: rgba(0,0,0,.85); z-index: 999999; overflow-y: auto; }
        #${EXT_ID} .wrap { max-width: 1300px; margin: auto; padding: 80px 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
        #${EXT_ID} img { width: 100%; border-radius: 10px; cursor: pointer; transition: transform .15s ease; background: #222; min-height: 180px; }
        #${EXT_ID} img:hover { transform: scale(1.02); }
        #${EXT_ID} .close { position: fixed; top: 24px; right: 24px; background: #fff; border-radius: 50%; width: 40px; height: 40px; border: none; cursor: pointer; font-size: 18px; z-index: 1000001; }
        #${EXT_ID} .loader-status { position: fixed; bottom: 24px; left: 24px; color: #fff; background: rgba(0,0,0,0.6); padding: 6px 14px; border-radius: 20px; font-size: 14px; font-family: sans-serif; }
      </style>
      <button class="close">✕</button>
      <div class="loader-status">Loading images: <span id="ps-count">0</span></div>
      <div class="wrap"></div>
    `;

    const wrap = modal.querySelector('.wrap');
    const countDisplay = modal.querySelector('#ps-count');

    const addImageToUI = (src, index) => {
      allImages.push(src);
      const imgEl = document.createElement('img');
      imgEl.src = src;
      imgEl.dataset.index = index;
      imgEl.loading = "lazy";
      imgEl.onclick = () => openLightbox(allImages, index);
      wrap.appendChild(imgEl);
      countDisplay.textContent = allImages.length;
    };

    modal.querySelector('.close').onclick = () => modal.remove();
    document.body.appendChild(modal);

    streamImages(addImageToUI).then(() => {
      modal.querySelector('.loader-status').textContent = `Total images: ${allImages.length}`;
    });
  };

  /* ----------------------------------
      Inject Button (Original Styling)
  ---------------------------------- */
  const injectButton = () => {
    const gallery = document.querySelector('.image-gallery');
    if (!gallery || gallery.querySelector('.ps-view-all')) return;

    const btn = document.createElement('button');
    btn.className = 'ps-view-all';
    btn.textContent = 'View all photos';
    btn.style.cssText = `
      position: absolute;
      bottom: 16px;
      right: 16px;
      z-index: 20;
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 8px 12px;
      cursor: pointer;
      font-weight: 600;
      font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif;
    `;

    btn.onclick = openGallery;
    gallery.style.position = 'relative';
    gallery.appendChild(btn);
  };

  injectButton();
})();