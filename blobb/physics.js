// Continuous physics on top of a grid level. No DOM access, so it also runs in Node.
(function (root) {
  "use strict";

  const C = {
    TILE: 40,
    COLS: 24,
    ROWS: 11,           // 24 x 11 matches a phone held sideways
    BLOB_W: 28,
    BLOB_H: 24,
    GRAVITY: 1400,      // px/s²
    MAX_SPEED: 780,     // px/s
    MAX_DRAG: 160,      // px of mouse drag that gives MAX_SPEED
    MIN_DRAG: 10,       // shorter drags are cancelled
    AIM_SIGN: -1,       // -1: pull back like a slingshot, 1: drag toward the jump
    WALL_BOUNCE: 0.55,  // fraction of speed kept when hitting a side
    CEIL_BOUNCE: 0.3,   // fraction of speed kept when hitting from below
    SLIDE_FULL_ANGLE: 20, // landings this flat (degrees) or flatter slide the most
    SLIDE_MAX_ANGLE: 45,  // landings this steep or steeper stick
    SLIDE_KEEP: 0.8,      // fraction of sideways speed kept by the flattest landings
    SLIDE_FRICTION: 1500, // px/s², how quickly a slide slows down
    MIN_SLIDE: 20,        // px/s, slower slides stop at once
    KEY_RADIUS: 11,     // px, how close the blob must come to grab a key
    BOUNCE: 0.92,       // fraction of speed kept when hitting a bouncy tile
    MIN_BOUNCE: 180,    // px/s, softer rebounds off a bouncy floor settle instead
    ICE_KEEP: 0.9,      // fraction of sideways speed kept when landing on ice
    ICE_FRICTION: 300,  // px/s², how quickly a slide on ice slows down
    CRUMBLE_TIME: 1.5,  // seconds from first standing on a tile until it breaks
    STEP: 1 / 240,      // fixed simulation step in seconds
  };
  C.WIDTH = C.COLS * C.TILE;
  C.HEIGHT = C.ROWS * C.TILE;

  const EPS = 1e-6;

  const KEY_DOORS = "RB";    // opened by touching them while holding the key 'r' or 'b'
  const BUTTON_DOORS = "XY"; // opened by buttons
  const DOORS = KEY_DOORS + BUTTON_DOORS;
  const ICE = "~";
  const BOUNCY = "^";
  const CRUMBLE = "%";
  const HOLES = "opq";       // each letter appears twice: a hole and its partner
  const PLAIN = "#T" + ICE + BOUNCY + CRUMBLE; // solid tiles besides doors and buttons

  // Level legend: '#' platform, 'T' target platform, 'S' start, '.' air,
  // 'r' 'b' keys, 'R' 'B' their doors, '1'-'9' buttons, 'X' 'Y' button doors,
  // '~' ice, '^' bouncy, '%' crumbling, 'o' 'p' 'q' holes. A letter must appear
  // exactly twice: a blob entering one comes out of the other at the same speed.
  // Each button needs an entry such as { opens: "X", x: 300, y: 500 }: the
  // impact speed in px/s it takes. x > 0 means moving right, y > 0 moving down.
  // An axis that is left out does not matter.
  function parseLevel(def) {
    const rows = def.map;
    if (rows.length !== C.ROWS || rows.some((r) => r.length !== C.COLS)) {
      throw new Error(`Level "${def.name}" must be ${C.COLS}x${C.ROWS}`);
    }
    let start = null;
    rows.forEach((row, r) => {
      const c = row.indexOf("S");
      if (c >= 0) {
        // The blob stands on the bottom edge of the start cell.
        start = {
          x: (c + 0.5) * C.TILE - C.BLOB_W / 2,
          y: (r + 1) * C.TILE - C.BLOB_H,
        };
      }
    });
    if (!start) throw new Error(`Level "${def.name}" has no start`);
    const keys = [];
    const buttons = {};
    const holes = {}; // letter -> [{ col, row, id }, ...]
    rows.forEach((line, r) => {
      [...line].forEach((ch, c) => {
        if (HOLES.includes(ch)) {
          (holes[ch] = holes[ch] || []).push({ col: c, row: r, id: cellId(c, r) });
        } else if (ch === "r" || ch === "b") {
          keys.push({
            id: `${c},${r};`, color: ch,
            x: (c + 0.5) * C.TILE, y: (r + 0.5) * C.TILE,
          });
        } else if (ch >= "1" && ch <= "9") {
          const b = def.buttons && def.buttons[ch];
          if (!b || !BUTTON_DOORS.includes(b.opens) || !(b.x || b.y)) {
            throw new Error(`Level "${def.name}": button ${ch} is not set up`);
          }
          buttons[ch] = b;
        }
      });
    });
    for (const [ch, ends] of Object.entries(holes)) {
      if (ends.length !== 2) throw new Error(`Level "${def.name}": hole '${ch}' needs exactly two ends`);
    }
    return { name: def.name, par: def.par, hint: def.hint, rows, start, keys, buttons, holes };
  }

  const cellId = (col, row) => `${col},${row};`;

  // Solid tile at a grid cell, or '.'. Pass the blob to leave out the doors it
  // has opened and the tiles it has broken. Sides and ceiling are solid, below
  // the level is open.
  function tileAt(level, col, row, blob) {
    if (col < 0 || col >= C.COLS || row < 0) return "#";
    if (row >= C.ROWS) return ".";
    const t = level.rows[row][col];
    if (DOORS.includes(t)) return blob && blob.open.includes(t) ? "." : t;
    if (t === CRUMBLE && blob && blob.broken.includes(cellId(col, row))) return ".";
    return PLAIN.includes(t) || (t >= "1" && t <= "9") ? t : ".";
  }

  // Solid cells overlapped by a box. Merely touching an edge does not count.
  function solidCells(level, blob, x = blob.x, y = blob.y) {
    const w = C.BLOB_W;
    const h = C.BLOB_H;
    const cells = [];
    const c0 = Math.floor((x + EPS) / C.TILE);
    const c1 = Math.floor((x + w - EPS) / C.TILE);
    const r0 = Math.floor((y + EPS) / C.TILE);
    const r1 = Math.floor((y + h - EPS) / C.TILE);
    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        if (tileAt(level, col, row, blob) !== ".") cells.push({ col, row });
      }
    }
    return cells;
  }

  // (x, y) is the top-left corner of the blob's hitbox.
  function createBlob(level) {
    return {
      x: level.start.x, y: level.start.y, vx: 0, vy: 0,
      grounded: true, // at rest and ready to jump
      sliding: false,
      // Strings, so that copying a blob also copies its progress.
      keys: "",  // colors of the keys being carried
      taken: "", // ids of the keys picked up
      open: "",  // doors that have been opened
      cracking: [], // crumbling tiles on their way out: { id, left } in seconds
      broken: "",   // ids of crumbled tiles
      hole: "",     // id of the hole the blob just came out of, until it leaves it
    };
  }

  // Turns a mouse drag into a launch velocity, or null if it is not a valid jump.
  function launchVelocity(dx, dy) {
    const len = Math.hypot(dx, dy);
    if (len < C.MIN_DRAG) return null;
    const speed = (Math.min(len, C.MAX_DRAG) / C.MAX_DRAG) * C.MAX_SPEED;
    const vx = (C.AIM_SIGN * dx * speed) / len;
    const vy = (C.AIM_SIGN * dy * speed) / len;
    // The blob is standing on something, so it has to go upward.
    return vy < -1 ? { vx, vy } : null;
  }

  function jump(blob, v) {
    if (!blob.grounded || !v) return false;
    blob.vx = v.vx;
    blob.vy = v.vy;
    blob.grounded = false;
    return true;
  }

  // Sideways speed left after touching down. The flatter the impact, the more is
  // kept, fading smoothly to nothing at SLIDE_MAX_ANGLE.
  function slideSpeed(vx, vy) {
    const angle = (Math.atan2(vy, Math.abs(vx)) * 180) / Math.PI;
    const flatness = (C.SLIDE_MAX_ANGLE - angle) / (C.SLIDE_MAX_ANGLE - C.SLIDE_FULL_ANGLE);
    return vx * C.SLIDE_KEEP * Math.max(0, Math.min(1, flatness));
  }

  // Reacts to the blob running into tiles at the given velocity.
  // axis is "x" for a side hit and "y" for a hit on a floor or ceiling. A button
  // only reacts on the face its plate is on, so the axis has to be one it asks for.
  function touch(level, blob, cells, impact, events, axis) {
    for (const { col, row } of cells) {
      const t = tileAt(level, col, row, blob);
      const key = t.toLowerCase();
      if (KEY_DOORS.includes(t) && blob.keys.includes(key)) {
        blob.keys = blob.keys.replaceAll(key, "");
        blob.open += t;
        events.push({ type: "unlock", door: t });
      }
      const button = level.buttons[t];
      const along = axis === "x" ? impact.vx : impact.vy;
      if (button && !blob.open.includes(button.opens) && button[axis] && along * button[axis] > 0) {
        // How much of the required speed was reached on each axis; 1 is enough.
        const share = (need, v) => (need ? Math.max(0, v / need) : null);
        const x = share(button.x, impact.vx);
        const y = share(button.y, impact.vy);
        const pressed = (x === null || x >= 1) && (y === null || y >= 1);
        if (pressed) blob.open += button.opens;
        events.push({ type: "button", id: t, x, y, pressed });
      }
    }
  }

  function collectKeys(level, blob, events) {
    for (const key of level.keys) {
      if (blob.taken.includes(key.id)) continue;
      const dx = key.x - Math.max(blob.x, Math.min(key.x, blob.x + C.BLOB_W));
      const dy = key.y - Math.max(blob.y, Math.min(key.y, blob.y + C.BLOB_H));
      if (Math.hypot(dx, dy) > C.KEY_RADIUS) continue;
      blob.taken += key.id;
      blob.keys += key.color;
      events.push({ type: "key", color: key.color });
    }
  }

  // Starts the clock on any crumbling tile the blob is standing on.
  function stepOn(level, blob) {
    for (const { col, row } of solidCells(level, blob, blob.x, blob.y + 1)) {
      const id = cellId(col, row);
      if (tileAt(level, col, row, blob) !== CRUMBLE) continue;
      if (blob.cracking.some((c) => c.id === id)) continue;
      blob.cracking = [...blob.cracking, { id, left: C.CRUMBLE_TIME }];
    }
  }

  function crumble(blob, dt, events) {
    if (!blob.cracking.length) return;
    // New objects every time, so that copies of the blob stay independent.
    const next = blob.cracking.map((c) => ({ id: c.id, left: c.left - dt }));
    for (const c of next) {
      if (c.left > 0) continue;
      blob.broken += c.id;
      events.push({ type: "break" });
    }
    blob.cracking = next.filter((c) => c.left > 0);
  }

  // Sends the blob through a hole it is in the middle of, keeping its velocity.
  // The hole it comes out of is ignored until the blob has moved out of it.
  function enterHoles(level, blob, events) {
    const col = Math.floor((blob.x + C.BLOB_W / 2) / C.TILE);
    const row = Math.floor((blob.y + C.BLOB_H / 2) / C.TILE);
    const id = cellId(col, row);
    if (blob.hole && blob.hole !== id) blob.hole = "";
    const letter = level.rows[row] && level.rows[row][col];
    if (!letter || !HOLES.includes(letter) || id === blob.hole) return;
    const out = level.holes[letter].find((h) => h.id !== id);
    blob.x = (out.col + 0.5) * C.TILE - C.BLOB_W / 2;
    blob.y = (out.row + 0.5) * C.TILE - C.BLOB_H / 2;
    blob.hole = out.id;
    blob.grounded = false;
    blob.sliding = false;
    events.push({ type: "portal" });
  }

  const supported = (level, blob) => solidCells(level, blob, blob.x, blob.y + 1).length > 0;

  // Stops the blob where it is, on top of the given tile row.
  function rest(level, blob, row) {
    blob.vx = 0;
    blob.vy = 0;
    blob.sliding = false;
    blob.grounded = true;
    return { type: "rest", onTarget: surfaceAt(level, blob, row) === "T" };
  }

  // How much speed survives a hit on these cells.
  function restitution(level, blob, cells, normal) {
    const springy = cells.some((c) => tileAt(level, c.col, c.row, blob) === BOUNCY);
    return springy ? C.BOUNCE : normal;
  }

  // Moves sideways and bounces off anything in the way.
  function moveSideways(level, blob, moveX, events, impact) {
    blob.x += moveX;
    const hits = solidCells(level, blob);
    if (!hits.length) return;
    const cols = hits.map((h) => h.col);
    blob.x = moveX > 0
      ? Math.min(...cols) * C.TILE - C.BLOB_W
      : (Math.max(...cols) + 1) * C.TILE;
    events.push({ type: "wall", speed: Math.abs(blob.vx) });
    blob.vx = -blob.vx * restitution(level, blob, hits, C.WALL_BOUNCE);
    touch(level, blob, hits, impact, events, "x");
  }

  function slide(level, blob, dt, events) {
    // Constant deceleration, ending exactly where the speed reaches zero.
    const speed = Math.abs(blob.vx);
    const dir = Math.sign(blob.vx);
    const row = Math.round((blob.y + C.BLOB_H) / C.TILE);
    const friction = surfaceAt(level, blob, row) === ICE ? C.ICE_FRICTION : C.SLIDE_FRICTION;
    const t = Math.min(dt, speed / friction);
    const move = dir * (speed * t - 0.5 * friction * t * t);
    blob.vx = dir * Math.max(0, speed - friction * dt);
    moveSideways(level, blob, move, events, { vx: dir * speed, vy: 0 });
    collectKeys(level, blob, events);

    // Slid off the edge: carry on through the air.
    if (!supported(level, blob)) {
      blob.sliding = false;
      events.push({ type: "drop" });
      return;
    }
    stepOn(level, blob);
    if (blob.vx === 0) events.push(rest(level, blob, row));
  }

  // The blob has just come down on top of a row of tiles.
  function land(level, blob, row, impact, events) {
    // A door that just opened may have been the only thing underneath.
    if (!supported(level, blob)) return;
    const surface = surfaceAt(level, blob, row);
    const rebound = impact.vy * C.BOUNCE;
    if (surface === BOUNCY && rebound >= C.MIN_BOUNCE) {
      blob.vy = -rebound;
      events.push({ type: "bounce" });
      return;
    }
    blob.vy = 0;
    blob.vx = surface === ICE ? blob.vx * C.ICE_KEEP : slideSpeed(blob.vx, impact.vy);
    stepOn(level, blob);
    if (Math.abs(blob.vx) < C.MIN_SLIDE) events.push(rest(level, blob, row));
    else blob.sliding = true;
  }

  // Advances the blob by one step and returns what happened.
  function step(level, blob, dt = C.STEP) {
    const events = [];
    crumble(blob, dt, events);
    if (blob.grounded) {
      // The ground can give way under a resting blob.
      if (!blob.cracking.length && !events.length) return events;
      if (supported(level, blob)) return events;
      blob.grounded = false;
      events.push({ type: "drop" });
    }
    if (blob.sliding) {
      slide(level, blob, dt, events);
      return events;
    }

    // Exact constant-acceleration motion, so the path is a true parabola.
    const moveX = blob.vx * dt;
    const moveY = blob.vy * dt + 0.5 * C.GRAVITY * dt * dt;
    blob.vy += C.GRAVITY * dt;

    // Resolve one axis at a time.
    const impact = { vx: blob.vx, vy: blob.vy };
    moveSideways(level, blob, moveX, events, impact);

    blob.y += moveY;
    const hits = solidCells(level, blob);
    if (hits.length) {
      const rows = hits.map((h) => h.row);
      if (moveY > 0) {
        const row = Math.min(...rows);
        blob.y = row * C.TILE - C.BLOB_H;
        events.push({ type: "land", speed: blob.vy });
        touch(level, blob, hits, impact, events, "y");
        land(level, blob, row, impact, events);
      } else {
        blob.y = (Math.max(...rows) + 1) * C.TILE;
        events.push({ type: "ceiling", speed: Math.abs(blob.vy) });
        blob.vy = -blob.vy * restitution(level, blob, hits, C.CEIL_BOUNCE);
        touch(level, blob, hits, impact, events, "y");
      }
    }

    collectKeys(level, blob, events);
    enterHoles(level, blob, events);
    if (blob.y > C.HEIGHT) events.push({ type: "fall" });
    return events;
  }

  // What the blob stands on: the tile under its middle decides. If the middle
  // hangs over air, whatever an edge is resting on decides.
  function surfaceAt(level, blob, row) {
    const under = (x) => tileAt(level, Math.floor(x / C.TILE), row, blob);
    const xs = [blob.x + C.BLOB_W / 2, blob.x + EPS, blob.x + C.BLOB_W - EPS];
    return xs.map(under).find((t) => t !== ".") || ".";
  }

  const api = { C, parseLevel, tileAt, createBlob, launchVelocity, jump, step };
  if (typeof module !== "undefined") module.exports = api;
  else root.Physics = api;
})(this);
