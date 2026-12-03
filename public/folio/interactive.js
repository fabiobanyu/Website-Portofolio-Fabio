(() => {
  const root = document.documentElement;
  const payloadEl = document.getElementById('portfolio-payload');
  const DATA = payloadEl ? JSON.parse(payloadEl.textContent || '{}') : { projects: [], certificates: [] };
  const EMAIL_ADDR = 'fabiocyto74@gmail.com';

  // Automatic image recovery if browser cached an interrupted request
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', function handleImgErr() {
      img.removeEventListener('error', handleImgErr);
      const src = img.getAttribute('src');
      if (src && !src.startsWith('data:')) {
        setTimeout(() => {
          img.src = `${src.split('?')[0]}?v=${Date.now()}`;
        }, 200);
      }
    });
  });

  // =========================================================
  // 1. TOAST NOTIFICATION
  // =========================================================
  const toastEl = document.getElementById('toastBanner');
  let toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  // =========================================================
  // 2. SMOOTH RADIAL THEME SWITCHER (DARK & LIGHT)
  // =========================================================
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(nextTheme) {
    root.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('fbc-theme', nextTheme);
    } catch {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', nextTheme === 'light' ? '#fcfdff' : '#070c17');
    }
  }

  themeBtn?.addEventListener('click', (e) => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    const rect = themeBtn.getBoundingClientRect();
    const cx = e.clientX || rect.left + rect.width / 2;
    const cy = e.clientY || rect.top + rect.height / 2;
    const maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));

    if (document.startViewTransition) {
      const vt = document.startViewTransition(() => applyTheme(next));
      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${maxR}px at ${cx}px ${cy}px)`],
            },
            {
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    } else {
      applyTheme(next);
    }
    showToast(next === 'light' ? 'Mode Terang aktif' : 'Mode Gelap aktif');
  });

  // =========================================================
  // 3. SHARED SMOOTH CURSOR & CLICK TELEMETRY
  // =========================================================
  const pointer = {
    x: window.innerWidth * 0.65,
    y: window.innerHeight * 0.35,
    smoothX: window.innerWidth * 0.65,
    smoothY: window.innerHeight * 0.35,
    vx: 0,
    vy: 0,
    speed: 0,
    boost: 0,
    active: false,
  };
  const ripples = [];

  window.addEventListener(
    'pointermove',
    (e) => {
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.vx = dx;
      pointer.vy = dy;
      pointer.speed = Math.min(45, Math.hypot(dx, dy));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );

  // =========================================================
  // 4. FULL-SCREEN INTERACTIVE SOUND & DATA BACKGROUND CANVAS
  // =========================================================
  const bgCanvas = document.getElementById('interactiveBgCanvas');
  const bgModeBtns = document.querySelectorAll('[data-bg-mode]');
  let bgMode = 'hybrid'; // 'hybrid' | 'sound' | 'network' | 'cluster'

  bgModeBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      bgMode = btn.getAttribute('data-bg-mode') || 'hybrid';
      bgModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      const names = {
        hybrid: 'Latar Interaktif: Gelombang Suara & Jaringan Data',
        sound: 'Latar Interaktif: Gelombang Frekuensi Suara',
        network: 'Latar Interaktif: Jaringan Titik Data',
        cluster: 'Latar Interaktif: Klaster Data (Klik area kosong untuk tambah titik)',
      };
      showToast(names[bgMode] || 'Mode latar diperbarui');
    });
  });

  if (bgCanvas) {
    const bctx = bgCanvas.getContext('2d');
    let bw = window.innerWidth;
    let bh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resizeBg = () => {
      bw = window.innerWidth;
      bh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      bgCanvas.width = Math.round(bw * dpr);
      bgCanvas.height = Math.round(bh * dpr);
    };
    resizeBg();
    window.addEventListener('resize', resizeBg, { passive: true });

    // Floating Data & Network Nodes
    const nodeCount = window.innerWidth < 640 ? 30 : 52;
    const bgNodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * bw,
      y: Math.random() * bh,
      vx: (Math.random() - 0.5) * 0.52,
      vy: (Math.random() - 0.5) * 0.52,
      r: 1.8 + (i % 3) * 0.9,
      gold: i % 3 === 0,
    }));

    // Travelling data packets along network edges
    const packets = [];

    // Interactive DBSCAN cluster points
    const clusterPts = Array.from({ length: window.innerWidth < 640 ? 32 : 48 }, (_, i) => {
      const anchors = [
        [0.2, 0.28],
        [0.78, 0.3],
        [0.26, 0.74],
        [0.75, 0.72],
      ];
      const a = anchors[i % anchors.length];
      return {
        x: (a[0] + (Math.random() - 0.5) * 0.22) * bw,
        y: (a[1] + (Math.random() - 0.5) * 0.24) * bh,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
      };
    });

    // Click anywhere to emit acoustic/data sonar ripple (and add cluster point in 'cluster' mode!)
    window.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, textarea, dialog, label')) {
        // Still emit a subtle visual pulse even on UI clicks
        ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 180, alpha: 0.45 });
        return;
      }
      ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 320, alpha: 0.78 });
      if (bgMode === 'cluster') {
        clusterPts.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        });
        if (clusterPts.length > 76) clusterPts.shift();
      }
    });

    let wavePhase = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const dy = Math.abs(window.scrollY - lastScrollY);
        lastScrollY = window.scrollY;
        scrollBoost = Math.min(28, scrollBoost + dy * 0.08);
      },
      { passive: true }
    );

    function renderBg() {
      if (document.hidden || !bctx) {
        requestAnimationFrame(renderBg);
        return;
      }

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.085;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.085;
      pointer.speed *= 0.92;
      scrollBoost *= 0.93;

      root.style.setProperty('--cursor-x', `${((pointer.smoothX / bw) * 100).toFixed(2)}%`);
      root.style.setProperty('--cursor-y', `${((pointer.smoothY / bh) * 100).toFixed(2)}%`);

      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, bw, bh);

      const isLight = root.getAttribute('data-theme') === 'light';
      const goldRGB = isLight ? '180, 130, 14' : '226, 190, 90';
      const blueRGB = isLight ? '14, 138, 206' : '56, 189, 248';
      const emRGB = isLight ? '16, 163, 115' : '52, 211, 153';
      const baseAlpha = isLight ? 0.52 : 1.0;

      wavePhase += 0.022 + scrollBoost * 0.0012;

      // ---------------------------------------------------------
      // LAYER A: BIOACOUSTIC SOUND WAVES & FREQUENCY SPECTRUM
      // ---------------------------------------------------------
      if (bgMode === 'hybrid' || bgMode === 'sound') {
        const isPureSound = bgMode === 'sound';
        const barCount = bw < 640 ? 36 : 64;
        const stepX = bw / barCount;
        const baseLineY = isPureSound ? bh * 0.54 : bh * 0.74;

        // Subtle interactive frequency equalizer bars
        for (let i = 0; i < barCount; i++) {
          const x = i * stepX + stepX * 0.5;
          const distMouse = Math.abs(x - pointer.smoothX);
          const mouseFactor = Math.max(0, 1 - distMouse / (bw * 0.26));
          const energy =
            12 +
            Math.sin(wavePhase * 1.7 + i * 0.32) * 16 +
            Math.cos(wavePhase * 1.1 - i * 0.19) * 12 +
            mouseFactor * (34 + pointer.speed * 1.4) +
            scrollBoost * 0.9;

          const barH = Math.max(6, isPureSound ? energy * 1.45 : energy * 0.85);
          const alpha = (0.07 + mouseFactor * 0.18) * baseAlpha;
          bctx.fillStyle = i % 2 === 0 ? `rgba(${blueRGB}, ${alpha})` : `rgba(${goldRGB}, ${alpha})`;
          bctx.beginPath();
          bctx.roundRect(x - 1.5, baseLineY - barH, 3, barH * 2, 2);
          bctx.fill();
        }

        // Flowing multi-harmonic acoustic sine ribbons
        const ribbonCount = isPureSound ? 5 : 3;
        for (let r = 0; r < ribbonCount; r++) {
          bctx.beginPath();
          const yCenter = isPureSound ? bh * (0.42 + r * 0.06) : bh * (0.68 + r * 0.07);
          for (let x = 0; x <= bw; x += 14) {
            const nx = x / bw;
            const dx = x - pointer.smoothX;
            const dy = yCenter - pointer.smoothY;
            const dMouse = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - dMouse / 260);

            const y =
              yCenter +
              Math.sin(nx * 7.5 + wavePhase * (1.1 + r * 0.24) + r) * (22 + r * 8 + scrollBoost * 0.6) +
              Math.cos(nx * 13.0 - wavePhase * 0.85 + r * 1.7) * 12 +
              pull * ((pointer.smoothY - yCenter) * 0.28 + Math.sin(wavePhase * 4 + x * 0.05) * (10 + pointer.speed * 0.6));

            x === 0 ? bctx.moveTo(x, y) : bctx.lineTo(x, y);
          }
          const colRGB = r % 2 === 0 ? blueRGB : goldRGB;
          bctx.strokeStyle = `rgba(${colRGB}, ${(isPureSound ? 0.28 - r * 0.035 : 0.2 - r * 0.035) * baseAlpha})`;
          bctx.lineWidth = r === 0 ? 2.0 : 1.4;
          bctx.stroke();
        }
      }

      // ---------------------------------------------------------
      // LAYER B: CONNECTED DATA GRAPH & SIGNAL PACKETS
      // ---------------------------------------------------------
      if (bgMode === 'hybrid' || bgMode === 'network') {
        const linkDist = bgMode === 'network' ? 165 : 138;

        for (let i = 0; i < bgNodes.length; i++) {
          const n = bgNodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = bw + 20;
          if (n.x > bw + 20) n.x = -20;
          if (n.y < -20) n.y = bh + 20;
          if (n.y > bh + 20) n.y = -20;

          // Gentle cursor interaction
          const dx = pointer.smoothX - n.x;
          const dy = pointer.smoothY - n.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 210) {
            const force = ((210 - d) / 210) * 0.022;
            n.x += dx * force;
            n.y += dy * force;
          }
        }

        // Draw edges & spawn occasional signal packets
        for (let i = 0; i < bgNodes.length; i++) {
          const a = bgNodes[i];
          for (let j = i + 1; j < bgNodes.length; j++) {
            const b = bgNodes[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < linkDist) {
              const alpha = (1 - d / linkDist) * (bgMode === 'network' ? 0.24 : 0.15) * baseAlpha;
              bctx.strokeStyle = `rgba(${blueRGB}, ${alpha})`;
              bctx.lineWidth = 1;
              bctx.beginPath();
              bctx.moveTo(a.x, a.y);
              bctx.lineTo(b.x, b.y);
              bctx.stroke();

              if (packets.length < 10 && Math.random() < 0.0007) {
                packets.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0 });
              }
            }
          }

          // Cursor connection threads
          if (pointer.active) {
            const dc = Math.hypot(a.x - pointer.smoothX, a.y - pointer.smoothY);
            if (dc < 185) {
              const cAlpha = (1 - dc / 185) * 0.28 * baseAlpha;
              bctx.strokeStyle = `rgba(${goldRGB}, ${cAlpha})`;
              bctx.lineWidth = 1.15;
              bctx.beginPath();
              bctx.moveTo(a.x, a.y);
              bctx.lineTo(pointer.smoothX, pointer.smoothY);
              bctx.stroke();
            }
          }
        }

        // Draw travelling golden data packets
        for (let p = packets.length - 1; p >= 0; p--) {
          const pk = packets[p];
          pk.t += 0.024;
          if (pk.t >= 1) {
            packets.splice(p, 1);
            continue;
          }
          const px = pk.ax + (pk.bx - pk.ax) * pk.t;
          const py = pk.ay + (pk.by - pk.ay) * pk.t;
          bctx.beginPath();
          bctx.arc(px, py, 2.6, 0, Math.PI * 2);
          bctx.fillStyle = `rgba(${goldRGB}, ${0.85 * baseAlpha})`;
          bctx.fill();
        }

        // Draw nodes
        for (let i = 0; i < bgNodes.length; i++) {
          const n = bgNodes[i];
          bctx.beginPath();
          bctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          bctx.fillStyle = n.gold
            ? `rgba(${goldRGB}, ${0.55 * baseAlpha})`
            : `rgba(${blueRGB}, ${0.48 * baseAlpha})`;
          bctx.fill();
        }
      }

      // ---------------------------------------------------------
      // LAYER C: INTERACTIVE DENSITY CLUSTERS (DBSCAN MODE)
      // ---------------------------------------------------------
      if (bgMode === 'cluster') {
        const eps = Math.min(bw, bh) * 0.16;
        clusterPts.forEach((pt) => {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.x < 20 || pt.x > bw - 20) pt.vx *= -1;
          if (pt.y < 20 || pt.y > bh - 20) pt.vy *= -1;

          const dx = pt.x - pointer.smoothX;
          const dy = pt.y - pointer.smoothY;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 150) {
            pt.x += (dx / d) * 0.8;
            pt.y += (dy / d) * 0.8;
          }
        });

        const counts = clusterPts.map((p1, i) => {
          let c = 0;
          clusterPts.forEach((p2, j) => {
            if (i !== j && Math.hypot(p1.x - p2.x, p1.y - p2.y) <= eps) c++;
          });
          return c;
        });

        for (let i = 0; i < clusterPts.length; i++) {
          for (let j = i + 1; j < clusterPts.length; j++) {
            const d = Math.hypot(clusterPts[i].x - clusterPts[j].x, clusterPts[i].y - clusterPts[j].y);
            if (d <= eps) {
              bctx.strokeStyle = `rgba(${emRGB}, ${(1 - d / eps) * 0.22 * baseAlpha})`;
              bctx.lineWidth = 1.2;
              bctx.beginPath();
              bctx.moveTo(clusterPts[i].x, clusterPts[i].y);
              bctx.lineTo(clusterPts[j].x, clusterPts[j].y);
              bctx.stroke();
            }
          }
        }

        clusterPts.forEach((pt, i) => {
          const isCore = counts[i] >= 3;
          const isBorder = counts[i] >= 1;
          const rgb = isCore ? emRGB : isBorder ? goldRGB : blueRGB;
          if (isCore) {
            bctx.beginPath();
            bctx.arc(pt.x, pt.y, 16, 0, Math.PI * 2);
            bctx.fillStyle = `rgba(${emRGB}, ${0.06 * baseAlpha})`;
            bctx.fill();
          }
          bctx.beginPath();
          bctx.arc(pt.x, pt.y, isCore ? 4.2 : 3.0, 0, Math.PI * 2);
          bctx.fillStyle = `rgba(${rgb}, ${0.68 * baseAlpha})`;
          bctx.fill();
        });
      }

      // ---------------------------------------------------------
      // LAYER D: INTERACTIVE CLICK SONAR RIPPLES
      // ---------------------------------------------------------
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        rp.r += 4.5;
        rp.alpha *= 0.955;
        if (rp.alpha < 0.015 || rp.r > rp.maxR) {
          ripples.splice(k, 1);
          continue;
        }
        bctx.beginPath();
        bctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        bctx.strokeStyle = `rgba(${goldRGB}, ${rp.alpha * baseAlpha})`;
        bctx.lineWidth = 1.6;
        bctx.stroke();

        if (rp.r > 24) {
          bctx.beginPath();
          bctx.arc(rp.x, rp.y, rp.r * 0.68, 0, Math.PI * 2);
          bctx.strokeStyle = `rgba(${blueRGB}, ${rp.alpha * 0.65 * baseAlpha})`;
          bctx.lineWidth = 1.1;
          bctx.stroke();
        }
      }

      requestAnimationFrame(renderBg);
    }

    requestAnimationFrame(renderBg);
  }

  // =========================================================
  // 5. INTERACTIVE INTRO LOADER (ACOUSTIC HALO, CONSTELLATION & SHOCKWAVES)
  // =========================================================
  const bootLoader = document.getElementById('bootLoader');
  const loaderCanvas = document.getElementById('loaderCanvas');
  const bootBar = document.getElementById('bootMeterBar');
  const bootPctText = document.getElementById('bootPctText');
  const bootStageText = document.getElementById('bootStageText');
  const bootEmblemStage = document.getElementById('bootEmblemStage');
  const bootPills = document.querySelectorAll('.boot-pill');
  const bootEnterBtn = document.getElementById('bootEnterBtn');
  const bootEmblemBtn = document.getElementById('bootEmblemBtn');
  const replayBtns = document.querySelectorAll('[data-replay-intro]');

  let loaderAnimId = 0;
  let bootProgress = 0;
  let loaderActive = false;
  const loaderShockwaves = [];
  const loaderSparks = [];

  function spawnLoaderBurst(x, y, strength = 1) {
    loaderShockwaves.push({ x, y, r: 22, maxR: 220 * strength + 80, alpha: 0.85 });
    const count = Math.round(14 * strength);
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.35;
      const spd = 1.8 + Math.random() * 4.2 * strength;
      loaderSparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        gold: i % 2 === 0,
      });
    }
  }

  function updateBootIndicators(pct) {
    const rounded = Math.min(100, Math.round(pct));
    if (bootBar) bootBar.style.width = `${pct.toFixed(1)}%`;
    if (bootPctText) bootPctText.textContent = `${rounded}%`;
    if (bootStageText) {
      if (pct < 34) {
        bootStageText.textContent = 'Menyiapkan ruang visual & gelombang suara...';
      } else if (pct < 68) {
        bootStageText.textContent = 'Memuat 19 proyek & riset Sains Data...';
      } else if (pct < 96) {
        bootStageText.textContent = 'Menyusun 31 sertifikat & rekam jejak...';
      } else {
        bootStageText.textContent = 'Portofolio siap ditampilkan';
      }
    }
    bootPills.forEach((pill) => {
      const step = Number(pill.getAttribute('data-boot-step') || '1');
      const threshold = step === 1 ? 18 : step === 2 ? 50 : 80;
      pill.classList.toggle('is-lit', pct >= threshold);
    });
  }

  function finishLoader() {
    if (!bootLoader || bootLoader.classList.contains('is-hidden')) return;
    bootProgress = 100;
    updateBootIndicators(100);
    loaderActive = false;
    cancelAnimationFrame(loaderAnimId);
    root.classList.remove('is-booting');
    bootLoader.classList.add('is-hidden');
    document.body.style.overflow = '';
  }

  function startInteractiveLoader() {
    if (!bootLoader) {
      root.classList.remove('is-booting');
      return;
    }

    bootProgress = 0;
    loaderActive = true;
    loaderShockwaves.length = 0;
    loaderSparks.length = 0;
    updateBootIndicators(0);
    root.classList.add('is-booting');
    bootLoader.classList.remove('is-hidden');
    document.body.style.overflow = 'hidden';

    const ctx = loaderCanvas ? loaderCanvas.getContext('2d') : null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const syncLoaderSize = () => {
      if (!loaderCanvas) return;
      w = window.innerWidth;
      h = window.innerHeight;
      loaderCanvas.width = Math.round(w * dpr);
      loaderCanvas.height = Math.round(h * dpr);
    };
    syncLoaderSize();

    const nodeTotal = w < 640 ? 34 : 54;
    const particles = Array.from({ length: nodeTotal }, (_, i) => ({
      angle: (i / nodeTotal) * Math.PI * 2,
      radius: 95 + Math.random() * Math.min(w, h) * 0.38,
      speed: (0.0028 + Math.random() * 0.0048) * (i % 2 === 0 ? 1 : -1),
      size: 1.5 + (i % 3) * 0.85,
      gold: i % 3 !== 0,
      ox: 0,
      oy: 0,
      x: w / 2,
      y: h / 2,
    }));

    const onLoaderPointer = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      if (!pt) return;
      pointer.x = pt.clientX;
      pointer.y = pt.clientY;
      pointer.active = true;
      pointer.boost = Math.min(1.4, pointer.boost + 0.08);
    };

    const onLoaderTap = (e) => {
      if (e.target && e.target.closest('#bootEnterBtn')) return;
      const pt = e.changedTouches ? e.changedTouches[0] : e;
      const tx = pt ? pt.clientX : w / 2;
      const ty = pt ? pt.clientY : h / 2;
      pointer.boost = 1.35;
      spawnLoaderBurst(tx, ty, 0.95);
    };

    window.addEventListener('resize', syncLoaderSize, { passive: true });
    bootLoader.addEventListener('touchmove', onLoaderPointer, { passive: true });
    bootLoader.addEventListener('pointerdown', onLoaderTap, { passive: true });

    const cleanupListeners = () => {
      window.removeEventListener('resize', syncLoaderSize);
      bootLoader.removeEventListener('touchmove', onLoaderPointer);
      bootLoader.removeEventListener('pointerdown', onLoaderTap);
    };

    let lastTime = performance.now();
    function tick(now) {
      if (!loaderActive) {
        cleanupListeners();
        return;
      }
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const t = now * 0.001;

      // Smooth ~2.25s progression so all animations shine without delaying the user
      bootProgress = Math.min(100, bootProgress + dt * 0.044);
      updateBootIndicators(bootProgress);

      if (ctx) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        let cx = w / 2;
        let cy = h / 2 - 92;
        if (bootEmblemStage) {
          const r = bootEmblemStage.getBoundingClientRect();
          if (r.width > 0) {
            cx = r.left + r.width / 2;
            cy = r.top + r.height / 2;
          }
        }

        pointer.boost *= 0.94;

        // 1. Gentle Background Acoustic Sine Ribbons
        for (let wave = 0; wave < 2; wave++) {
          ctx.beginPath();
          const baseY = cy + (wave === 0 ? -18 : 22);
          const amp = (14 + wave * 9) * (1 + pointer.boost * 0.55);
          const freq = wave === 0 ? 0.0075 : 0.011;
          for (let x = 0; x <= w; x += 14) {
            const env = Math.sin((x / w) * Math.PI);
            const y =
              baseY +
              Math.sin(x * freq + t * (2.4 + wave * 0.9)) * amp * env +
              Math.cos(x * freq * 1.7 - t * 1.8) * (amp * 0.35) * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            wave === 0 ? 'rgba(226, 190, 90, 0.16)' : 'rgba(56, 189, 248, 0.15)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // 2. Radial 60-Bar Bioacoustic Spectrum Halo Around Dragon Emblem
        const bars = 60;
        const innerR = 76;
        const activeLimit = (bootProgress / 100) * bars;
        for (let b = 0; b < bars; b++) {
          const ang = (b / bars) * Math.PI * 2 - Math.PI / 2;
          const waveVal =
            Math.abs(Math.sin(b * 0.32 + t * 4.4)) * 0.65 +
            Math.abs(Math.cos(b * 0.19 - t * 2.9)) * 0.35;
          const isLit = b <= activeLimit;
          const barLen = (isLit ? 8 + waveVal * 18 : 4 + waveVal * 6) + pointer.boost * 10;
          const x1 = cx + Math.cos(ang) * innerR;
          const y1 = cy + Math.sin(ang) * innerR;
          const x2 = cx + Math.cos(ang) * (innerR + barLen);
          const y2 = cy + Math.sin(ang) * (innerR + barLen);

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = isLit
            ? b % 3 === 0
              ? 'rgba(56, 189, 248, 0.85)'
              : 'rgba(239, 208, 118, 0.88)'
            : 'rgba(148, 163, 184, 0.2)';
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // 3. Orbiting Data Nodes + Interactive Constellation Web
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.angle += p.speed + pointer.boost * 0.015 * (i % 2 === 0 ? 1 : -1);
          const bx = cx + Math.cos(p.angle) * p.radius;
          const by = cy + Math.sin(p.angle) * (p.radius * 0.74);
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          const push = pointer.active && dist < 150 ? ((150 - dist) / 150) * 32 : 0;
          p.ox += ((dx / dist) * push - p.ox) * 0.12;
          p.oy += ((dy / dist) * push - p.oy) * 0.12;
          p.x = bx + p.ox;
          p.y = by + p.oy;
        }

        const linkDist = w < 640 ? 78 : 98;
        ctx.lineWidth = 0.9;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < linkDist) {
              const alpha = (1 - d / linkDist) * 0.24;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = a.gold
                ? `rgba(226, 190, 90, ${alpha.toFixed(3)})`
                : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.stroke();
            }
          }
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
          ctx.fillStyle = a.gold ? 'rgba(239, 208, 118, 0.85)' : 'rgba(56, 189, 248, 0.82)';
          ctx.fill();
        }

        // 4. Interactive Click / Tap Shockwaves & Sparks
        for (let i = loaderShockwaves.length - 1; i >= 0; i--) {
          const sw = loaderShockwaves[i];
          sw.r += 5.2;
          sw.alpha *= 0.93;
          if (sw.alpha < 0.03 || sw.r > sw.maxR) {
            loaderShockwaves.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(226, 190, 90, ${sw.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }

        for (let i = loaderSparks.length - 1; i >= 0; i--) {
          const sp = loaderSparks[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.96;
          sp.vy *= 0.96;
          sp.life -= 0.032;
          if (sp.life <= 0) {
            loaderSparks.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.1 * sp.life, 0, Math.PI * 2);
          ctx.fillStyle = sp.gold
            ? `rgba(239, 208, 118, ${sp.life.toFixed(2)})`
            : `rgba(56, 189, 248, ${sp.life.toFixed(2)})`;
          ctx.fill();
        }

        ctx.restore();
      }

      if (bootProgress >= 100) {
        cleanupListeners();
        setTimeout(finishLoader, 180);
        return;
      }
      loaderAnimId = requestAnimationFrame(tick);
    }

    loaderAnimId = requestAnimationFrame(tick);
  }

  bootEnterBtn?.addEventListener('click', finishLoader);
  bootEmblemBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const rect = bootEmblemBtn.getBoundingClientRect();
    spawnLoaderBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.25);
    pointer.boost = 1.5;
    bootProgress = Math.min(100, bootProgress + 36);
    updateBootIndicators(bootProgress);
    if (bootProgress >= 99) setTimeout(finishLoader, 120);
  });
  replayBtns.forEach((btn) => btn.addEventListener('click', () => startInteractiveLoader()));

  startInteractiveLoader();

  // =========================================================
  // 6. NAVBAR SLIDING GLIDER + REPEATABLE ANIMATIONS ON EVERY CLICK
  // =========================================================
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navGlider = document.getElementById('navGlider');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const trackedSections = ['hero', 'about', 'projects', 'certificates', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function syncNavGlider() {
    const activeItem = document.querySelector('.nav-item.is-active');
    if (!navGlider || !activeItem || activeItem.offsetWidth === 0) {
      if (navGlider) navGlider.style.opacity = '0';
      return;
    }
    navGlider.style.opacity = '1';
    navGlider.style.width = `${activeItem.offsetWidth}px`;
    navGlider.style.transform = `translateX(${activeItem.offsetLeft - 4}px)`;
  }

  function setActiveNav(id) {
    navItems.forEach((item) => {
      item.classList.toggle('is-active', item.getAttribute('href') === `#${id}`);
    });
    syncNavGlider();
  }

  window.addEventListener('resize', syncNavGlider, { passive: true });
  setTimeout(syncNavGlider, 60);

  const revealContainers = Array.from(document.querySelectorAll('.section-block > .container'));
  revealContainers.forEach((el) => el.classList.add('reveal-block'));

  function checkImmediateReveal() {
    const triggerBottom = window.innerHeight + (window.innerWidth <= 820 ? 150 : 60);
    revealContainers.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom && rect.bottom >= -80) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const isMobileView = window.innerWidth <= 820;
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: isMobileView ? '80px 0px 160px 0px' : '40px 0px 70px 0px',
      }
    );
    revealContainers.forEach((el) => revealObserver.observe(el));
  } else {
    revealContainers.forEach((el) => el.classList.add('is-visible'));
  }

  checkImmediateReveal();
  window.addEventListener('scroll', checkImmediateReveal, { passive: true });

  function replaySectionAnimation(sectionId) {
    const sec = document.getElementById(sectionId);
    if (!sec) return;
    const inner = sec.querySelector('.container') || sec;
    inner.classList.add('is-visible');
    inner.classList.remove('section-replay-anim');
    void inner.offsetWidth;
    inner.classList.add('section-replay-anim');
  }

  // Calm, silky-smooth custom eased auto-scroll (950ms - 1300ms)
  let autoScrollRaf = 0;
  let isProgrammaticScroll = false;

  function cancelAutoScroll() {
    if (autoScrollRaf) {
      cancelAnimationFrame(autoScrollRaf);
      autoScrollRaf = 0;
      isProgrammaticScroll = false;
    }
  }
  window.addEventListener('wheel', cancelAutoScroll, { passive: true });
  window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

  function smoothAutoScrollTo(targetEl, targetId) {
    cancelAutoScroll();
    const startY = window.scrollY;
    const navOffset = targetId === 'hero' ? 120 : 98;
    const rawTargetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - navOffset);
    const distance = rawTargetY - startY;

    if (Math.abs(distance) < 6) {
      replaySectionAnimation(targetId);
      return;
    }

    isProgrammaticScroll = true;
    const duration = Math.min(1300, Math.max(920, Math.abs(distance) * 0.42));
    const startTime = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        autoScrollRaf = requestAnimationFrame(step);
      } else {
        autoScrollRaf = 0;
        isProgrammaticScroll = false;
        replaySectionAnimation(targetId);
      }
    }

    autoScrollRaf = requestAnimationFrame(step);
  }

  document.querySelectorAll('[data-nav-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-nav-jump');
      if (!targetId) return;
      const targetSec = document.getElementById(targetId);
      if (!targetSec) return;
      e.preventDefault();

      mobileDrawer?.classList.remove('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');

      setActiveNav(targetId);
      smoothAutoScrollTo(targetSec, targetId);
    });
  });

  mobileToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  window.addEventListener(
    'scroll',
    () => {
      if (isProgrammaticScroll) return;
      const y = window.scrollY + 190;
      let activeId = 'hero';
      for (const sec of trackedSections) {
        if (sec.offsetTop <= y) activeId = sec.id;
      }
      setActiveNav(activeId);
    },
    { passive: true }
  );

  // =========================================================
  // 7. LIVE BANDAR LAMPUNG CLOCK
  // =========================================================
  const clockEl = document.getElementById('wibClock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const timeStr = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${timeStr.replace(/\./g, ':')} WIB`;
    } catch {
      clockEl.textContent = 'WIB';
    }
  }
  updateClock();
  setInterval(updateClock, 15000);

  // =========================================================
  // 8. ULTRA-SMOOTH PORTRAIT CAROUSEL + SPRING-DAMPED 3D TILT
  // =========================================================
  const slides = document.querySelectorAll('.portrait-slide');
  const pDots = document.querySelectorAll('.portrait-dot');
  const pCaption = document.getElementById('portraitCaptionSub');
  const prevBtn = document.getElementById('portraitPrev');
  const nextBtn = document.getElementById('portraitNext');
  const captions = [
    'Sambutan pada forum organisasi di ITERA',
    'Kerja Praktik & riset kolaborasi di BRIN',
    'Kegiatan magang & kepemimpinan akademik',
    'Sambutan pada kegiatan kemahasiswaan ITERA',
    'Kegiatan lapangan HMSD Adyatama ITERA',
    'Pengurus HMSD Adyatama di kampus ITERA',
  ];
  let slideIdx = 0;

  function setSlide(idx) {
    if (!slides.length) return;
    const nextIdx = (idx + slides.length) % slides.length;
    if (nextIdx === slideIdx) return;
    slideIdx = nextIdx;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === slideIdx));
    pDots.forEach((d, i) => d.classList.toggle('is-active', i === slideIdx));
    if (pCaption && captions[slideIdx]) {
      pCaption.classList.add('is-switching');
      setTimeout(() => {
        pCaption.textContent = captions[slideIdx];
        pCaption.classList.remove('is-switching');
      }, 210);
    }
  }

  pDots.forEach((dot, idx) => dot.addEventListener('click', () => setSlide(idx)));
  prevBtn?.addEventListener('click', () => setSlide(slideIdx - 1));
  nextBtn?.addEventListener('click', () => setSlide(slideIdx + 1));

  let autoSlide = setInterval(() => setSlide(slideIdx + 1), 5400);
  const portraitDeck = document.getElementById('portraitDeck');

  let targetTiltX = 0;
  let targetTiltY = 0;
  let curTiltX = 0;
  let curTiltY = 0;
  let tiltRaf = 0;

  function updateTilt() {
    if (!portraitDeck) return;
    curTiltX += (targetTiltX - curTiltX) * 0.09;
    curTiltY += (targetTiltY - curTiltY) * 0.09;
    portraitDeck.style.transform = `perspective(950px) rotateX(${curTiltX.toFixed(2)}deg) rotateY(${curTiltY.toFixed(2)}deg)`;
    if (Math.abs(targetTiltX - curTiltX) > 0.01 || Math.abs(targetTiltY - curTiltY) > 0.01) {
      tiltRaf = requestAnimationFrame(updateTilt);
    } else {
      tiltRaf = 0;
    }
  }

  portraitDeck?.addEventListener('pointerenter', () => clearInterval(autoSlide));
  portraitDeck?.addEventListener('pointerleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(updateTilt);
    clearInterval(autoSlide);
    autoSlide = setInterval(() => setSlide(slideIdx + 1), 5400);
  });

  portraitDeck?.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 980) return;
    const r = portraitDeck.getBoundingClientRect();
    targetTiltX = ((e.clientY - r.top) / r.height - 0.5) * -6.5;
    targetTiltY = ((e.clientX - r.left) / r.width - 0.5) * 6.5;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(updateTilt);
  });

  let touchStartX = 0;
  portraitDeck?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  portraitDeck?.addEventListener(
    'touchend',
    (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 36) {
        setSlide(delta < 0 ? slideIdx + 1 : slideIdx - 1);
      }
    },
    { passive: true }
  );

  // =========================================================
  // 9. ABOUT 4-TAB STUDIO & INTERACTIVE TECH-TO-PROJECT LINKING
  // =========================================================
  const studioTabs = document.querySelectorAll('.studio-tab');
  const studioPanes = document.querySelectorAll('.studio-pane');
  studioTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-studio-tab');
      studioTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      studioPanes.forEach((p) => {
        const match = p.id === target;
        p.classList.remove('is-active');
        if (match) {
          void p.offsetWidth;
          p.classList.add('is-active');
        }
      });
    });
  });

  const techBtns = document.querySelectorAll('.tech-filter-btn');
  const techPreviewText = document.getElementById('techPreviewText');
  const techJumpBtn = document.getElementById('techJumpBtn');
  let selectedTech = '';

  techBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const skill = btn.getAttribute('data-skill') || '';
      techBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
      selectedTech = skill;
      const key = skill.split('&')[0].trim().toLowerCase();
      const matches = (DATA.projects || []).filter((p) =>
        `${p.title} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(key)
      );
      if (techPreviewText) {
        techPreviewText.textContent = `${skill} digunakan pada ${matches.length} proyek portofolio.`;
      }
      if (techJumpBtn) {
        techJumpBtn.hidden = false;
        techJumpBtn.textContent = `Tampilkan proyek ${skill}`;
      }
    });
  });

  techJumpBtn?.addEventListener('click', () => {
    if (!selectedTech) return;
    const key = selectedTech.split('&')[0].trim();
    const projSearchInput = document.getElementById('projectSearch');
    if (projSearchInput) {
      projSearchInput.value = key;
      projSearchInput.dispatchEvent(new Event('input'));
    }
    const projEl = document.getElementById('projects');
    if (projEl) {
      setActiveNav('projects');
      smoothAutoScrollTo(projEl, 'projects');
    }
  });

  // =========================================================
  // 10. PROJECTS FILTER, SEARCH, VIEW MODE & MODAL
  // =========================================================
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const projFilterBtns = document.querySelectorAll('[data-proj-filter]');
  const projSearchInput = document.getElementById('projectSearch');
  const projEmpty = document.getElementById('projectsEmpty');
  const projCountLabel = document.getElementById('projectsCountStatus');
  const projectsGrid = document.getElementById('projectsGrid');
  const viewModeBtns = document.querySelectorAll('[data-proj-view]');

  let activeProjCat = 'Semua';
  let projQuery = '';

  function filterProjects(animate = true) {
    let shown = 0;
    projectCards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const hay = (card.getAttribute('data-search') || '').toLowerCase();
      const matchCat = activeProjCat === 'Semua' || cat === activeProjCat;
      const matchQuery = !projQuery || hay.includes(projQuery);
      const visible = matchCat && matchQuery;
      card.hidden = !visible;
      if (visible) {
        if (animate) {
          card.classList.remove('card-enter');
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(shown, 10) * 24}ms`;
          card.classList.add('card-enter');
        }
        shown++;
      }
    });
    if (projEmpty) projEmpty.hidden = shown > 0;
    if (projCountLabel) {
      projCountLabel.textContent = `Menampilkan ${shown} dari ${projectCards.length} proyek`;
    }
  }

  projFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProjCat = btn.getAttribute('data-proj-filter') || 'Semua';
      projFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      filterProjects(true);
    });
  });

  projSearchInput?.addEventListener('input', (e) => {
    projQuery = e.target.value.trim().toLowerCase();
    filterProjects(true);
  });

  viewModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-proj-view');
      viewModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      projectsGrid?.classList.toggle('is-compact', mode === 'compact');
      filterProjects(true);
    });
  });

  const projModal = document.getElementById('projectModal');
  function openProjectModal(projectId) {
    const item = (DATA.projects || []).find((p) => p.id === projectId);
    if (!item || !projModal) return;

    document.getElementById('projModalCat').textContent = `${item.category} (${item.year})`;
    const img = document.getElementById('projModalImg');
    img.src = item.cover;
    img.alt = item.title;
    document.getElementById('projModalTitle').textContent = item.title;
    document.getElementById('projModalContext').textContent = item.context;
    document.getElementById('projModalDetail').textContent = item.detail;

    const ul = document.getElementById('projModalHighlights');
    ul.innerHTML = (item.highlights || []).map((h) => `<li>${h}</li>`).join('');

    const stackWrap = document.getElementById('projModalStack');
    stackWrap.innerHTML = (item.stack || []).map((s) => `<span class="stack-chip">${s}</span>`).join('');

    const repoBtn = document.getElementById('projModalRepo');
    repoBtn.href = item.repoUrl;

    const liveBtn = document.getElementById('projModalLive');
    if (item.liveUrl) {
      liveBtn.href = item.liveUrl;
      liveBtn.hidden = false;
    } else {
      liveBtn.hidden = true;
    }

    projModal.showModal();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      openProjectModal(trigger.getAttribute('data-open-project'));
    }
  });

  projModal?.addEventListener('click', (e) => {
    if (e.target === projModal || e.target.closest('[data-close-modal]')) {
      projModal.close();
    }
  });

  // =========================================================
  // 11. CERTIFICATES FILTER, SEARCH, SHOW ALL & LIGHTBOX
  // =========================================================
  const certCards = Array.from(document.querySelectorAll('.cert-card'));
  const certFilterBtns = document.querySelectorAll('[data-cert-filter]');
  const certSearchInput = document.getElementById('certSearch');
  const certEmpty = document.getElementById('certsEmpty');
  const certCountLabel = document.getElementById('certsCountStatus');
  const certExpandBtn = document.getElementById('toggleAllCertsBtn');

  let activeCertFilter = 'Semua';
  let certQuery = '';
  let showAllCerts = false;
  const INITIAL_CERT_LIMIT = 12;

  function updateCertificatesView(animate = false) {
    const isFiltering = activeCertFilter !== 'Semua' || certQuery.length > 0;
    const matchedCards = [];

    certCards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const isReal = card.getAttribute('data-real') === 'true';
      const hay = (card.getAttribute('data-search') || '').toLowerCase();

      const matchFilter =
        activeCertFilter === 'Semua' ||
        (activeCertFilter === 'Sertifikat Asli' ? isReal : cat === activeCertFilter);
      const matchSearch = !certQuery || hay.includes(certQuery);

      if (matchFilter && matchSearch) {
        matchedCards.push(card);
      } else {
        card.hidden = true;
      }
    });

    const limit = isFiltering || showAllCerts ? matchedCards.length : INITIAL_CERT_LIMIT;
    matchedCards.forEach((card, idx) => {
      const hide = idx >= limit;
      card.hidden = hide;
      if (!hide && animate) {
        card.classList.remove('card-enter');
        void card.offsetWidth;
        card.style.animationDelay = `${Math.min(idx, 12) * 20}ms`;
        card.classList.add('card-enter');
      }
    });

    const visibleCount = Math.min(limit, matchedCards.length);
    if (certEmpty) certEmpty.hidden = matchedCards.length > 0;
    if (certCountLabel) {
      certCountLabel.textContent = `Menampilkan ${visibleCount} dari ${matchedCards.length} sertifikat & kegiatan`;
    }
    if (certExpandBtn) {
      if (isFiltering || matchedCards.length <= INITIAL_CERT_LIMIT) {
        certExpandBtn.hidden = true;
      } else {
        certExpandBtn.hidden = false;
        certExpandBtn.textContent = showAllCerts
          ? 'Ringkas Tampilan'
          : `Lihat Semua (${matchedCards.length})`;
      }
    }
  }

  certFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCertFilter = btn.getAttribute('data-cert-filter') || 'Semua';
      certFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateCertificatesView(true);
    });
  });

  certSearchInput?.addEventListener('input', (e) => {
    certQuery = e.target.value.trim().toLowerCase();
    updateCertificatesView(true);
  });

  certExpandBtn?.addEventListener('click', () => {
    showAllCerts = !showAllCerts;
    updateCertificatesView(true);
  });

  updateCertificatesView(false);

  const certModal = document.getElementById('certModal');
  const certModalImg = document.getElementById('certModalImg');
  let activeCertId = 1;

  function openCertModal(id, crossfade = false) {
    const list = DATA.certificates || [];
    const item = list.find((c) => c.id === Number(id));
    if (!item || !certModal) return;
    activeCertId = item.id;

    const updateContent = () => {
      document.getElementById('certModalBadge').textContent = `${item.badgeType} (${item.year})`;
      certModalImg.src = item.image;
      certModalImg.alt = item.title;
      certModalImg.classList.remove('is-zoomed');
      document.getElementById('certModalTitle').textContent = item.title;
      document.getElementById('certModalIssuer').textContent = `${item.issuer} | ${item.category}`;
      document.getElementById('certModalDesc').textContent = item.description;
      certModalImg.style.opacity = '1';
    };

    if (crossfade && certModal.open) {
      certModalImg.style.opacity = '0.2';
      setTimeout(updateContent, 140);
    } else {
      updateContent();
      if (!certModal.open) certModal.showModal();
    }
  }

  certCards.forEach((card) => {
    card.addEventListener('click', () => {
      openCertModal(card.getAttribute('data-cert-id'), false);
    });
  });

  certModalImg?.addEventListener('click', () => {
    certModalImg.classList.toggle('is-zoomed');
  });

  document.getElementById('certPrevBtn')?.addEventListener('click', () => {
    const list = DATA.certificates || [];
    const idx = list.findIndex((c) => c.id === activeCertId);
    const prev = list[(idx - 1 + list.length) % list.length];
    if (prev) openCertModal(prev.id, true);
  });

  document.getElementById('certNextBtn')?.addEventListener('click', () => {
    const list = DATA.certificates || [];
    const idx = list.findIndex((c) => c.id === activeCertId);
    const next = list[(idx + 1) % list.length];
    if (next) openCertModal(next.id, true);
  });

  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal || e.target.closest('[data-close-modal]')) {
      certModal.close();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!certModal?.open) return;
    if (e.key === 'ArrowLeft') document.getElementById('certPrevBtn')?.click();
    if (e.key === 'ArrowRight') document.getElementById('certNextBtn')?.click();
  });

  // =========================================================
  // 12. INTERACTIVE EMAIL COMPOSER MODAL & COPY EMAIL
  // =========================================================
  const emailModal = document.getElementById('emailModal');
  const emailSubjectInput = document.getElementById('emailSubjectInput');
  const emailBodyInput = document.getElementById('emailBodyInput');
  const sendGmailWebBtn = document.getElementById('sendGmailWebBtn');
  const sendMailAppBtn = document.getElementById('sendMailAppBtn');

  document.querySelectorAll('[data-open-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      emailModal?.showModal();
    });
  });

  emailModal?.addEventListener('click', (e) => {
    if (e.target === emailModal || e.target.closest('[data-close-modal]')) {
      emailModal.close();
    }
  });

  sendGmailWebBtn?.addEventListener('click', () => {
    const subject = encodeURIComponent(emailSubjectInput?.value || 'Diskusi Portofolio');
    const body = encodeURIComponent(emailBodyInput?.value || '');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_ADDR)}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    emailModal?.close();
    showToast('Membuka komposer Gmail di tab baru');
  });

  sendMailAppBtn?.addEventListener('click', () => {
    const subject = encodeURIComponent(emailSubjectInput?.value || 'Diskusi Portofolio');
    const body = encodeURIComponent(emailBodyInput?.value || '');
    window.location.href = `mailto:${EMAIL_ADDR}?subject=${subject}&body=${body}`;
    emailModal?.close();
    showToast('Membuka aplikasi email perangkat');
  });

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || EMAIL_ADDR;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Alamat email disalin: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
})();
