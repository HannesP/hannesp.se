// Input, game state and rendering.
(function () {
  "use strict";

  const P = window.Physics;
  const { C } = P;
  const PREVIEW_TIME = 0.38; // seconds of trajectory shown while aiming
  const WALL = 14;           // drawn thickness of the side walls
  const TOP = 44;            // the ceiling is thicker to make room for the HUD
  const HOLE_COLORS = { o: "#6ee7ff", p: "#ff9d5c", q: "#e07bff" };
  const COLLISIONS = ["wall", "ceiling", "land", "fall"];
  const METER_TIME = 2.5;    // seconds a button shows how hard it was hit
  // Body and top edge of ordinary, target and ice tiles.
  // Cave theme: dark rock with glowing violet moss, gold crystal targets, pale ice.
  const SURFACES = { "#": ["#4a5382", "#b48cff"], T: ["#8a6a12", "#ffd84d"], "~": ["#3f8fb0", "#d8f6ff"] };
  const ROCK_DARK = "#2a2f50";
  const GLOW = ["#5fe6ff", "#c47bff", "#ff7bd5"]; // mushroom and spore colors

  // Deterministic pseudo-random number in [0, 1) for decoration that must not flicker.
  function rnd(a, b) {
    let h = Math.imul(a + 1, 374761393) + Math.imul(b + 1, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  // Colors of keys, their doors, and the doors that buttons open.
  const COLORS = { r: "#e5484d", b: "#3b9eff", R: "#e5484d", B: "#3b9eff", X: "#f08c32", Y: "#2fc7c0" };

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const viewW = C.WIDTH + WALL * 2;
  const viewH = C.HEIGHT + TOP;
  const app = document.getElementById("app"); // takes the input

  const hud = {
    level: document.getElementById("level"),
    jumps: document.getElementById("jumps"),
    par: document.getElementById("par"),
    falls: document.getElementById("falls"),
  };

  let levelIndex = 0;
  let level, blob;
  let state;        // "play" | "won"
  let jumps, falls;
  let aim = null;   // { id, startX, startY, x, y } while the button is held
  let squash = 0;   // visual only: positive is flat, negative is stretched
  let squashVel = 0;
  let wonAt = 0;
  let meters = {};  // button id -> its latest hit
  let landGlow = 0; // visual only: the blob flashes brighter after landing

  function loadLevel(i) {
    levelIndex = (i + LEVELS.length) % LEVELS.length;
    level = P.parseLevel(LEVELS[levelIndex]);
    blob = P.createBlob(level);
    state = "play";
    jumps = 0;
    falls = 0;
    aim = null;
    squash = squashVel = 0;
    landGlow = 0;
    meters = {};
    updateHud();
  }

  // A fall and a manual restart cost the same: the blob goes back to the start,
  // jumps are kept, and the attempt counts as a fall.
  function respawn() {
    falls++;
    blob = P.createBlob(level);
    aim = null;
    meters = {};
    squash = 0;
    squashVel = 5;
    updateHud();
  }

  function updateHud() {
    hud.level.textContent = `${levelIndex + 1}/${LEVELS.length}`;
    hud.jumps.textContent = jumps;
    hud.par.textContent = level.par;
    hud.falls.textContent = falls;
  }

  // ---------- input ----------

  // Pointer position in level coordinates, independent of how big the canvas is shown.
  function pointerPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * viewW - WALL,
      y: ((e.clientY - r.top) / r.height) * viewH - TOP,
    };
  }

  app.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    // A second finger or another mouse button cancels the jump.
    if (!e.isPrimary || e.button !== 0) {
      aim = null;
      return;
    }
    if (state === "won") {
      if (performance.now() - wonAt > 400) loadLevel(levelIndex + 1);
      return;
    }
    if (!blob.grounded) return;
    const p = pointerPos(e);
    aim = { id: e.pointerId, startX: p.x, startY: p.y, x: p.x, y: p.y };
    app.setPointerCapture(e.pointerId);
  });

  app.addEventListener("pointermove", (e) => {
    if (!aim || e.pointerId !== aim.id) return;
    // Pressing another mouse button during a drag arrives as a move event.
    if (e.buttons & ~1) aim = null;
    else Object.assign(aim, pointerPos(e));
  });

  app.addEventListener("pointerup", (e) => {
    if (!aim || e.pointerId !== aim.id || e.button !== 0) return;
    Object.assign(aim, pointerPos(e));
    if (P.jump(blob, aimVelocity())) {
      jumps++;
      squashVel = -7;
      updateHud();
    }
    aim = null;
  });

  app.addEventListener("pointercancel", () => (aim = null));
  app.addEventListener("contextmenu", (e) => e.preventDefault());

  function onButton(id, action) {
    document.getElementById(id).addEventListener("click", (e) => {
      action();
      e.currentTarget.blur();
    });
  }
  onButton("prev", () => loadLevel(levelIndex - 1));
  // After a win there is nothing to penalise, so restart begins the level fresh.
  onButton("restart", () => (state === "won" ? loadLevel(levelIndex) : respawn()));
  onButton("next", () => loadLevel(levelIndex + 1));
  // Not every phone browser can go full screen, so the button may stay hidden.
  document.getElementById("full").hidden = !document.documentElement.requestFullscreen;
  onButton("full", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        await screen.orientation.lock("landscape");
      }
    } catch {
      // Refused by the browser; the game works without it.
    }
  });
  window.addEventListener("blur", () => (aim = null));

  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") aim = null;
    else if (e.key === "r" || e.key === "R") loadLevel(levelIndex);
    else if (e.key === "n" || e.key === "N") loadLevel(levelIndex + 1);
    else if (e.key === "p" || e.key === "P") loadLevel(levelIndex - 1);
  });

  function aimVelocity() {
    return aim ? P.launchVelocity(aim.x - aim.startX, aim.y - aim.startY) : null;
  }

  // ---------- simulation ----------

  function tick() {
    const events = P.step(level, blob);
    // The ground may have crumbled in the middle of aiming.
    if (!blob.grounded) aim = null;
    for (const ev of events) {
      if (ev.type === "portal") {
        landGlow = 1;
      } else if (ev.type === "land") {
        squashVel = Math.min(9, ev.speed / 90);
        landGlow = Math.min(1, ev.speed / 700);
      } else if (ev.type === "button") {
        const now = performance.now();
        const old = meters[ev.id];
        // One bounce can touch a button twice; keep the harder hit on screen.
        const strength = (m) => Math.min(m.x ?? 1, m.y ?? 1);
        if (!old || now - old.at > 250 || strength(ev) >= strength(old)) {
          meters[ev.id] = { ...ev, at: now };
        }
      } else if (ev.type === "rest" && ev.onTarget) {
        state = "won";
        wonAt = performance.now();
      } else if (ev.type === "fall") {
        respawn();
        return;
      }
    }
  }

  function animateSquash(dt) {
    landGlow = Math.max(0, landGlow - dt * 2.5);
    squashVel += (-260 * squash - 14 * squashVel) * dt;
    squash += squashVel * dt;
  }

  // ---------- rendering ----------

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }

  function drawLevel(time) {
    blobLift = 0;
    const bg = ctx.createLinearGradient(0, 0, 0, C.HEIGHT);
    bg.addColorStop(0, "#14183a");
    bg.addColorStop(1, "#05060f");
    ctx.fillStyle = bg;
    ctx.fillRect(-WALL, -TOP, viewW, viewH);
    drawBackdrop();
    drawShafts();
    drawSpores(time);

    ctx.fillStyle = ROCK_DARK;
    ctx.fillRect(-WALL, -TOP, viewW, TOP);
    ctx.fillRect(-WALL, 0, WALL, C.HEIGHT);
    ctx.fillRect(C.WIDTH, 0, WALL, C.HEIGHT);
    ctx.fillStyle = "rgba(155, 109, 255, 0.35)";
    ctx.fillRect(-WALL, -2, viewW, 2);
    ctx.fillRect(-2, 0, 2, C.HEIGHT);
    ctx.fillRect(C.WIDTH, 0, 2, C.HEIGHT);

    for (let row = 0; row < C.ROWS; row++) {
      for (let col = 0; col < C.COLS; col++) {
        const t = P.tileAt(level, col, row, blob);
        const x = col * C.TILE;
        const y = row * C.TILE;
        if (t === ".") {
          const letter = level.rows[row][col];
          if (HOLE_COLORS[letter]) drawHole(letter, x, y, time);
          // Leave an outline where an opened door used to be.
          const gone = level.rows[row][col];
          if (blob.open.includes(gone)) {
            ctx.globalAlpha = 0.35;
            ctx.strokeStyle = COLORS[gone];
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 4, y + 4, C.TILE - 8, C.TILE - 8);
            ctx.globalAlpha = 1;
          }
        } else if (COLORS[t]) {
          drawDoor(t, x, y);
        } else if (t === "^") {
          drawBouncy(x, y);
        } else if (t === "%") {
          drawCrumbling(col, row, time);
        } else {
          const [body, top] = SURFACES[t] || SURFACES["#"];
          const r = rnd(col, row);
          ctx.fillStyle = body;
          ctx.fillRect(x, y, C.TILE, C.TILE);
          // Rock texture: lighter patch, dark speckles and a dim seam.
          ctx.fillStyle = `rgba(255, 255, 255, ${0.04 + r * 0.07})`;
          ctx.fillRect(x + r * 14, y + 8, 18, 14);
          ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
          ctx.fillRect(x + 6 + r * 20, y + 24 + r * 8, 4, 3);
          ctx.fillRect(x + 28 - r * 18, y + 12 + r * 10, 3, 3);
          ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, C.TILE - 1, C.TILE - 1);
          const above = P.tileAt(level, col, row - 1, blob);
          // A button above counts as open air, so the rock under it gets grass.
          const open = above === "." || !!level.buttons[above];
          if (open && !level.buttons[t]) {
            ctx.fillStyle = top;
            ctx.fillRect(x, y, C.TILE, 5);
            if (t === "#" && r < 0.2) drawShroom(x + 8 + r * 100, y, r);
          }
          if (t === "~") {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 8, y + 28);
            ctx.lineTo(x + 22, y + 14);
            ctx.moveTo(x + 22, y + 32);
            ctx.lineTo(x + 30, y + 24);
            ctx.stroke();
          }
          if (level.buttons[t]) drawButton(t, x, y);
        }
      }
    }
    drawFlags(time);
    drawKeys(time);
  }

  // Distant rock formations: static, barely lighter or darker than the background,
  // drawn behind everything so the cave feels deep without adding any motion.
  function drawBackdrop() {
    ctx.fillStyle = "#0b0f26";
    const spike = (x, base, dir, w, h) => {
      ctx.beginPath();
      ctx.moveTo(x - w / 2, base);
      ctx.lineTo(x - w * 0.12, base + dir * h);
      ctx.lineTo(x + w * 0.12, base + dir * h * 0.92);
      ctx.lineTo(x + w / 2, base);
      ctx.fill();
    };
    for (let i = 0; i < 9; i++) {
      const x = (i + 0.2 + rnd(i, 71) * 0.6) * (C.WIDTH / 9);
      spike(x, C.HEIGHT, -1, 70 + rnd(i, 72) * 80, 90 + rnd(i, 73) * 150); // stalagmites
    }
    for (let i = 0; i < 7; i++) {
      const x = (i + 0.2 + rnd(i, 74) * 0.6) * (C.WIDTH / 7);
      spike(x, 0, 1, 50 + rnd(i, 75) * 70, 60 + rnd(i, 76) * 110); // stalactites
    }
  }

  // Two faint slanted beams of light from cracks in the ceiling. Static.
  function drawShafts() {
    for (const [x, w, drift, len] of [[250, 46, 190, 0.85], [700, 60, -170, 0.75]]) {
      const bottom = C.HEIGHT * len;
      const g = ctx.createLinearGradient(0, 0, 0, bottom);
      g.addColorStop(0, "rgba(190, 175, 255, 0.07)");
      g.addColorStop(1, "rgba(190, 175, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + w, 0);
      ctx.lineTo(x + w + drift + w * 0.6, bottom);
      ctx.lineTo(x + drift - w * 0.6, bottom);
      ctx.fill();
    }
  }

  // Floating glowing dust in the background.
  function drawSpores(time) {
    for (let i = 0; i < 22; i++) {
      const x = rnd(i, 1) * C.WIDTH + Math.sin(time * 0.4 + i) * 18;
      const rise = time * (5 + rnd(i, 3) * 9);
      const y = (((rnd(i, 2) * C.HEIGHT - rise) % C.HEIGHT) + C.HEIGHT) % C.HEIGHT;
      ctx.globalAlpha = 0.25 + 0.25 * Math.sin(time * 1.5 + i * 2);
      ctx.fillStyle = GLOW[i % GLOW.length];
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + rnd(i, 4) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // 0..1: how close the blob is, so glowing things can brighten as it passes.
  function nearBlob(x, y, range = 150) {
    const d = Math.hypot(blob.x + C.BLOB_W / 2 - x, blob.y + C.BLOB_H / 2 - y);
    return Math.max(0, 1 - d / range);
  }

  // Small decorative mushroom standing on a tile at (x, y); it does not collide.
  function drawShroom(x, y, r) {
    const near = nearBlob(x, y - 6);
    const color = GLOW[Math.floor(r * 15) % GLOW.length];
    ctx.save();
    ctx.fillStyle = "#aab0d0";
    ctx.fillRect(x - 1.5, y - 8, 3, 8);
    ctx.shadowColor = color;
    ctx.shadowBlur = 12 + near * 14;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.75 + near * 0.25;
    ctx.beginPath();
    ctx.arc(x, y - 8, 7, Math.PI, 0);
    ctx.fill();
    ctx.restore();
  }

  // Bouncy tiles are big springy mushroom caps.
  function drawBouncy(x, y) {
    ctx.save();
    ctx.shadowColor = "#ff7bd5";
    ctx.shadowBlur = 10 + nearBlob(x + C.TILE / 2, y + C.TILE / 2) * 12;
    ctx.fillStyle = "#a8327d";
    roundRect(x + 1, y + 1, C.TILE - 2, C.TILE - 2, 12);
    ctx.restore();
    ctx.fillStyle = "#ff8fd0";
    for (const [dx, dy, d] of [[10, 12, 3], [28, 10, 2.5], [20, 26, 3.5], [32, 28, 2]]) {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, d, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Shakes and fades as its time runs out.
  function drawCrumbling(col, row, time) {
    const crack = blob.cracking.find((c) => c.id === `${col},${row};`);
    const wear = crack ? 1 - crack.left / C.CRUMBLE_TIME : 0;
    const x = col * C.TILE + Math.sin(time * 70 + col) * wear * 3;
    const y = row * C.TILE;
    ctx.globalAlpha = 1 - wear * 0.6;
    ctx.fillStyle = "#8a5a3b";
    ctx.fillRect(x + 1, y, C.TILE - 2, C.TILE - 1);
    ctx.fillStyle = "#c98d5f";
    ctx.fillRect(x + 1, y, C.TILE - 2, 6);
    ctx.save();
    ctx.strokeStyle = "#ffb347";
    ctx.shadowColor = "#ff8a1f";
    ctx.shadowBlur = 6 + wear * 10;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 13, y + 6);
    ctx.lineTo(x + 19, y + 17);
    ctx.lineTo(x + 12, y + 26);
    ctx.lineTo(x + 17, y + 38);
    ctx.moveTo(x + 19, y + 17);
    ctx.lineTo(x + 31, y + 25);
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // Key doors have a keyhole, button doors have bars.
  function drawDoor(t, x, y) {
    ctx.fillStyle = COLORS[t];
    ctx.fillRect(x + 1, y + 1, C.TILE - 2, C.TILE - 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    if (t === "R" || t === "B") {
      roundRect(x + 14, y + 10, 12, 12, 6);
      ctx.fillRect(x + 17, y + 19, 6, 12);
    } else {
      for (const dx of [8, 18, 28]) ctx.fillRect(x + dx, y + 5, 4, C.TILE - 10);
    }
  }

  // A cap that sticks out of the tile on the side the blob hits it from. A
  // weak hit pushes it in and it springs back; a full hit locks it in.
  const PLATE_RISE = 3; // px a plate stands above its tile at rest
  let blobLift = 0;     // px the blob is raised to stand on a plate (negative is up)
  const SINK = 0.35; // how far a plate gives under a resting blob
  const sinks = {};  // button id -> smoothed sink amount
  function buttonPress(id, done, x, y) {
    if (done) return 1;
    // Standing on the plate presses it in a little; it eases in and out.
    const on = blob.grounded && blob.x + C.BLOB_W > x && blob.x < x + C.TILE &&
      Math.abs(blob.y + C.BLOB_H - y) < 2;
    const now = performance.now();
    const last = sinks[id] || { v: 0, at: now };
    const k = Math.min(1, (now - last.at) / 70);
    sinks[id] = { v: last.v + ((on ? SINK : 0) - last.v) * k, at: now, on };
    const sink = sinks[id].v;
    const m = meters[id];
    if (!m) return sink;
    const age = (performance.now() - m.at) / 1000;
    const hit = Math.min(0.85, Math.max(0, Math.min(m.x ?? 1, m.y ?? 1)));
    if (age < 0.07) return Math.max(sink, hit * (age / 0.07));
    const t = Math.min(1, (age - 0.07) / 0.45);
    return Math.max(sink, hit * (1 - t * t * (3 - 2 * t)));
  }

  function drawButton(id, x, y) {
    const b = level.buttons[id];
    const done = blob.open.includes(b.opens);
    const color = COLORS[b.opens];
    const press = buttonPress(id, done, x, y);
    const half = C.TILE / 2;
    ctx.save();
    ctx.translate(x + half, y + half);
    // Local -y faces out of the tile, against the direction of the arrow.
    const angle = Math.atan2(Math.sign(b.y || 0), Math.sign(b.x || 0));
    ctx.rotate(angle - Math.PI / 2);
    // A full-width strip in the door's colour on top of the tile.
    // It stands PLATE_RISE px proud at rest and sinks flush when pressed.
    const w = C.TILE;
    const front = -half - PLATE_RISE * (1 - press);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-half, -half - PLATE_RISE - 2, C.TILE, C.TILE + PLATE_RISE + 2);
    ctx.clip();
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = done ? 0 : 10;
    ctx.fillStyle = color;
    ctx.fillRect(-half, front, w, 5);
    ctx.restore();
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.fillRect(-half, front, w, 1);
    if (done) {
      // Locked down: the coloured top goes dull.
      ctx.fillStyle = "rgba(10, 12, 28, 0.45)";
      ctx.fillRect(-half, front, w, 5);
    }
    ctx.restore();
    ctx.restore();
    // A blob standing on a plate that faces up rides on it.
    const standing = sinks[id] && sinks[id].on;
    if (standing && Math.abs(angle - Math.PI / 2) < 1e-6) blobLift = -PLATE_RISE * (1 - press);
  }

  // A swirling hole; its twin has the same colour.
  function drawHole(letter, x, y, time) {
    const color = HOLE_COLORS[letter];
    const cx = x + C.TILE / 2;
    const cy = y + C.TILE / 2;
    ctx.save();
    ctx.translate(cx, cy);
    const glow = 1 + nearBlob(cx, cy) * 0.6;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14 * glow;
    const bg = ctx.createRadialGradient(0, 0, 2, 0, 0, 17);
    bg.addColorStop(0, "#02030a");
    bg.addColorStop(1, "#0a0c1e");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();
    // Two arcs turning around the middle.
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (let i = 0; i < 2; i++) {
      const a = time * 2.2 + i * Math.PI;
      ctx.beginPath();
      ctx.arc(0, 0, 9, a, a + 1.6);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawKey(color, x, y) {
    ctx.save();
    ctx.shadowColor = COLORS[color];
    ctx.shadowBlur = 10;
    ctx.strokeStyle = COLORS[color];
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x - 5, y, 5, 0, Math.PI * 2);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12, y);
    ctx.moveTo(x + 7, y);
    ctx.lineTo(x + 7, y + 6);
    ctx.moveTo(x + 11, y);
    ctx.lineTo(x + 11, y + 5);
    ctx.stroke();
    ctx.restore();
  }

  function drawKeys(time) {
    for (const key of level.keys) {
      if (!blob.taken.includes(key.id)) drawKey(key.color, key.x - 2, key.y + Math.sin(time * 3) * 3);
    }
  }

  // Carried keys float above the blob.
  function drawCarried() {
    [...blob.keys].forEach((color, i) => {
      const x = blob.x + C.BLOB_W / 2 + (i - (blob.keys.length - 1) / 2) * 24;
      drawKey(color, x - 2, blob.y - 14);
    });
  }

  // After a hit, shows how close each required speed came to 100 %.
  const SHOW_METERS = false; // temporarily off; the plate's spring conveys the hit
  function drawMeters() {
    if (!SHOW_METERS) return;
    const now = performance.now();
    level.rows.forEach((line, row) => {
      [...line].forEach((ch, col) => {
        const m = meters[ch];
        if (!m || now - m.at > METER_TIME * 1000) return;
        const b = level.buttons[ch];
        const bars = [];
        if (m.x !== null) bars.push({ share: m.x, arrow: b.x > 0 ? "→" : "←" });
        if (m.y !== null) bars.push({ share: m.y, arrow: b.y > 0 ? "↓" : "↑" });
        const w = 112;
        const h = bars.length * 18 + 6;
        const x = Math.max(0, Math.min(C.WIDTH - w, (col + 0.5) * C.TILE - w / 2));
        // High enough to clear a blob standing on the button.
        const above = row * C.TILE - h - C.BLOB_H - 12;
        const y = above >= 0 ? above : (row + 1) * C.TILE + 6;
        ctx.fillStyle = "rgba(5, 6, 14, 0.85)";
        roundRect(x, y, w, h, 6);
        ctx.font = "13px system-ui, sans-serif";
        bars.forEach((bar, i) => {
          const by = y + 6 + i * 18;
          const ok = bar.share >= 1;
          ctx.fillStyle = "#fff";
          ctx.textAlign = "left";
          ctx.fillText(bar.arrow, x + 7, by + 10);
          ctx.fillStyle = "#333954";
          ctx.fillRect(x + 24, by + 2, 44, 9);
          ctx.fillStyle = ok ? "#5ee08a" : "#ffb02e";
          ctx.fillRect(x + 24, by + 2, 44 * Math.min(1, bar.share), 9);
          ctx.textAlign = "right";
          // Round down so that a near miss never reads as 100 %.
          ctx.fillText(`${Math.floor(bar.share * 100)}%`, x + w - 6, by + 11);
        });
      });
    });
  }

  // One flag in the middle of each horizontal run of target tiles.
  function drawFlags(time) {
    level.rows.forEach((line, row) => {
      for (const run of line.matchAll(/T+/g)) {
        const x = (run.index + run[0].length / 2) * C.TILE;
        const y = row * C.TILE;
        const wave = Math.sin(time * 4) * 3;
        ctx.strokeStyle = "#e8e8f0";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - 38);
        ctx.stroke();
        ctx.fillStyle = "#ff5d73";
        ctx.beginPath();
        ctx.moveTo(x, y - 38);
        ctx.lineTo(x + 20, y - 32 + wave);
        ctx.lineTo(x, y - 25);
        ctx.fill();
      }
    });
  }

  function drawAim() {
    if (!aim) return;
    drawPreview(blob, aim.x - aim.startX, aim.y - aim.startY);
  }

  // Dots along the start of the jump that a drag of (dx, dy) would make.
  function drawPreview(from, dx, dy) {
    const v = P.launchVelocity(dx, dy);
    if (!v) return;
    // The color of the dots shows the power.
    const power = Math.min(Math.hypot(dx, dy), C.MAX_DRAG) / C.MAX_DRAG;
    const color = `hsl(${110 - 110 * power}, 90%, 62%)`;

    // Preview the start of the path with the same physics as the real jump.
    const ghost = { ...from };
    P.jump(ghost, v);
    const steps = Math.round(PREVIEW_TIME / C.STEP);
    const alpha = ctx.globalAlpha;
    ctx.fillStyle = color;
    for (let i = 1; i <= steps; i++) {
      // The preview ends at the first collision.
      if (P.step(level, ghost).some((ev) => COLLISIONS.includes(ev.type))) break;
      if (i % 8 === 0) {
        ctx.globalAlpha = alpha * (1 - (i / steps) * 0.8);
        ctx.beginPath();
        ctx.arc(ghost.x + C.BLOB_W / 2, ghost.y + C.BLOB_H / 2, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = alpha;
  }

  // ---------- how to jump ----------

  // A captioned loop on the first level: press, drag back, release. It uses the
  // real physics, so the jump it shows is one the player can make.
  const DEMO = { x: 528, y: 120, dx: -95, dy: 120 }; // where to press, how far to drag
  const touch = window.matchMedia("(pointer: coarse)").matches;
  let demoStart = null; // when the current run of the loop began
  let demoPath = null;  // blob positions of the demonstrated jump, one per step

  function demoJump() {
    const b = P.createBlob(level);
    P.jump(b, P.launchVelocity(DEMO.dx, DEMO.dy));
    const path = [];
    while (!b.grounded && path.length * C.STEP < 3) {
      P.step(level, b);
      path.push({ x: b.x, y: b.y });
    }
    return path;
  }

  const ease = (t) => {
    const u = Math.max(0, Math.min(1, t));
    return u * u * (3 - 2 * u);
  };

  function drawDemo(time) {
    // It makes way as soon as the player tries, and is done after the first jump.
    if (levelIndex !== 0 || jumps || aim || state !== "play") {
      demoStart = null;
      return;
    }
    demoStart ??= time;
    demoPath ??= demoJump();

    // Seconds: press at 0.6, drag until 1.8, release at 2.3, then the jump.
    const t = (time - demoStart) % 4;
    const held = t >= 0.6 && t < 2.3;
    const pull = ease((t - 0.8) / 1);
    // The pointer stays where it let go while the jump plays.
    const x = DEMO.x + DEMO.dx * pull;
    const y = DEMO.y + DEMO.dy * pull;
    const fade = Math.min(ease(t / 0.3), ease((4 - t) / 0.4));

    ctx.save();
    ctx.globalAlpha = fade;

    if (held) {
      // Where the press began, and the line stretched from it.
      ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(DEMO.x, DEMO.y, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(DEMO.x, DEMO.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);
      drawPreview(blob, x - DEMO.x, y - DEMO.y);
    }

    // A ring spreads on the press and again on the release.
    for (const at of [0.6, 2.3]) {
      const u = (t - at) / 0.4;
      if (u < 0 || u > 1) continue;
      const px = at < 1 ? DEMO.x : x;
      const py = at < 1 ? DEMO.y : y;
      ctx.strokeStyle = `rgba(255, 216, 77, ${1 - u})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px, py, 8 + u * 24, 0, Math.PI * 2);
      ctx.stroke();
    }

    // A see-through blob makes the jump.
    if (t >= 2.3) {
      const i = Math.min(demoPath.length - 1, Math.floor((t - 2.3) / C.STEP));
      const p = demoPath[i];
      ctx.globalAlpha = fade * 0.45;
      ctx.fillStyle = "#5ee08a";
      roundRect(p.x, p.y, C.BLOB_W, C.BLOB_H, [C.BLOB_W / 2, C.BLOB_W / 2, 7, 7]);
      ctx.globalAlpha = fade;
    }

    // One short caption for each step, the same for a mouse and a finger.
    ctx.fillStyle = "#fff";
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(t < 0.8 ? "Press" : t < 2.3 ? "Drag back" : "Release", DEMO.x, DEMO.y - 40);

    if (touch) drawFingertip(x, y, held);
    else drawMouse(x, y, held);
    ctx.restore();
  }

  function drawFingertip(x, y, held) {
    ctx.fillStyle = held ? "rgba(255, 216, 77, 0.85)" : "rgba(255, 255, 255, 0.45)";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, held ? 13 : 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // A pointer arrow, and beside it a mouse whose left button lights up when held.
  function drawMouse(x, y, held) {
    ctx.lineJoin = "round";
    ctx.lineWidth = 2;

    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#05060c";
    ctx.beginPath();
    const arrow = [[0, 0], [0, 22], [5.5, 17], [9, 25], [13, 23], [9.5, 15.5], [16, 15]];
    for (const [ax, ay] of arrow) ctx.lineTo(x + ax, y + ay);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const mx = x + 30;
    const my = y - 4;
    ctx.fillStyle = "rgba(5, 6, 14, 0.8)";
    roundRect(mx, my, 34, 50, 17);
    ctx.fillStyle = held ? "#ffd84d" : "rgba(255, 255, 255, 0.12)";
    roundRect(mx, my, 17, 22, [17, 0, 0, 0]);
    ctx.strokeStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(mx, my, 34, 50, 17);
    ctx.moveTo(mx, my + 22);
    ctx.lineTo(mx + 34, my + 22);
    ctx.moveTo(mx + 17, my);
    ctx.lineTo(mx + 17, my + 22);
    ctx.stroke();
  }

  function drawBlob(time) {
    let s = squash;
    const v = aimVelocity();
    if (v) s += (Math.hypot(v.vx, v.vy) / C.MAX_SPEED) * 0.35; // crouch while aiming
    if (!blob.grounded && !blob.sliding) s -= Math.min(0.2, Math.abs(blob.vy) / 4000);
    s = Math.max(-0.35, Math.min(0.5, s));

    const w = C.BLOB_W * (1 + s * 0.6);
    const h = C.BLOB_H * (1 - s * 0.6);
    const cx = blob.x + C.BLOB_W / 2;
    const base = blob.y + C.BLOB_H + blobLift;

    ctx.save();
    ctx.shadowColor = "#5ee08a";
    ctx.shadowBlur = 22 + landGlow * 22;
    ctx.fillStyle = "#5ee08a";
    roundRect(cx - w / 2, base - h, w, h, [w / 2, w / 2, 7, 7]);
    ctx.restore();
    // Jelly highlight.
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    roundRect(cx - w * 0.3, base - h * 0.9, w * 0.22, h * 0.14, 4);

    // Eyes look where the blob is about to go, or where it is going.
    const dir = v || blob;
    const speed = Math.hypot(dir.vx, dir.vy) || 1;
    const lookX = (dir.vx / speed) * 2;
    const lookY = (dir.vy / speed) * 2;
    const blink = blob.grounded && !aim && time % 3.7 < 0.12;
    for (const side of [-1, 1]) {
      const ex = cx + side * w * 0.2;
      const ey = base - h * 0.58;
      ctx.fillStyle = "#fff";
      roundRect(ex - 4, ey - (blink ? 0.75 : 4), 8, blink ? 1.5 : 8, 4);
      if (!blink) {
        ctx.fillStyle = "#10203a";
        roundRect(ex - 2 + lookX, ey - 2 + lookY, 4, 4, 2);
      }
    }
  }

  // The cave is dim except around the blob, which lights its surroundings.
  function drawLight() {
    const cx = blob.x + C.BLOB_W / 2;
    const cy = blob.y + C.BLOB_H / 2;
    const dark = ctx.createRadialGradient(cx, cy, 60, cx, cy, 420);
    dark.addColorStop(0, "rgba(4, 5, 14, 0)");
    dark.addColorStop(1, "rgba(4, 5, 14, 0.5)");
    ctx.fillStyle = dark;
    ctx.fillRect(-WALL, -TOP, viewW, viewH);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
    glow.addColorStop(0, "rgba(94, 224, 138, 0.16)");
    glow.addColorStop(1, "rgba(94, 224, 138, 0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 120, cy - 120, 240, 240);
    ctx.globalCompositeOperation = "source-over";
  }

  function drawWin() {
    if (state !== "won") return;
    ctx.fillStyle = "rgba(5, 6, 14, 0.65)";
    ctx.fillRect(-WALL, 0, viewW, C.HEIGHT);
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffd84d";
    ctx.font = "bold 48px system-ui, sans-serif";
    const last = levelIndex === LEVELS.length - 1;
    ctx.fillText(last ? "All levels cleared!" : "Landed!", C.WIDTH / 2, C.HEIGHT / 2 - 20);
    ctx.fillStyle = "#fff";
    ctx.font = "20px system-ui, sans-serif";
    const diff = jumps - level.par;
    const verdict = diff < 0 ? `${-diff} under par!` : diff > 0 ? `${diff} over par` : "On par!";
    ctx.fillText(`Jumps: ${jumps}   Par: ${level.par}   ${verdict}   Falls: ${falls}`, C.WIDTH / 2, C.HEIGHT / 2 + 24);
    ctx.fillText(last ? "Tap to play again" : "Tap for the next level", C.WIDTH / 2, C.HEIGHT / 2 + 58);
  }

  // Match the canvas resolution to the screen so it stays sharp.
  function resize() {
    const scale = (canvas.clientWidth / viewW) * (window.devicePixelRatio || 1);
    const w = Math.round(viewW * scale);
    const h = Math.round(viewH * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(w / viewW, 0, 0, h / viewH, (WALL * w) / viewW, (TOP * h) / viewH);
  }

  let last = null;
  let pending = 0;

  function frame(now) {
    // Cap the gap so a background tab does not fast-forward the game.
    const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
    last = now;
    pending += dt;
    while (pending >= C.STEP) {
      if (state === "play") tick();
      pending -= C.STEP;
    }
    animateSquash(dt);

    const time = now / 1000;
    resize();
    drawLevel(time);
    drawBlob(time);
    drawCarried();
    drawLight();
    drawMeters();
    drawAim();
    drawDemo(time);
    drawWin();
    requestAnimationFrame(frame);
  }

  loadLevel(0);
  requestAnimationFrame(frame);
})();
