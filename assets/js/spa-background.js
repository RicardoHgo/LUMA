/**
 * LUMA — SKIN, LASER & BOTANICAL SPA SANCTUARY
 * Interactive Animated Spa Background Engine (HTML5 Canvas + Web Audio Zen Ambience)
 * Features:
 * 1. Flowing Silk & Thermal Water Wave Ribbons (inspired by LUMA's graphic waves)
 * 2. Bio-Luminous Serum Micro-Droplets & Hydrating Mist Bokeh
 * 3. Drifting Botanical Eucalyptus / Olive Leaves
 * 4. Interactive & Autonomous Zen Water Ripples (Thermal Pool Effect)
 */

(function () {
  const canvas = document.getElementById('spa-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let time = 0;

  // Theme palettes for the animated canvas
  const THEME_PALETTES = {
    botanical: {
      waves: [
        'rgba(19, 56, 38, 0.055)',
        'rgba(82, 102, 78, 0.05)',
        'rgba(198, 164, 126, 0.075)',
        'rgba(117, 70, 74, 0.035)'
      ],
      dropletCore: 'rgba(255, 252, 245, 0.75)',
      dropletGlow: 'rgba(198, 164, 126, 0.24)',
      leafFill: 'rgba(63, 78, 60, 0.085)',
      leafStroke: 'rgba(19, 56, 38, 0.14)',
      ripple: 'rgba(19, 56, 38, 0.14)',
      rippleGold: 'rgba(198, 164, 126, 0.22)'
    },
    rose: {
      waves: [
        'rgba(117, 70, 74, 0.06)',
        'rgba(166, 120, 121, 0.055)',
        'rgba(201, 151, 137, 0.07)',
        'rgba(19, 56, 38, 0.035)'
      ],
      dropletCore: 'rgba(255, 248, 247, 0.8)',
      dropletGlow: 'rgba(166, 120, 121, 0.26)',
      leafFill: 'rgba(117, 70, 74, 0.075)',
      leafStroke: 'rgba(117, 70, 74, 0.15)',
      ripple: 'rgba(117, 70, 74, 0.15)',
      rippleGold: 'rgba(201, 151, 137, 0.24)'
    },
    'emerald-night': {
      waves: [
        'rgba(223, 197, 166, 0.065)',
        'rgba(143, 163, 137, 0.055)',
        'rgba(198, 164, 126, 0.08)',
        'rgba(255, 255, 255, 0.03)'
      ],
      dropletCore: 'rgba(245, 239, 230, 0.65)',
      dropletGlow: 'rgba(198, 164, 126, 0.28)',
      leafFill: 'rgba(198, 164, 126, 0.08)',
      leafStroke: 'rgba(223, 197, 166, 0.16)',
      ripple: 'rgba(223, 197, 166, 0.18)',
      rippleGold: 'rgba(143, 163, 137, 0.22)'
    }
  };

  function getActivePalette() {
    const theme = document.documentElement.getAttribute('data-theme') || 'botanical';
    return THEME_PALETTES[theme] || THEME_PALETTES.botanical;
  }

  // 1. Bio-Luminous Serum Droplets & Spa Mist Particles
  const droplets = [];
  const DROPLET_COUNT = 36;

  function createDroplet(randomY = true) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 40,
      radius: 3 + Math.random() * 18,
      speedY: 0.18 + Math.random() * 0.45,
      speedX: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.015 + Math.random() * 0.02
    };
  }

  for (let i = 0; i < DROPLET_COUNT; i++) {
    droplets.push(createDroplet(true));
  }

  // 2. Floating Botanical Eucalyptus / Spa Leaves
  const leaves = [];
  const LEAF_COUNT = 11;

  function createLeaf(randomY = true) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -50,
      size: 16 + Math.random() * 22,
      speedY: 0.2 + Math.random() * 0.35,
      speedX: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.006,
      swayOffset: Math.random() * 100
    };
  }

  for (let i = 0; i < LEAF_COUNT; i++) {
    leaves.push(createLeaf(true));
  }

  // 3. Interactive & Autonomous Zen Water Ripples
  const ripples = [];

  function spawnRipple(x, y, maxRadius = 150) {
    if (ripples.length > 18) ripples.shift();
    ripples.push({
      x,
      y,
      radius: 4,
      maxRadius,
      alpha: 0.55,
      speed: 1.25 + Math.random() * 0.6
    });
  }

  // Spawn gentle ripples on pointer move
  let lastRippleTime = 0;
  window.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - lastRippleTime > 180) {
      spawnRipple(e.clientX, e.clientY, 120 + Math.random() * 60);
      lastRippleTime = now;
    }
  });

  window.addEventListener('click', (e) => {
    spawnRipple(e.clientX, e.clientY, 210);
  });

  // Autonomous zen water drop every 2.8 seconds
  setInterval(() => {
    if (document.hidden) return;
    const rx = width * (0.15 + Math.random() * 0.7);
    const ry = height * (0.15 + Math.random() * 0.7);
    spawnRipple(rx, ry, 160 + Math.random() * 80);
  }, 2800);

  // Resize handler
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Draw flowing silk & thermal water ribbons
  function drawSilkWaves(palette) {
    const waveCount = palette.waves.length;
    for (let i = 0; i < waveCount; i++) {
      ctx.beginPath();
      const baseY = height * (0.2 + i * 0.2);
      ctx.moveTo(0, baseY);

      for (let x = 0; x <= width; x += 40) {
        const y =
          baseY +
          Math.sin(x * 0.0022 + time * (0.6 + i * 0.15) + i) * 55 +
          Math.cos(x * 0.0011 - time * 0.4 + i * 2) * 35;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = palette.waves[i];
      ctx.fill();

      // Delicate luminous silk thread stroke along the wave crest
      ctx.beginPath();
      for (let x = 0; x <= width; x += 30) {
        const y =
          baseY +
          Math.sin(x * 0.0022 + time * (0.6 + i * 0.15) + i) * 55 +
          Math.cos(x * 0.0011 - time * 0.4 + i * 2) * 35;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = palette.rippleGold;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Draw hydrating serum micro-droplets
  function drawDroplets(palette) {
    for (let i = 0; i < droplets.length; i++) {
      const d = droplets[i];
      d.y -= d.speedY;
      d.x += Math.sin(time + d.phase) * 0.25 + d.speedX;
      d.phase += d.pulseSpeed;

      if (d.y < -40) {
        Object.assign(d, createDroplet(false));
      }
      if (d.x < -40) d.x = width + 30;
      if (d.x > width + 40) d.x = -30;

      const currentRadius = d.radius * (0.85 + 0.15 * Math.sin(d.phase));
      const grad = ctx.createRadialGradient(
        d.x - currentRadius * 0.25,
        d.y - currentRadius * 0.25,
        currentRadius * 0.05,
        d.x,
        d.y,
        currentRadius
      );
      grad.addColorStop(0, palette.dropletCore);
      grad.addColorStop(0.55, palette.dropletGlow);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.beginPath();
      ctx.arc(d.x, d.y, currentRadius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  // Draw floating botanical eucalyptus leaves
  function drawBotanicalLeaves(palette) {
    for (let i = 0; i < leaves.length; i++) {
      const leaf = leaves[i];
      leaf.y += leaf.speedY;
      leaf.x += Math.sin(time * 0.8 + leaf.swayOffset) * 0.35 + leaf.speedX;
      leaf.angle += leaf.spin;

      if (leaf.y > height + 60) {
        Object.assign(leaf, createLeaf(false));
      }

      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.angle);

      // Organic eucalyptus / olive leaf silhouette
      const s = leaf.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.65, -s * 0.5, s * 0.65, s * 0.5, 0, s);
      ctx.bezierCurveTo(-s * 0.65, s * 0.5, -s * 0.65, -s * 0.5, 0, -s);
      ctx.closePath();

      ctx.fillStyle = palette.leafFill;
      ctx.fill();
      ctx.strokeStyle = palette.leafStroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Central botanical vein
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(0, s * 0.85);
      ctx.strokeStyle = palette.leafStroke;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    }
  }

  // Draw concentric thermal spa water ripples
  function drawRipples(palette) {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += r.speed;
      const progress = r.radius / r.maxRadius;
      r.alpha = Math.max(0, (1 - progress) * 0.35);

      if (r.radius >= r.maxRadius) {
        ripples.splice(i, 1);
        continue;
      }

      // Outer concentric ring
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = palette.ripple;
      ctx.globalAlpha = r.alpha;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Inner harmonic ring
      if (r.radius > 18) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
        ctx.strokeStyle = palette.rippleGold;
        ctx.globalAlpha = r.alpha * 0.75;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    time += 0.008;

    const palette = getActivePalette();
    drawSilkWaves(palette);
    drawRipples(palette);
    drawBotanicalLeaves(palette);
    drawDroplets(palette);

    requestAnimationFrame(animate);
  }

  animate();
})();
