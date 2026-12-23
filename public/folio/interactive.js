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
        bootStageText.textContent = 'Menyusun 51 sertifikat & rekam jejak...';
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
    bootLoader.classList.add('is-hidden');
    document.body.style.overflow = '';
  }

  function startInteractiveLoader() {
    if (!bootLoader) return;

    bootProgress = 0;
    loaderActive = true;
    loaderShockwaves.length = 0;
    loaderSparks.length = 0;
    updateBootIndicators(0);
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
    img.onerror = item.fallbackCover ? () => { img.onerror = null; img.src = item.fallbackCover; } : null;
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
  const certModalFileLink = document.getElementById('certModalFileLink');
  const certsGrid = document.getElementById('certsGrid');
  let activeCertId = 1;

  function openCertModal(id, crossfade = false) {
    const list = DATA.certificates || [];
    const item = list.find((c) => String(c.id) === String(id));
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
      if (certModalFileLink) {
        if (item.fileUrl) {
          certModalFileLink.href = item.fileUrl;
          certModalFileLink.hidden = false;
        } else {
          certModalFileLink.hidden = true;
        }
      }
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

  certsGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.cert-card');
    if (card) {
      openCertModal(card.getAttribute('data-cert-id'), false);
    }
  });

  certModalImg?.addEventListener('click', () => {
    certModalImg.classList.toggle('is-zoomed');
  });

  document.getElementById('certPrevBtn')?.addEventListener('click', () => {
    const list = DATA.certificates || [];
    const idx = list.findIndex((c) => String(c.id) === String(activeCertId));
    const prev = list[(idx - 1 + list.length) % list.length];
    if (prev) openCertModal(prev.id, true);
  });

  document.getElementById('certNextBtn')?.addEventListener('click', () => {
    const list = DATA.certificates || [];
    const idx = list.findIndex((c) => String(c.id) === String(activeCertId));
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

  // =========================================================
  // 13. REAL-TIME GITHUB & CERTIFICATE SYNC + PROCEDURAL COVER ART
  // =========================================================
  const GH_USER = 'fabiobanyu';
  const GH_PORTFOLIO_REPO = 'Website-Portofolio-Fabio';
  const SYNC_CACHE_TTL_MS = 90 * 1000; // 90 seconds fresh cache
  const DEFAULT_LEGACY_CERT_FILES = new Set([
    'cert-asean-ds.jpg',
    'cert-cnc.jpg',
    'cert-dampak-ssd.jpg',
    'cert-datavers.jpg',
    'cert-debate.jpg',
    'cert-ds-fundamental.jpg',
    'cert-gammafest.jpg',
    'cert-genbi-new.pdf',
    'cert-genbi.jpg',
    'cert-google-cloud.jpg',
    'cert-one-step-closer.jpg',
    'cert-pks1-new.pdf',
    'cert-pks1.jpg',
    'cert-pks2.jpg',
    'cert-python-fundamental.jpg',
    'cert-sdm-2024.jpg',
    'cert-sdm-2025.jpg',
  ]);

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makePrng(seed) {
    let s = seed || 1;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrapCanvasLines(ctx, text, maxW, maxLines) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width <= maxW) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = word;
        if (lines.length === maxLines - 1) break;
      }
    }
    if (current) lines.push(current);
    if (lines.length > maxLines) lines.length = maxLines;
    const lastIdx = lines.length - 1;
    if (lastIdx >= 0 && words.join(' ').length > lines.join(' ').length + 2) {
      let last = lines[lastIdx];
      while (last.length > 6 && ctx.measureText(`${last}...`).width > maxW) {
        last = last.slice(0, -1);
      }
      lines[lastIdx] = `${last.trim()}...`;
    }
    return lines;
  }

  function generateAutoProjectCover(proj) {
    const w = 960;
    const h = 580;
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext('2d');
    if (!ctx) return '';

    const seed = hashSeed(`${proj.id || proj.title}|${proj.category}`);
    const rand = makePrng(seed);

    const palettes = {
      'Machine Learning & AI': ['#071124', '#0e2445', '#38bdf8', '#e2be5a', '#6366f1'],
      'Data Science & Statistik': ['#081920', '#10323c', '#34d399', '#f59e0b', '#38bdf8'],
      'Big Data & Simulasi': ['#0e1028', '#1f1d4a', '#a78bfa', '#38bdf8', '#e2be5a'],
      'Web & Dashboard': ['#0a1426', '#162744', '#e2be5a', '#60a5fa', '#34d399'],
    };
    const pal = palettes[proj.category] || palettes['Machine Learning & AI'];

    // Deep rich editorial backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, pal[0]);
    bg.addColorStop(0.55, pal[1]);
    bg.addColorStop(1, '#060c18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Layered luminous aurora orbs
    const orbs = [
      { x: w * (0.68 + rand() * 0.2), y: h * (0.22 + rand() * 0.16), r: 340, col: pal[2], a: 0.24 },
      { x: w * (0.2 + rand() * 0.18), y: h * (0.72 + rand() * 0.14), r: 300, col: pal[3], a: 0.2 },
      { x: w * (0.5 + rand() * 0.2), y: h * (0.52 + rand() * 0.14), r: 240, col: pal[4], a: 0.14 },
    ];
    orbs.forEach((o) => {
      const g = ctx.createRadialGradient(o.x, o.y, 8, o.x, o.y, o.r);
      g.addColorStop(0, `${o.col}44`);
      g.addColorStop(0.5, `${o.col}18`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // Subtle acoustic / data flow curves
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      const baseY = h * (0.24 + s * 0.11);
      const phase = rand() * Math.PI * 2;
      const amp = 20 + rand() * 34;
      for (let x = 0; x <= w; x += 16) {
        const y = baseY + Math.sin(x * 0.0085 + phase) * amp + Math.cos(x * 0.0045 - phase) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = s % 2 === 0 ? `${pal[2]}38` : `${pal[3]}33`;
      ctx.lineWidth = s === 2 ? 2.4 : 1.4;
      ctx.stroke();
    }

    // Floating constellation nodes on right half
    const pts = Array.from({ length: 16 }, () => ({
      x: w * (0.48 + rand() * 0.46),
      y: h * (0.14 + rand() * 0.54),
      r: 2.5 + rand() * 3.5,
    }));
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 155) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(226, 232, 240, ${((1 - d / 155) * 0.22).toFixed(3)})`;
          ctx.stroke();
        }
      }
    }
    pts.forEach((p, idx) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = idx % 3 === 0 ? pal[3] : pal[2];
      ctx.fill();
    });

    // Bottom readability gradient scrim
    const scrim = ctx.createLinearGradient(0, h * 0.42, 0, h);
    scrim.addColorStop(0, 'rgba(6, 11, 22, 0)');
    scrim.addColorStop(0.65, 'rgba(6, 11, 22, 0.72)');
    scrim.addColorStop(1, 'rgba(6, 11, 22, 0.94)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);

    // Top-left frosted category pill
    ctx.font = '600 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    const catLabel = proj.category || 'Proyek GitHub';
    const catW = ctx.measureText(catLabel).width + 34;
    drawRoundedRect(ctx, 42, 38, catW, 38, 19);
    ctx.fillStyle = 'rgba(10, 18, 34, 0.72)';
    ctx.fill();
    ctx.strokeStyle = `${pal[2]}66`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(catLabel, 59, 63);

    // Top-right primary stack & year pill
    const langText = `${(proj.stack && proj.stack[0]) || 'GitHub'}  |  ${proj.year || '2026'}`;
    const langW = ctx.measureText(langText).width + 32;
    drawRoundedRect(ctx, w - langW - 42, 38, langW, 38, 19);
    ctx.fillStyle = 'rgba(10, 18, 34, 0.68)';
    ctx.fill();
    ctx.strokeStyle = `${pal[3]}66`;
    ctx.stroke();
    ctx.fillStyle = pal[3];
    ctx.fillText(langText, w - langW - 26, 63);

    // Accent bar + crisp title & subtitle
    ctx.fillStyle = pal[3];
    drawRoundedRect(ctx, 44, h - 186, 56, 5, 3);
    ctx.fill();

    ctx.font = '700 44px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.fillStyle = '#f8fafc';
    const titleLines = wrapCanvasLines(ctx, proj.title, w - 92, 2);
    titleLines.forEach((ln, i) => {
      ctx.fillText(ln, 44, h - 132 + i * 50);
    });

    ctx.font = '500 20px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillStyle = '#cbd5e1';
    const subY = h - 132 + titleLines.length * 50 + 12;
    const subLines = wrapCanvasLines(ctx, proj.subtitle || proj.summary, w - 92, 1);
    if (subLines[0]) {
      ctx.fillText(subLines[0], 44, Math.min(h - 32, subY));
    }

    try {
      return cv.toDataURL('image/webp', 0.9);
    } catch {
      return cv.toDataURL('image/png');
    }
  }

  function generateAutoCertCover(cert) {
    const w = 960;
    const h = 640;
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext('2d');
    if (!ctx) return '';

    const seed = hashSeed(`${cert.title}|${cert.issuer}|${cert.year}`);
    const rand = makePrng(seed);

    const palettes = [
      ['#0c1830', '#18345e', '#e2be5a', '#38bdf8'],
      ['#09211f', '#12413b', '#34d399', '#e2be5a'],
      ['#181232', '#2d205c', '#a78bfa', '#38bdf8'],
      ['#1d1710', '#3d2d18', '#f59e0b', '#fbbf24'],
      ['#0d1d33', '#16385c', '#60a5fa', '#e2be5a'],
      ['#211125', '#421e47', '#f472b6', '#e2be5a'],
    ];
    const pal = palettes[seed % palettes.length];

    // Smooth diagonal gradient backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, pal[0]);
    bg.addColorStop(0.55, pal[1]);
    bg.addColorStop(1, '#070d19');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Organic silk aurora glows
    for (let i = 0; i < 3; i++) {
      const gx = w * (0.2 + rand() * 0.7);
      const gy = h * (0.15 + rand() * 0.65);
      const gr = 240 + rand() * 190;
      const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, gr);
      const c = i % 2 === 0 ? pal[2] : pal[3];
      g.addColorStop(0, `${c}42`);
      g.addColorStop(0.55, `${c}16`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // Flowing multi-strand silk ribbons
    for (let r = 0; r < 6; r++) {
      ctx.beginPath();
      const y0 = h * (0.12 + r * 0.12);
      const c1y = y0 + (rand() - 0.5) * 180;
      const c2y = y0 + (rand() - 0.5) * 180;
      const y1 = y0 + (rand() - 0.5) * 110;
      ctx.moveTo(-20, y0);
      ctx.bezierCurveTo(w * 0.34, c1y, w * 0.66, c2y, w + 20, y1);
      ctx.strokeStyle = r % 2 === 0 ? `${pal[2]}30` : `${pal[3]}28`;
      ctx.lineWidth = 2.2 + (r % 3);
      ctx.stroke();
    }

    // Subtle concentric emblem seal on top-right
    const ex = w - 138;
    const ey = 136;
    [66, 48, 30].forEach((rad, i) => {
      ctx.beginPath();
      ctx.arc(ex, ey, rad, 0, Math.PI * 2);
      ctx.strokeStyle = i === 0 ? `${pal[2]}55` : `${pal[3]}44`;
      ctx.lineWidth = i === 1 ? 2 : 1.3;
      ctx.stroke();
    });
    // Small star/laurel mark in center of seal
    ctx.beginPath();
    for (let p = 0; p < 8; p++) {
      const ang = (p * Math.PI) / 4 - Math.PI / 2;
      const rad = p % 2 === 0 ? 15 : 6.5;
      const px = ex + Math.cos(ang) * rad;
      const py = ey + Math.sin(ang) * rad;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = pal[2];
    ctx.fill();

    // Inner subtle framed border
    drawRoundedRect(ctx, 26, 26, w - 52, h - 52, 24);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Soft bottom vignette for crisp text readability
    const scrim = ctx.createLinearGradient(0, h * 0.35, 0, h);
    scrim.addColorStop(0, 'rgba(6, 11, 22, 0)');
    scrim.addColorStop(0.68, 'rgba(6, 11, 22, 0.62)');
    scrim.addColorStop(1, 'rgba(6, 11, 22, 0.9)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);

    // Top-left category & year pill
    ctx.font = '600 18px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    const metaText = `${cert.category || 'Sertifikat'}  |  ${cert.year || '2026'}`;
    const metaW = ctx.measureText(metaText).width + 36;
    drawRoundedRect(ctx, 56, 56, metaW, 40, 20);
    ctx.fillStyle = 'rgba(9, 16, 30, 0.65)';
    ctx.fill();
    ctx.strokeStyle = `${pal[2]}66`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(metaText, 74, 82);

    // Golden accent line
    ctx.fillStyle = pal[2];
    drawRoundedRect(ctx, 56, h - 252, 64, 5, 3);
    ctx.fill();

    // Wrapped certificate title
    ctx.font = '700 42px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.fillStyle = '#ffffff';
    const lines = wrapCanvasLines(ctx, cert.title, w - 120, 3);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 56, h - 196 + idx * 50);
    });

    // Issuer + Fabio Banyu Cyto signature line
    const footY = Math.min(h - 56, h - 196 + lines.length * 50 + 18);
    ctx.font = '600 21px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillStyle = pal[2];
    ctx.fillText(cert.issuer || 'Institut Teknologi Sumatera (ITERA)', 56, footY);

    ctx.font = '500 17px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.fillText('Fabio Banyu Cyto', w - 208, h - 54);

    try {
      return cv.toDataURL('image/webp', 0.9);
    } catch {
      return cv.toDataURL('image/png');
    }
  }

  function prettifySlug(slug) {
    return String(slug || '')
      .replace(/\.[^/.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .map((w) => {
        if (/^(ai|ml|sql|cv|api|ui|ux|r|ssd|itera|hmsd|brin|ugm|ipb|pks|lkmm|tm|pdf|ds|nlp|llm)$/i.test(w)) {
          return w.toUpperCase();
        }
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  }

  function inferProjectCategory(repo) {
    const hay = `${repo.name || ''} ${repo.description || ''} ${repo.language || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
    if (/(ai|ml|machine[- ]?learning|deep[- ]?learning|voice|assistant|llm|gemini|pytorch|tensorflow|vision|yolo|vosk|nlp|bioacoustic|neural|model)/.test(hay)) {
      return 'Machine Learning & AI';
    }
    if (/(spark|pyspark|big[- ]?data|neo4j|graph|markov|monte[- ]?carlo|simula|pipeline|etl|warehouse)/.test(hay)) {
      return 'Big Data & Simulasi';
    }
    if (/(astro|react|next|vue|svelte|html|css|typescript|javascript|dashboard|streamlit|web|portfolio|landing|frontend|bootstrap)/.test(hay)) {
      return 'Web & Dashboard';
    }
    return 'Data Science & Statistik';
  }

  function inferProjectStack(repo) {
    const found = [];
    const add = (label) => {
      if (label && !found.some((x) => x.toLowerCase() === label.toLowerCase())) {
        found.push(label);
      }
    };
    if (repo.language) add(repo.language);
    const hay = `${repo.name || ''} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
    const checks = [
      ['PyTorch', /\bpytorch\b/],
      ['Scikit-Learn', /scikit|sklearn/],
      ['LightGBM', /lightgbm/],
      ['Gemini', /\bgemini\b/],
      ['Voice AI', /\b(voice|vosk|kokoro|audio|speech)\b/],
      ['Computer Vision', /\b(vision|opencv|yolo|cnn|resnet)\b/],
      ['PySpark', /pyspark|spark/],
      ['Neo4j', /neo4j/],
      ['Streamlit', /streamlit/],
      ['Astro', /\bastro\b/],
      ['React', /\breact\b/],
      ['TypeScript', /typescript/],
      ['Tailwind', /tailwind/],
      ['SQL', /\bsql\b|postgres|mysql|sqlite/],
      ['Jupyter', /jupyter|notebook/],
      ['Pandas', /pandas|numpy/],
    ];
    checks.forEach(([label, re]) => {
      if (found.length < 4 && re.test(hay)) add(label);
    });
    (repo.topics || []).forEach((t) => {
      if (found.length < 4) add(prettifySlug(t));
    });
    if (found.length === 0) add('GitHub');
    return found.slice(0, 4);
  }

  function createProjectCardEl(proj) {
    const art = document.createElement('article');
    art.className = 'project-card card-enter';
    art.setAttribute('data-category', proj.category);
    art.setAttribute(
      'data-search',
      `${proj.title} ${proj.subtitle} ${proj.summary} ${proj.context} ${(proj.stack || []).join(' ')}`
    );

    const thumb = document.createElement('div');
    thumb.className = 'project-thumb';
    thumb.setAttribute('data-open-project', proj.id);
    const img = document.createElement('img');
    img.src = proj.cover;
    img.alt = proj.title;
    img.decoding = 'async';
    if (proj.fallbackCover) img.onerror = () => { img.onerror = null; img.src = proj.fallbackCover; };
    if (/opengraph\.githubassets\.com/.test(proj.cover)) img.classList.add('is-gh-card');
    thumb.appendChild(img);

    const body = document.createElement('div');
    body.className = 'project-body';

    const metaTop = document.createElement('div');
    metaTop.className = 'project-meta-top';
    const catSpan = document.createElement('span');
    catSpan.className = 'project-cat';
    catSpan.textContent = proj.category;
    const yearSpan = document.createElement('span');
    yearSpan.className = 'project-year';
    yearSpan.textContent = proj.year;
    metaTop.append(catSpan, yearSpan);

    const h3 = document.createElement('h3');
    h3.className = 'project-title';
    h3.textContent = proj.title;

    const pSum = document.createElement('p');
    pSum.className = 'project-summary';
    pSum.textContent = proj.summary;

    const stackRow = document.createElement('div');
    stackRow.className = 'stack-row';
    (proj.stack || []).slice(0, 4).forEach((tech) => {
      const chip = document.createElement('span');
      chip.className = 'stack-chip';
      chip.textContent = tech;
      stackRow.appendChild(chip);
    });

    const actions = document.createElement('div');
    actions.className = 'project-actions';
    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'btn-detail';
    detailBtn.setAttribute('data-open-project', proj.id);
    detailBtn.textContent = 'Lihat Detail';

    const repoLink = document.createElement('a');
    repoLink.href = proj.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'btn-repo';
    const repoSpan = document.createElement('span');
    repoSpan.textContent = 'GitHub';
    repoLink.appendChild(repoSpan);

    actions.append(detailBtn, repoLink);
    body.append(metaTop, h3, pSum, stackRow, actions);
    art.append(thumb, body);
    return art;
  }

  function createCertCardEl(cert) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cert-card card-enter';
    btn.setAttribute('data-cert-id', String(cert.id));
    btn.setAttribute('data-category', cert.category);
    btn.setAttribute('data-real', cert.isRealScan ? 'true' : 'false');
    btn.setAttribute(
      'data-search',
      `${cert.title} ${cert.issuer} ${cert.year} ${cert.description} ${cert.badgeType}`
    );

    const box = document.createElement('div');
    box.className = 'cert-img-box';
    const img = document.createElement('img');
    img.src = cert.image;
    img.alt = cert.title;
    img.decoding = 'async';
    img.addEventListener('error', () => {
      const fallback = generateAutoCertCover(cert);
      if (fallback) {
        cert.image = fallback;
        img.src = fallback;
      }
    });
    const pill = document.createElement('span');
    pill.className = `cert-badge-pill ${cert.isRealScan ? 'is-real' : 'is-art'}`;
    pill.textContent = cert.badgeType;
    box.append(img, pill);

    const body = document.createElement('div');
    body.className = 'cert-body';
    const meta = document.createElement('span');
    meta.className = 'cert-meta';
    meta.textContent = `${cert.category} (${cert.year})`;
    const title = document.createElement('h3');
    title.className = 'cert-title';
    title.textContent = cert.title;
    const issuer = document.createElement('span');
    issuer.className = 'cert-issuer';
    issuer.textContent = cert.issuer;

    body.append(meta, title, issuer);
    btn.append(box, body);
    return btn;
  }

  function refreshAllDynamicCounters() {
    const totalProjects = (DATA.projects || []).length;
    const totalCerts = (DATA.certificates || []).length;

    const projStat = document.querySelector('[data-stat-kind="projects"]');
    if (projStat) projStat.textContent = String(totalProjects);
    const certStat = document.querySelector('[data-stat-kind="certs"]');
    if (certStat) certStat.textContent = String(totalCerts);

    const projIntro = document.getElementById('projectsCountIntro');
    if (projIntro) projIntro.textContent = String(totalProjects);
    const certIntro = document.getElementById('certsCountIntro');
    if (certIntro) certIntro.textContent = String(totalCerts);

    const mobProj = document.getElementById('mobileNavProjects');
    if (mobProj) mobProj.textContent = `Projects (${totalProjects})`;
    const mobCert = document.getElementById('mobileNavCerts');
    if (mobCert) mobCert.textContent = `Certificates (${totalCerts})`;

    const bootStep2 = document.querySelector('[data-boot-step="2"]');
    if (bootStep2) bootStep2.textContent = `${totalProjects} Proyek`;
    const bootStep3 = document.querySelector('[data-boot-step="3"]');
    if (bootStep3) bootStep3.textContent = `${totalCerts} Sertifikat`;

    projFilterBtns.forEach((btn) => {
      const cat = btn.getAttribute('data-proj-filter') || 'Semua';
      const cnt =
        cat === 'Semua'
          ? totalProjects
          : (DATA.projects || []).filter((p) => p.category === cat).length;
      btn.textContent = `${cat} (${cnt})`;
    });

    certFilterBtns.forEach((btn) => {
      const cat = btn.getAttribute('data-cert-filter') || 'Semua';
      const cnt =
        cat === 'Semua'
          ? totalCerts
          : cat === 'Sertifikat Asli'
          ? (DATA.certificates || []).filter((c) => c.isRealScan).length
          : (DATA.certificates || []).filter((c) => c.category === cat).length;
      btn.textContent = `${cat} (${cnt})`;
    });
  }

  async function fetchJsonCached(cacheKey, url, force = false) {
    if (!force) {
      try {
        const raw = sessionStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Date.now() - parsed.ts < SYNC_CACHE_TTL_MS) {
            return parsed.data;
          }
        }
      } catch {}
    }
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
    return data;
  }

  async function syncRealtimeGithubRepos(force = false) {
    if (!projectsGrid) return 0;
    const repos = await fetchJsonCached(
      'fbc-gh-repos-v1',
      `https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=100&type=owner`,
      force
    );
    if (!Array.isArray(repos)) return 0;

    const existingUrls = new Set(
      (DATA.projects || []).map((p) => String(p.repoUrl || '').replace(/\/+$/, '').toLowerCase())
    );
    let added = 0;

    const freshRepos = repos.filter((r) => {
      if (!r || r.fork || r.private) return false;
      const nameLower = String(r.name || '').toLowerCase();
      if (nameLower === GH_USER.toLowerCase()) return false;
      const normUrl = String(r.html_url || '').replace(/\/+$/, '').toLowerCase();
      return normUrl && !existingUrls.has(normUrl);
    });

    // Preserve most recently updated first when prepending
    for (let i = freshRepos.length - 1; i >= 0; i--) {
      const repo = freshRepos[i];
      const title = prettifySlug(repo.name);
      const category = inferProjectCategory(repo);
      const stack = inferProjectStack(repo);
      const year = String(repo.pushed_at || repo.updated_at || repo.created_at || '2026').slice(0, 4);
      const descClean = String(repo.description || '').replace(/\u2014/g, '-').trim();
      const summary =
        descClean.length > 170
          ? `${descClean.slice(0, 167).trim()}...`
          : descClean || `Repositori proyek ${title} yang dikembangkan oleh Fabio Banyu Cyto di GitHub.`;

      const proj = {
        id: `gh-${String(repo.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        title,
        subtitle: `${repo.language || category} | Repositori GitHub Terbaru`,
        category,
        year,
        context: `Repositori publik GitHub (@${GH_USER})`,
        cover: '',
        summary,
        detail:
          descClean ||
          `Proyek ${title} tersinkronisasi secara otomatis dari akun GitHub @${GH_USER} begitu repositori baru dipublikasikan.`,
        highlights: [
          `Tersinkronisasi otomatis secara real-time dari repositori GitHub @${GH_USER}`,
          `Bahasa pemrograman utama: ${repo.language || 'Multi-bahasa / Dokumentasi'}`,
          `Pembaruan terakhir: ${String(repo.pushed_at || repo.updated_at || '').slice(0, 10) || year}`,
        ],
        stack,
        repoUrl: repo.html_url,
        liveUrl: repo.homepage && /^https?:\/\//i.test(repo.homepage) ? repo.homepage : undefined,
      };
      // Kartu pratinjau resmi GitHub (memakai social preview repo bila diatur); sampul otomatis hanya cadangan
      proj.fallbackCover = generateAutoProjectCover(proj);
      proj.cover = `https://opengraph.githubassets.com/${encodeURIComponent(String(repo.pushed_at || repo.updated_at || '1'))}/${GH_USER}/${encodeURIComponent(repo.name)}`;

      DATA.projects.unshift(proj);
      existingUrls.add(String(repo.html_url).replace(/\/+$/, '').toLowerCase());
      const cardEl = createProjectCardEl(proj);
      projectsGrid.prepend(cardEl);
      projectCards.unshift(cardEl);
      added++;
    }

    if (added > 0) {
      refreshAllDynamicCounters();
      filterProjects(false);
    }
    return added;
  }

  function resolveCertAssetUrl(imgRef) {
    const val = String(imgRef || '').trim();
    if (!val) return '';
    if (/^(https?:\/\/|data:|\/)/i.test(val)) return val;
    return `https://raw.githubusercontent.com/${GH_USER}/${GH_PORTFOLIO_REPO}/main/public/certificates/${encodeURIComponent(val)}`;
  }

  function inferCertCategoryFromName(text) {
    const hay = String(text || '').toLowerCase();
    if (/(panitia|organisasi|hmsd|ketua|sekretaris|divisi|pemandu|lkmm|kepemimpinan|pengurus|pengabdian|mengabdi|volunt|staff|koordinator)/.test(hay)) {
      return 'Organisasi & Kepemimpinan';
    }
    return 'Akademik & Kompetisi';
  }

  function decodeBase64Utf8(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  }

  async function syncRealtimeCertificates(force = false) {
    if (!certsGrid) return 0;

    let manifest = null;
    const apiManifestUrl = `https://api.github.com/repos/${GH_USER}/${GH_PORTFOLIO_REPO}/contents/public/certificates/manifest.json`;
    const rawManifestUrl = `https://raw.githubusercontent.com/${GH_USER}/${GH_PORTFOLIO_REPO}/main/public/certificates/manifest.json?t=${Math.floor(Date.now() / 60000)}`;
    try {
      const apiObj = await fetchJsonCached('fbc-cert-manifest-api-v1', apiManifestUrl, force);
      if (apiObj && apiObj.content) {
        manifest = JSON.parse(decodeBase64Utf8(apiObj.content));
      }
    } catch {
      try {
        manifest = await fetchJsonCached('fbc-cert-manifest-v1', rawManifestUrl, force);
      } catch {
        try {
          const localRes = await fetch(`/certificates/manifest.json?t=${Date.now()}`, { cache: 'no-store' });
          if (localRes.ok) manifest = await localRes.json();
        } catch {}
      }
    }

    let repoFiles = [];
    try {
      const files = await fetchJsonCached(
        'fbc-cert-files-v1',
        `https://api.github.com/repos/${GH_USER}/${GH_PORTFOLIO_REPO}/contents/public/certificates`,
        force
      );
      if (Array.isArray(files)) repoFiles = files;
    } catch {}

    const legacySet = new Set(DEFAULT_LEGACY_CERT_FILES);
    if (manifest && Array.isArray(manifest.syncedLegacyFiles)) {
      manifest.syncedLegacyFiles.forEach((f) => legacySet.add(String(f).toLowerCase()));
    }

    const existingTitles = new Set(
      (DATA.certificates || []).map((c) => String(c.title || '').trim().toLowerCase())
    );
    const existingKeys = new Set(
      (DATA.certificates || []).map((c) => String(c.syncKey || '').toLowerCase()).filter(Boolean)
    );
    const manifestReferencedFiles = new Set();

    let nextId = (DATA.certificates || []).reduce((m, c) => Math.max(m, Number(c.id) || 0), 0) + 1;
    let added = 0;

    const addCertificateItem = (item) => {
      const titleKey = String(item.title || '').trim().toLowerCase();
      const sKey = String(item.syncKey || '').toLowerCase();
      if (!titleKey || existingTitles.has(titleKey) || (sKey && existingKeys.has(sKey))) return;

      item.id = nextId++;
      if (!item.image) {
        item.image = generateAutoCertCover(item);
      }
      DATA.certificates.unshift(item);
      existingTitles.add(titleKey);
      if (sKey) existingKeys.add(sKey);

      const cardEl = createCertCardEl(item);
      certsGrid.prepend(cardEl);
      certCards.unshift(cardEl);
      added++;
    };

    // 1. Entries explicitly listed in public/certificates/manifest.json
    if (manifest && Array.isArray(manifest.certificates)) {
      const entries = [...manifest.certificates].reverse();
      entries.forEach((entry) => {
        if (!entry || !entry.title) return;
        const rawImg = String(entry.image || '').trim();
        if (rawImg && !rawImg.includes('/')) {
          manifestReferencedFiles.add(rawImg.toLowerCase());
        }
        const rawFile = String(entry.fileUrl || entry.pdf || '').trim();
        if (rawFile && !rawFile.includes('/')) {
          manifestReferencedFiles.add(rawFile.toLowerCase());
        }

        const isPdfOnly = !rawImg && /\.pdf$/i.test(rawFile);
        const resolvedImg = rawImg ? resolveCertAssetUrl(rawImg) : '';
        const resolvedFile = rawFile ? resolveCertAssetUrl(rawFile) : '';

        addCertificateItem({
          syncKey: `manifest:${String(entry.title).toLowerCase()}`,
          title: String(entry.title).replace(/\u2014/g, '-').trim(),
          issuer: String(entry.issuer || 'Institut Teknologi Sumatera (ITERA)').replace(/\u2014/g, '-').trim(),
          year: String(entry.year || new Date().getFullYear()),
          category:
            entry.category === 'Organisasi & Kepemimpinan'
              ? 'Organisasi & Kepemimpinan'
              : 'Akademik & Kompetisi',
          image: resolvedImg,
          fileUrl: resolvedFile,
          isRealScan: Boolean(resolvedImg || isPdfOnly),
          badgeType: entry.badgeType || (resolvedImg ? 'Sertifikat Asli' : isPdfOnly ? 'Sertifikat PDF' : 'Dokumentasi'),
          description:
            String(entry.summary || entry.description || `Dokumentasi resmi ${entry.title}.`).replace(/\u2014/g, '-').trim(),
        });
      });
    }

    // 2. Direct file uploads dropped into public/certificates/ on GitHub
    const supportedFiles = repoFiles.filter((f) => {
      if (!f || f.type !== 'file') return false;
      const lower = String(f.name || '').toLowerCase();
      if (!/\.(jpg|jpeg|png|webp|pdf)$/i.test(lower)) return false;
      if (legacySet.has(lower) || manifestReferencedFiles.has(lower)) return false;
      return true;
    });

    supportedFiles.forEach((file) => {
      const name = String(file.name || '');
      const yearMatch = name.match(/(20\d{2})/);
      const year = yearMatch ? yearMatch[1] : String(new Date().getFullYear());
      const title = prettifySlug(name);
      const isPdf = /\.pdf$/i.test(name);
      const rawUrl =
        file.download_url ||
        `https://raw.githubusercontent.com/${GH_USER}/${GH_PORTFOLIO_REPO}/main/public/certificates/${encodeURIComponent(name)}`;

      addCertificateItem({
        syncKey: `file:${name.toLowerCase()}`,
        title,
        issuer: 'Dokumentasi Sertifikat Fabio Banyu Cyto',
        year,
        category: inferCertCategoryFromName(name),
        image: isPdf ? '' : rawUrl,
        fileUrl: isPdf ? rawUrl : '',
        isRealScan: true,
        badgeType: isPdf ? 'Sertifikat PDF' : 'Sertifikat Asli',
        description: isPdf
          ? `Berkas sertifikat PDF (${name}) tersinkronisasi otomatis dari repositori GitHub dengan sampul ilustrasi otomatis.`
          : `Sertifikat asli (${name}) tersinkronisasi secara real-time dari repositori GitHub.`,
      });
    });

    if (added > 0) {
      refreshAllDynamicCounters();
      updateCertificatesView(false);
    }
    return added;
  }

  let syncInFlight = false;
  let lastAutoSyncTs = 0;

  async function runRealtimeSync(force = false) {
    if (syncInFlight) return;
    syncInFlight = true;
    const syncBtns = document.querySelectorAll('.btn-sync-live');
    if (force) syncBtns.forEach((b) => b.classList.add('is-syncing'));

    try {
      const [newRepos, newCerts] = await Promise.all([
        syncRealtimeGithubRepos(force).catch(() => 0),
        syncRealtimeCertificates(force).catch(() => 0),
      ]);
      lastAutoSyncTs = Date.now();

      if (newRepos > 0 || newCerts > 0) {
        const parts = [];
        if (newRepos > 0) parts.push(`${newRepos} proyek GitHub baru`);
        if (newCerts > 0) parts.push(`${newCerts} sertifikat baru`);
        showToast(`Terbaru dimuat: ${parts.join(' & ')}`);
      } else if (force) {
        showToast('Portofolio sudah sinkron dengan data GitHub terbaru');
      }
    } finally {
      syncInFlight = false;
      syncBtns.forEach((b) => b.classList.remove('is-syncing'));
    }
  }

  document.querySelectorAll('[data-sync-now]').forEach((btn) => {
    btn.addEventListener('click', () => runRealtimeSync(true));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - lastAutoSyncTs > SYNC_CACHE_TTL_MS) {
      runRealtimeSync(false);
    }
  });

  // Trigger automatic real-time sync right after initial paint
  setTimeout(() => runRealtimeSync(false), 300);
})();
