(function () {
  const canvas = document.getElementById('skyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let stars = [];
  let width, height;
  let mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.width = window.innerWidth * dpr;
    height = canvas.height = window.innerHeight * dpr;
    stars = [];
    const count = Math.round((window.innerWidth * window.innerHeight) / 4200);
    for (let i = 0; i < count; i++) {
      const depth = Math.random();
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: depth,
        radius: (depth * 0.9 + 0.25) * dpr,
        phase: Math.random() * 6.3
      });
    }
  }

  function draw(now) {
    const t = now / 1000;
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const scrollY = window.scrollY || 0;

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const depthSq = s.depth * s.depth;
      let x = (s.x - mouseX * 40 * depthSq * dpr) % width;
      let y = (s.y - mouseY * 40 * depthSq * dpr - scrollY * (0.03 + depthSq * 0.18) * dpr) % height;
      if (x < 0) x += width;
      if (y < 0) y += height;

      ctx.globalAlpha = 0.12 + 0.38 * Math.abs(Math.sin(t * 0.5 + s.phase)) * s.depth;
      ctx.fillStyle = s.depth > 0.85 ? '#ecd8a8' : '#dfe3ff';
      ctx.beginPath();
      ctx.arc(x, y, s.radius, 0, 6.3);
      ctx.fill();
    }

    if (!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', function (e) {
    targetMouseX = e.clientX / window.innerWidth - 0.5;
    targetMouseY = e.clientY / window.innerHeight - 0.5;
  });

  requestAnimationFrame(draw);
})();
