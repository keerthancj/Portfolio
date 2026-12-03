/* Lightweight canvas particle figures. If CONFIG.myPhoto is set, portraits are sampled from it. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Draws a faceless head-and-shoulders silhouette (or the user's photo) and samples its pixels.
  function sample(shape, photo) {
    const c = document.createElement('canvas'); c.width = 120; c.height = 160;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (photo) {
      const s = Math.max(120 / photo.width, 160 / photo.height);
      g.drawImage(photo, (120 - photo.width * s) / 2, (160 - photo.height * s) / 2, photo.width * s, photo.height * s);
    } else {
      const light = g.createLinearGradient(20, 0, 100, 0);
      light.addColorStop(0, '#fff'); light.addColorStop(1, '#555');
      g.fillStyle = light;
      g.beginPath(); g.ellipse(60, 52, 25, 33, 0, 0, 7); g.fill();
      g.fillRect(49, 75, 22, 25);
      g.beginPath(); g.moveTo(8, 160); g.bezierCurveTo(10, 106, 34, 100, 60, 96);
      g.bezierCurveTo(86, 100, 110, 106, 112, 160); g.fill();
    }
    const d = g.getImageData(0, 0, 120, 160).data, pts = [];
    for (let y = 0; y < 160; y += 2) for (let x = 0; x < 120; x += 2) {
      const i = (y * 120 + x) * 4, l = (d[i] + d[i + 1] + d[i + 2]) / 765;
      if (d[i + 3] > 128 && Math.random() < l * .9 + .05)
        pts.push({ x: x / 120 - .5 + Math.random() * .01, y: y / 160 - .5 + Math.random() * .008, z: Math.random(), l });
    }
    return pts;
  }

  function mount(canvas, photo) {
    const g = canvas.getContext('2d'), back = canvas.dataset.shape === 'back';
    const pts = sample(canvas.dataset.shape, back ? null : photo);
    let w = 0, h = 0, mx = 0, my = 0, visible = false, raf = 0;
    function draw(t = 0) {
      raf = 0;
      if (!w) return;
      g.clearRect(0, 0, w, h);
      const H = Math.min(h, w * 4 / 3) * (back ? 1 : .94), W = H * .75;
      const r = Math.max(.7, W / 230);
      for (const p of pts) {
        const wave = still ? 0 : Math.sin(t / 900 + p.z * 12) * 1.6;
        g.globalAlpha = back ? .9 : .25 + p.l * .75;
        g.fillStyle = back ? '#161616' : '#fff';
        g.fillRect(w / 2 + p.x * W + mx * p.z * 18 + wave, h - H / 2 + p.y * H + my * p.z * 12 + wave * .5, r * (1 + p.z), r * (1 + p.z));
      }
      if (visible && !still) raf = requestAnimationFrame(draw);
    }
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
      if (!raf) draw();
    };
    new ResizeObserver(size).observe(canvas);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    }).observe(canvas);
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  }

  const all = photo => document.querySelectorAll('canvas.particles').forEach(c => mount(c, photo));
  if (CONFIG.myPhoto) {
    const img = new Image();
    img.onload = () => { try { all(img); } catch { all(); } }; // file:// blocks pixel reading
    img.onerror = () => all();
    img.src = CONFIG.myPhoto;
  } else all();
})();
