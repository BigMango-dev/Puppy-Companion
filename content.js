/**
 * Puppy Companion — Unified Content Script (Chrome Extension & Desktop Overlay)
 * ---------------------------------------------------------------------------
 * Features:
 *  - Shadow DOM isolation & 100% Trusted Types compliance (DOM/SVG node builders, zero innerHTML)
 *  - 17 unique breeds across Dogs, Cats, Monkeys & Elephants with independent SVG anatomy
 *  - Marvel & DC Superhero / Villain outfits with special power animations & Assemble Mode
 *  - Deterministic physics engine for fetch ball (gravity, bounce, friction, chase & return)
 *  - Treats, happiness tracking, daily treats, speech bubbles, visitors (cat/gecko)
 *  - Wall-clock reliable Pomodoro timer + 10:00 / 15:00 snack & hydration break nudges
 *  - Photo Booth PNG export, Hide/Show All button, double-click peek/hide
 *  - Multi-pet / Friend companion controls & cross-tab localStorage sync
 *  - Desktop app click-through hook (pointer-events isolation + optional electronAPI bridge)
 *  - Exposes window.__PUPPY_COMPANION__ test hooks for Playwright / debugging
 */

(() => {
  "use strict";

  if (window.__PUPPY_COMPANION_LOADED__) {
    return;
  }
  window.__PUPPY_COMPANION_LOADED__ = true;

  // =========================================================================
  // 1. CONSTANTS, STORAGE & CONFIG
  // =========================================================================
  const STORAGE_KEY = "puppy_companion_state_v2";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const DEFAULT_STATE = {
    name: "Buddy",
    breed: "golden_retriever",
    hero: "none",
    happiness: 85,
    dailyTreats: 0,
    lastTreatDate: new Date().toISOString().slice(0, 10),
    hidden: false,
    dockOpen: false,
    soundEnabled: true,
    snackReminders: true,
    lastSnackSlot: "",
    friends: [], // array of { id, breed, hero }
    pomodoro: {
      active: false,
      mode: "focus", // "focus" | "break"
      endTime: 0,
      focusMinutes: 25,
      breakMinutes: 5
    },
    position: {
      x: Math.max(80, Math.min(window.innerWidth - 160, window.innerWidth - 220))
    }
  };

  // =========================================================================
  // 2. SPECIES & 17 BREEDS ANATOMY REGISTRY
  // =========================================================================
  const BREED_ALIASES = {
    golden: "golden_retriever",
    "golden retriever": "golden_retriever",
    corgi: "corgi",
    shiba: "shiba_inu",
    "shiba inu": "shiba_inu",
    husky: "husky",
    pomeranian: "pomeranian",
    beagle: "beagle",
    dalmatian: "dalmatian",
    frenchie: "french_bulldog",
    "french bulldog": "french_bulldog",
    poodle: "poodle",
    "german shepherd": "german_shepherd",
    gsd: "german_shepherd",
    dachshund: "dachshund",
    "british shorthair": "british_shorthair",
    bsh: "british_shorthair",
    munchkin: "munchkin",
    siamese: "siamese",
    tabby: "tabby_cat",
    "tabby cat": "tabby_cat",
    monkey: "monkey",
    elephant: "elephant"
  };

  const BREEDS = {
    // --- DOGS (11) ---
    golden_retriever: {
      id: "golden_retriever",
      label: "Golden Retriever",
      species: "dog",
      fur: "#E8B96A",
      furDark: "#C99342",
      belly: "#F9E5BA",
      earInner: "#D49B54",
      nose: "#2E2522",
      earType: "floppy",
      tailType: "fluffy",
      bodyScale: { w: 1.0, h: 1.0, legH: 1.0 },
      pattern: "none"
    },
    corgi: {
      id: "corgi",
      label: "Pembroke Corgi",
      species: "dog",
      fur: "#E48D3C",
      furDark: "#BE6B22",
      belly: "#FFFFFF",
      earInner: "#F5B7B1",
      nose: "#262220",
      earType: "pointy_big",
      tailType: "stubby",
      bodyScale: { w: 1.12, h: 0.92, legH: 0.72 },
      pattern: "saddle_white"
    },
    shiba_inu: {
      id: "shiba_inu",
      label: "Shiba Inu",
      species: "dog",
      fur: "#DF8B3B",
      furDark: "#B96923",
      belly: "#FFF5E4",
      earInner: "#F3C3B0",
      nose: "#222020",
      earType: "pointy",
      tailType: "curled",
      bodyScale: { w: 0.96, h: 0.98, legH: 0.98 },
      pattern: "shiba_cheeks"
    },
    husky: {
      id: "husky",
      label: "Siberian Husky",
      species: "dog",
      fur: "#7A8794",
      furDark: "#4B5563",
      belly: "#F8FAFC",
      earInner: "#E2B4B4",
      nose: "#1F2937",
      eyeColor: "#38BDF8",
      earType: "pointy",
      tailType: "fluffy",
      bodyScale: { w: 1.02, h: 1.04, legH: 1.05 },
      pattern: "husky_mask"
    },
    pomeranian: {
      id: "pomeranian",
      label: "Pomeranian",
      species: "dog",
      fur: "#F3A953",
      furDark: "#D68227",
      belly: "#FFF3DC",
      earInner: "#F2B8A2",
      nose: "#2B211E",
      earType: "pointy_small",
      tailType: "fluffy_puff",
      bodyScale: { w: 0.86, h: 0.86, legH: 0.8 },
      pattern: "ruff"
    },
    beagle: {
      id: "beagle",
      label: "Beagle",
      species: "dog",
      fur: "#C68642",
      furDark: "#3B2F2F",
      belly: "#FFFFFF",
      earInner: "#8D5524",
      nose: "#1F1B1A",
      earType: "floppy_long",
      tailType: "straight",
      bodyScale: { w: 0.98, h: 0.94, legH: 0.9 },
      pattern: "tricolor"
    },
    dalmatian: {
      id: "dalmatian",
      label: "Dalmatian",
      species: "dog",
      fur: "#F8FAFC",
      furDark: "#1E293B",
      belly: "#FFFFFF",
      earInner: "#CBD5E1",
      nose: "#111827",
      earType: "floppy",
      tailType: "straight",
      bodyScale: { w: 1.02, h: 1.02, legH: 1.05 },
      pattern: "spots"
    },
    french_bulldog: {
      id: "french_bulldog",
      label: "French Bulldog",
      species: "dog",
      fur: "#D6C5B3",
      furDark: "#3F3A36",
      belly: "#EFE6DC",
      earInner: "#E8B7B0",
      nose: "#1F1D1C",
      earType: "bat",
      tailType: "stubby",
      bodyScale: { w: 0.94, h: 0.88, legH: 0.82 },
      pattern: "frenchie_mask"
    },
    poodle: {
      id: "poodle",
      label: "Toy Poodle",
      species: "dog",
      fur: "#B96C42",
      furDark: "#8F4D2B",
      belly: "#D78F64",
      earInner: "#A05834",
      nose: "#241914",
      earType: "floppy_fluffy",
      tailType: "pom",
      bodyScale: { w: 0.9, h: 0.92, legH: 0.95 },
      pattern: "curly"
    },
    german_shepherd: {
      id: "german_shepherd",
      label: "German Shepherd",
      species: "dog",
      fur: "#C78D46",
      furDark: "#2D2724",
      belly: "#E6BC82",
      earInner: "#D9A88F",
      nose: "#171514",
      earType: "pointy_big",
      tailType: "fluffy",
      bodyScale: { w: 1.06, h: 1.06, legH: 1.06 },
      pattern: "gsd_saddle"
    },
    dachshund: {
      id: "dachshund",
      label: "Dachshund",
      species: "dog",
      fur: "#6E3B26",
      furDark: "#4B2415",
      belly: "#C68642",
      earInner: "#572B19",
      nose: "#1C120E",
      earType: "floppy_long",
      tailType: "straight",
      bodyScale: { w: 1.24, h: 0.84, legH: 0.65 },
      pattern: "tan_points"
    },

    // --- CATS (4) ---
    british_shorthair: {
      id: "british_shorthair",
      label: "British Shorthair",
      species: "cat",
      fur: "#8E9AAF",
      furDark: "#69758A",
      belly: "#B8C2D1",
      earInner: "#E3B4BD",
      nose: "#525C6E",
      eyeColor: "#F59E0B",
      earType: "cat_round",
      tailType: "cat_plush",
      bodyScale: { w: 1.0, h: 0.94, legH: 0.88 },
      pattern: "none"
    },
    munchkin: {
      id: "munchkin",
      label: "Munchkin Cat",
      species: "cat",
      fur: "#F4C28C",
      furDark: "#D69454",
      belly: "#FFF8EF",
      earInner: "#F5B8C0",
      nose: "#E08E96",
      eyeColor: "#10B981",
      earType: "cat_pointy",
      tailType: "cat_plush",
      bodyScale: { w: 1.06, h: 0.86, legH: 0.62 },
      pattern: "tabby_stripes"
    },
    siamese: {
      id: "siamese",
      label: "Siamese Cat",
      species: "cat",
      fur: "#EFE5D5",
      furDark: "#4A3B32",
      belly: "#FBF7F0",
      earInner: "#635045",
      nose: "#3A2C24",
      eyeColor: "#2563EB",
      earType: "cat_pointy",
      tailType: "cat_sleek",
      bodyScale: { w: 0.92, h: 0.96, legH: 1.0 },
      pattern: "siamese_points"
    },
    tabby_cat: {
      id: "tabby_cat",
      label: "Orange Tabby",
      species: "cat",
      fur: "#F09D46",
      furDark: "#B85D19",
      belly: "#FFF0D9",
      earInner: "#F4B4B8",
      nose: "#E08488",
      eyeColor: "#22C55E",
      earType: "cat_pointy",
      tailType: "cat_sleek",
      bodyScale: { w: 0.96, h: 0.94, legH: 0.94 },
      pattern: "tabby_stripes"
    },

    // --- EXOTIC COMPANIONS (2) ---
    monkey: {
      id: "monkey",
      label: "Playful Monkey",
      species: "monkey",
      fur: "#8B5A2B",
      furDark: "#5E3A1A",
      belly: "#E6C29F",
      earInner: "#E6C29F",
      nose: "#4A2C13",
      earType: "monkey_round",
      tailType: "monkey_curl",
      bodyScale: { w: 0.92, h: 0.98, legH: 0.98 },
      pattern: "monkey_face"
    },
    elephant: {
      id: "elephant",
      label: "Baby Elephant",
      species: "elephant",
      fur: "#94A3B8",
      furDark: "#64748B",
      belly: "#CBD5E1",
      earInner: "#F4B8C4",
      nose: "#94A3B8",
      earType: "elephant_big",
      tailType: "elephant_tuft",
      bodyScale: { w: 1.15, h: 1.08, legH: 0.92 },
      pattern: "elephant_trunk"
    }
  };

  function normalizeBreed(input) {
    if (!input) return "golden_retriever";
    const key = String(input).trim().toLowerCase();
    if (BREEDS[key]) return key;
    if (BREED_ALIASES[key]) return BREED_ALIASES[key];
    const underscored = key.replace(/[\s-]+/g, "_");
    if (BREEDS[underscored]) return underscored;
    return "golden_retriever";
  }

  // =========================================================================
  // 3. MARVEL & DC HERO / VILLAIN PRESETS
  // =========================================================================
  const HERO_PRESETS = {
    none: { id: "none", label: "Classic (No Costume)", team: "none", primary: "", secondary: "", power: "Bark!", effect: "sparkle" },
    iron_man: { id: "iron_man", label: "Iron Man", team: "avengers", primary: "#B91C1C", secondary: "#FACC15", glow: "#38BDF8", accessory: "helmet_arc", power: "Repulsor Flight!", effect: "flight" },
    captain_america: { id: "captain_america", label: "Captain America", team: "avengers", primary: "#1D4ED8", secondary: "#DC2626", glow: "#F8FAFC", accessory: "shield", power: "Vibranium Shield Throw!", effect: "shield" },
    thor: { id: "thor", label: "Thor", team: "avengers", primary: "#334155", secondary: "#DC2626", glow: "#60A5FA", accessory: "mjolnir_cape", power: "Bring Me Thunder!", effect: "lightning" },
    hulk: { id: "hulk", label: "Hulk", team: "avengers", primary: "#16A34A", secondary: "#7E22CE", glow: "#4ADE80", accessory: "gamma_aura", power: "HULK SMASH!", effect: "smash" },
    doctor_strange: { id: "doctor_strange", label: "Doctor Strange", team: "avengers", primary: "#1E3A8A", secondary: "#DC2626", glow: "#F97316", accessory: "cloak_portal", power: "Mystic Portal!", effect: "portal" },
    wolverine: { id: "wolverine", label: "Wolverine", team: "avengers", primary: "#EAB308", secondary: "#1E40AF", glow: "#E2E8F0", accessory: "claws", power: "SNIKT!", effect: "slash" },
    black_panther: { id: "black_panther", label: "Black Panther", team: "avengers", primary: "#111827", secondary: "#A855F7", glow: "#C084FC", accessory: "vibranium_collar", power: "Kinetic Pulse!", effect: "pulse" },
    scarlet_witch: { id: "scarlet_witch", label: "Scarlet Witch", team: "avengers", primary: "#991B1B", secondary: "#EF4444", glow: "#F87171", accessory: "tiara", power: "Chaos Magic!", effect: "portal" },
    ant_man: { id: "ant_man", label: "Ant-Man", team: "avengers", primary: "#991B1B", secondary: "#374151", glow: "#EF4444", accessory: "visor", power: "Pym Particle Shift!", effect: "shrink" },
    moon_knight: { id: "moon_knight", label: "Moon Knight", team: "avengers", primary: "#F8FAFC", secondary: "#CBD5E1", glow: "#E0F2FE", accessory: "hood_crescent", power: "Khonshu's Vengeance!", effect: "sparkle" },
    shang_chi: { id: "shang_chi", label: "Shang-Chi", team: "avengers", primary: "#B91C1C", secondary: "#1F2937", glow: "#38BDF8", accessory: "ten_rings", power: "Ten Rings Surge!", effect: "pulse" },
    doctor_doom: { id: "doctor_doom", label: "Doctor Doom", team: "villains", primary: "#15803D", secondary: "#94A3B8", glow: "#4ADE80", accessory: "hood_cape", power: "Foot Dive!", effect: "lightning" },
    thanos: { id: "thanos", label: "Thanos", team: "villains", primary: "#6D28D9", secondary: "#EAB308", glow: "#FACC15", accessory: "gauntlet", power: "Inevitable Snap!", effect: "snap" },
    ultron: { id: "ultron", label: "Ultron", team: "villains", primary: "#64748B", secondary: "#EF4444", glow: "#EF4444", accessory: "visor", power: "No Strings On Me!", effect: "flight" },
    loki: { id: "loki", label: "Loki", team: "villains", primary: "#166534", secondary: "#EAB308", glow: "#4ADE80", accessory: "horns", power: "Glorious Purpose!", effect: "portal" },
    galactus: { id: "galactus", label: "Galactus", team: "villains", primary: "#581C87", secondary: "#2563EB", glow: "#E879F9", accessory: "galactus_crown", power: "Power Cosmic!", effect: "smash" },
    superman: { id: "superman", label: "Superman", team: "justice_league", primary: "#2563EB", secondary: "#DC2626", glow: "#FACC15", accessory: "cape_crest", power: "Up, Up & Away!", effect: "flight" },
    batman: { id: "batman", label: "Batman", team: "justice_league", primary: "#1E293B", secondary: "#FACC15", glow: "#94A3B8", accessory: "cowl_cape", power: "I Am The Night!", effect: "slash" },
    green_lantern: { id: "green_lantern", label: "Green Lantern", team: "justice_league", primary: "#16A34A", secondary: "#0F172A", glow: "#4ADE80", accessory: "lantern_aura", power: "Willpower Construct!", effect: "pulse" }
  };

  // =========================================================================
  // 4. STATE PERSISTENCE & CROSS-TAB SYNC
  // =========================================================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneCompat(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredCloneCompat(DEFAULT_STATE),
        ...parsed,
        pomodoro: { ...DEFAULT_STATE.pomodoro, ...(parsed.pomodoro || {}) },
        position: { ...DEFAULT_STATE.position, ...(parsed.position || {}) }
      };
      merged.breed = normalizeBreed(merged.breed);
      if (!HERO_PRESETS[merged.hero]) merged.hero = "none";
      const today = new Date().toISOString().slice(0, 10);
      if (merged.lastTreatDate !== today) {
        merged.dailyTreats = 0;
        merged.lastTreatDate = today;
      }
      return merged;
    } catch {
      return structuredCloneCompat(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or restricted iframe — ignore gracefully
    }
  }

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  let state = loadState();

  // =========================================================================
  // 5. TRUSTED-TYPES SAFE DOM & SVG HELPERS
  // =========================================================================
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null) continue;
      if (k === "text") node.textContent = String(v);
      else if (k === "className") node.className = String(v);
      else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, String(v));
    }
    for (const child of children) {
      if (child === null || child === undefined) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null) continue;
      node.setAttribute(k, String(v));
    }
    for (const child of children) {
      if (child === null || child === undefined) continue;
      node.appendChild(child);
    }
    return node;
  }

  // =========================================================================
  // 6. ARTICULATED SVG PET BUILDER (17 BREEDS + HERO ACCESSORIES)
  // =========================================================================
  function buildPetSVG(breedId, heroId, mood = "idle") {
    const b = BREEDS[normalizeBreed(breedId)] || BREEDS.golden_retriever;
    const h = HERO_PRESETS[heroId] || HERO_PRESETS.none;
    const isCat = b.species === "cat";
    const isMonkey = b.species === "monkey";
    const isElephant = b.species === "elephant";

    const svg = svgEl("svg", {
      viewBox: "0 0 140 120",
      width: "128",
      height: "110",
      class: `pc-pet-svg pc-species-${b.species} pc-mood-${mood}`,
      xmlns: SVG_NS
    });

    // Optional superhero aura / cape behind body
    const backLayer = svgEl("g", { class: "pc-layer-back" });
    if (h.id !== "none") {
      if (["mjolnir_cape", "cloak_portal", "hood_cape", "cape_crest", "cowl_cape"].includes(h.accessory)) {
        backLayer.appendChild(svgEl("path", {
          d: "M 55 56 Q 28 66 20 96 L 62 90 Z",
          fill: h.secondary || h.primary,
          opacity: "0.92",
          class: "pc-cape"
        }));
      }
      if (["gamma_aura", "lantern_aura"].includes(h.accessory)) {
        backLayer.appendChild(svgEl("ellipse", {
          cx: "72", cy: "70", rx: "48", ry: "38",
          fill: h.glow, opacity: "0.22", class: "pc-aura"
        }));
      }
    }
    svg.appendChild(backLayer);

    // Ground shadow
    svg.appendChild(svgEl("ellipse", {
      cx: "72", cy: "108", rx: String(34 * b.bodyScale.w), ry: "6",
      fill: "rgba(15, 23, 42, 0.22)",
      class: "pc-shadow"
    }));

    // Tail group
    const tailG = svgEl("g", { class: "pc-tail" });
    if (b.tailType === "stubby") {
      tailG.appendChild(svgEl("circle", { cx: "36", cy: "72", r: "7", fill: b.fur }));
    } else if (b.tailType === "curled" || b.tailType === "fluffy_puff") {
      tailG.appendChild(svgEl("path", {
        d: "M 38 74 C 18 72 16 44 34 46 C 44 48 40 60 32 58",
        fill: "none", stroke: b.fur, "stroke-width": b.tailType === "fluffy_puff" ? "11" : "8", "stroke-linecap": "round"
      }));
    } else if (b.tailType === "monkey_curl") {
      tailG.appendChild(svgEl("path", {
        d: "M 38 78 C 12 76 10 42 26 36 C 36 33 38 45 28 48",
        fill: "none", stroke: b.furDark, "stroke-width": "5", "stroke-linecap": "round"
      }));
    } else if (b.tailType === "elephant_tuft") {
      tailG.appendChild(svgEl("path", {
        d: "M 32 76 Q 20 86 24 94",
        fill: "none", stroke: b.furDark, "stroke-width": "4", "stroke-linecap": "round"
      }));
      tailG.appendChild(svgEl("circle", { cx: "24", cy: "95", r: "3.5", fill: "#334155" }));
    } else if (b.tailType === "cat_sleek" || b.tailType === "cat_plush") {
      tailG.appendChild(svgEl("path", {
        d: "M 38 76 C 18 74 16 46 28 38",
        fill: "none", stroke: b.pattern === "siamese_points" ? b.furDark : b.fur,
        "stroke-width": b.tailType === "cat_plush" ? "10" : "6", "stroke-linecap": "round"
      }));
    } else if (b.tailType === "pom") {
      tailG.appendChild(svgEl("line", { x1: "38", y1: "74", x2: "24", y2: "60", stroke: b.fur, "stroke-width": "5", "stroke-linecap": "round" }));
      tailG.appendChild(svgEl("circle", { cx: "22", cy: "57", r: "7", fill: b.fur }));
    } else {
      tailG.appendChild(svgEl("path", {
        d: "M 38 74 Q 20 60 26 48",
        fill: "none", stroke: b.fur, "stroke-width": b.tailType === "fluffy" ? "10" : "7", "stroke-linecap": "round"
      }));
    }
    svg.appendChild(tailG);

    // Legs (articulated back & front)
    const legLen = Math.round(22 * b.bodyScale.legH);
    const legTopY = 104 - legLen;
    const legW = isElephant ? 13 : 9;
    const legColorBack = b.pattern === "siamese_points" ? b.furDark : b.furDark;
    const legColorFront = b.pattern === "siamese_points" ? b.furDark : b.fur;

    const legsG = svgEl("g", { class: "pc-legs" }, [
      svgEl("rect", { x: "45", y: String(legTopY), width: String(legW), height: String(legLen), rx: "4.5", fill: legColorBack, class: "pc-leg pc-leg-bl" }),
      svgEl("rect", { x: "82", y: String(legTopY), width: String(legW), height: String(legLen), rx: "4.5", fill: legColorBack, class: "pc-leg pc-leg-fl" }),
      svgEl("rect", { x: "53", y: String(legTopY), width: String(legW), height: String(legLen), rx: "4.5", fill: legColorFront, class: "pc-leg pc-leg-br" }),
      svgEl("rect", { x: "75", y: String(legTopY), width: String(legW), height: String(legLen), rx: "4.5", fill: legColorFront, class: "pc-leg pc-leg-fr" })
    ]);
    svg.appendChild(legsG);

    // Body
    const bodyRx = Math.round(29 * b.bodyScale.w);
    const bodyRy = Math.round(18 * b.bodyScale.h);
    const bodyCy = legTopY + 3;
    const bodyG = svgEl("g", { class: "pc-body" });

    bodyG.appendChild(svgEl("ellipse", {
      cx: "66", cy: String(bodyCy), rx: String(bodyRx), ry: String(bodyRy),
      fill: h.id === "hulk" ? "#22C55E" : b.fur
    }));

    // Belly patch
    bodyG.appendChild(svgEl("ellipse", {
      cx: "68", cy: String(bodyCy + 6), rx: String(Math.round(bodyRx * 0.65)), ry: String(Math.round(bodyRy * 0.55)),
      fill: b.belly, opacity: "0.9"
    }));

    // Breed body patterns
    if (b.pattern === "spots") {
      [[54, bodyCy - 4, 4.5], [68, bodyCy - 7, 5], [76, bodyCy + 2, 3.8], [48, bodyCy + 4, 3.2]].forEach(([cx, cy, r]) => {
        bodyG.appendChild(svgEl("circle", { cx: String(cx), cy: String(cy), r: String(r), fill: b.furDark }));
      });
    } else if (b.pattern === "gsd_saddle" || b.pattern === "tricolor") {
      bodyG.appendChild(svgEl("ellipse", { cx: "62", cy: String(bodyCy - 5), rx: "18", ry: "10", fill: b.furDark }));
    } else if (b.pattern === "tabby_stripes") {
      [-10, -2, 6].forEach((dx) => {
        bodyG.appendChild(svgEl("path", {
          d: `M ${64 + dx} ${bodyCy - 14} Q ${66 + dx} ${bodyCy - 6} ${62 + dx} ${bodyCy - 2}`,
          stroke: b.furDark, "stroke-width": "3", fill: "none", "stroke-linecap": "round"
        }));
      });
    }

    // Superhero chest suit / emblem
    if (h.id !== "none") {
      bodyG.appendChild(svgEl("path", {
        d: `M ${66 - bodyRx * 0.5} ${bodyCy - 10} Q 68 ${bodyCy + 12} ${66 + bodyRx * 0.55} ${bodyCy - 8} L ${66 + bodyRx * 0.45} ${bodyCy + 10} Q 68 ${bodyCy + 18} ${66 - bodyRx * 0.45} ${bodyCy + 10} Z`,
        fill: h.primary, opacity: "0.88"
      }));
      if (h.accessory === "helmet_arc") {
        bodyG.appendChild(svgEl("circle", { cx: "76", cy: String(bodyCy + 2), r: "5", fill: "#38BDF8", stroke: "#E0F2FE", "stroke-width": "1.5" }));
      } else if (h.accessory === "cape_crest") {
        bodyG.appendChild(svgEl("polygon", { points: `71,${bodyCy - 2} 81,${bodyCy - 2} 83,${bodyCy + 3} 76,${bodyCy + 9} 69,${bodyCy + 3}`, fill: "#FACC15", stroke: "#DC2626", "stroke-width": "1.5" }));
      } else if (h.accessory === "shield") {
        bodyG.appendChild(svgEl("circle", { cx: "74", cy: String(bodyCy + 4), r: "11", fill: "#DC2626", stroke: "#F8FAFC", "stroke-width": "2.5" }));
        bodyG.appendChild(svgEl("circle", { cx: "74", cy: String(bodyCy + 4), r: "5.5", fill: "#1D4ED8" }));
        bodyG.appendChild(svgEl("circle", { cx: "74", cy: String(bodyCy + 4), r: "2", fill: "#F8FAFC" }));
      } else if (h.accessory === "gauntlet") {
        bodyG.appendChild(svgEl("rect", { x: "78", y: String(bodyCy + 4), width: "10", height: "11", rx: "3", fill: "#EAB308", stroke: "#A16207", "stroke-width": "1" }));
        ["#EF4444", "#3B82F6", "#A855F7", "#22C55E"].forEach((c, idx) => {
          bodyG.appendChild(svgEl("circle", { cx: String(80 + idx * 2.2), cy: String(bodyCy + 8), r: "1.1", fill: c }));
        });
      }
    }
    svg.appendChild(bodyG);

    // Head group
    const headCx = 94;
    const headCy = bodyCy - 22;
    const headG = svgEl("g", { class: "pc-head" });

    // Ears (back/sides)
    if (b.earType === "elephant_big") {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx - 20), cy: String(headCy + 2), rx: "16", ry: "20", fill: b.fur }));
      headG.appendChild(svgEl("ellipse", { cx: String(headCx - 19), cy: String(headCy + 3), rx: "11", ry: "14", fill: b.earInner }));
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 15), cy: String(headCy + 2), rx: "13", ry: "18", fill: b.fur }));
    } else if (b.earType === "monkey_round") {
      headG.appendChild(svgEl("circle", { cx: String(headCx - 21), cy: String(headCy - 2), r: "8", fill: b.fur }));
      headG.appendChild(svgEl("circle", { cx: String(headCx - 21), cy: String(headCy - 2), r: "4.5", fill: b.earInner }));
      headG.appendChild(svgEl("circle", { cx: String(headCx + 20), cy: String(headCy - 2), r: "8", fill: b.fur }));
      headG.appendChild(svgEl("circle", { cx: String(headCx + 20), cy: String(headCy - 2), r: "4.5", fill: b.earInner }));
    } else if (b.earType.startsWith("pointy") || b.earType.startsWith("cat_") || b.earType === "bat") {
      const earH = b.earType === "pointy_big" || b.earType === "bat" ? 21 : b.earType === "pointy_small" ? 12 : 16;
      const earFill = b.pattern === "siamese_points" ? b.furDark : b.fur;
      if (b.earType === "bat") {
        headG.appendChild(svgEl("ellipse", { cx: String(headCx - 13), cy: String(headCy - 18), rx: "7", ry: "12", fill: earFill, transform: `rotate(-14 ${headCx - 13} ${headCy - 18})` }));
        headG.appendChild(svgEl("ellipse", { cx: String(headCx + 11), cy: String(headCy - 18), rx: "7", ry: "12", fill: earFill, transform: `rotate(14 ${headCx + 11} ${headCy - 18})` }));
      } else {
        headG.appendChild(svgEl("polygon", {
          points: `${headCx - 18},${headCy - 6} ${headCx - 13},${headCy - 10 - earH} ${headCx - 3},${headCy - 14}`,
          fill: earFill
        }));
        headG.appendChild(svgEl("polygon", {
          points: `${headCx + 2},${headCy - 14} ${headCx + 12},${headCy - 10 - earH} ${headCx + 17},${headCy - 6}`,
          fill: earFill
        }));
        headG.appendChild(svgEl("polygon", {
          points: `${headCx - 15},${headCy - 8} ${headCx - 12},${headCy - 6 - earH * 0.7} ${headCx - 6},${headCy - 12}`,
          fill: b.earInner
        }));
      }
    }

    // Main Head Circle
    const headR = isElephant ? 21 : 19;
    headG.appendChild(svgEl("circle", {
      cx: String(headCx), cy: String(headCy), r: String(headR),
      fill: h.id === "hulk" ? "#22C55E" : b.fur
    }));

    // Floppy ears rendered on top of head side
    if (b.earType.startsWith("floppy")) {
      const earLen = b.earType === "floppy_long" ? 24 : 18;
      headG.appendChild(svgEl("ellipse", {
        cx: String(headCx - 16), cy: String(headCy + 4), rx: "7.5", ry: String(earLen * 0.6),
        fill: b.furDark, transform: `rotate(14 ${headCx - 16} ${headCy + 4})`
      }));
    }

    // Face patterns
    if (b.pattern === "monkey_face") {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 2), cy: String(headCy + 5), rx: "14", ry: "11", fill: b.belly }));
      headG.appendChild(svgEl("circle", { cx: String(headCx - 4), cy: String(headCy - 3), r: "6.5", fill: b.belly }));
      headG.appendChild(svgEl("circle", { cx: String(headCx + 8), cy: String(headCy - 3), r: "6.5", fill: b.belly }));
    } else if (b.pattern === "shiba_cheeks" || b.pattern === "husky_mask") {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 4), cy: String(headCy + 6), rx: "14", ry: "10", fill: b.belly }));
    } else if (b.pattern === "siamese_points") {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 5), cy: String(headCy + 4), rx: "11", ry: "8", fill: b.furDark, opacity: "0.9" }));
    } else if (b.pattern === "frenchie_mask") {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 5), cy: String(headCy + 5), rx: "10", ry: "7", fill: b.furDark, opacity: "0.85" }));
    }

    // Hero Headgear (Helmets, Masks, Horns, Crowns)
    if (h.id !== "none") {
      if (h.accessory === "helmet_arc") {
        headG.appendChild(svgEl("path", {
          d: `M ${headCx - 18} ${headCy - 4} A 18 18 0 0 1 ${headCx + 18} ${headCy - 4} L ${headCx + 14} ${headCy + 4} L ${headCx - 14} ${headCy + 4} Z`,
          fill: h.primary, opacity: "0.85"
        }));
        headG.appendChild(svgEl("rect", { x: String(headCx - 9), y: String(headCy - 10), width: "18", height: "11", rx: "3", fill: h.secondary }));
      } else if (h.accessory === "horns") {
        headG.appendChild(svgEl("path", { d: `M ${headCx - 10} ${headCy - 15} Q ${headCx - 18} ${headCy - 34} ${headCx - 4} ${headCy - 30}`, fill: "none", stroke: "#EAB308", "stroke-width": "3.5", "stroke-linecap": "round" }));
        headG.appendChild(svgEl("path", { d: `M ${headCx + 8} ${headCy - 15} Q ${headCx + 18} ${headCy - 34} ${headCx + 6} ${headCy - 30}`, fill: "none", stroke: "#EAB308", "stroke-width": "3.5", "stroke-linecap": "round" }));
      } else if (h.accessory === "tiara") {
        headG.appendChild(svgEl("polygon", { points: `${headCx - 11},${headCy - 13} ${headCx - 5},${headCy - 24} ${headCx},${headCy - 17} ${headCx + 6},${headCy - 24} ${headCx + 12},${headCy - 13}`, fill: "#DC2626" }));
      } else if (h.accessory === "galactus_crown") {
        headG.appendChild(svgEl("path", { d: `M ${headCx - 16} ${headCy - 12} L ${headCx - 24} ${headCy - 30} L ${headCx - 8} ${headCy - 18} L ${headCx + 8} ${headCy - 18} L ${headCx + 24} ${headCy - 30} L ${headCx + 16} ${headCy - 12} Z`, fill: "#7E22CE" }));
      } else if (h.accessory === "visor") {
        headG.appendChild(svgEl("rect", { x: String(headCx - 6), y: String(headCy - 7), width: "22", height: "6", rx: "3", fill: h.glow, opacity: "0.9" }));
      } else if (h.accessory === "cowl_cape") {
        headG.appendChild(svgEl("path", { d: `M ${headCx - 18} ${headCy - 4} Q ${headCx} ${headCy - 26} ${headCx + 18} ${headCy - 4} Z`, fill: "#0F172A" }));
      }
    }

    // Eyes
    const eyeFill = h.accessory === "helmet_arc" ? "#38BDF8" : (b.eyeColor || "#1E293B");
    if (mood === "sleep") {
      headG.appendChild(svgEl("path", { d: `M ${headCx - 5} ${headCy - 2} Q ${headCx - 2} ${headCy + 2} ${headCx + 1} ${headCy - 2}`, stroke: "#1E293B", "stroke-width": "2.2", fill: "none", "stroke-linecap": "round" }));
      headG.appendChild(svgEl("path", { d: `M ${headCx + 7} ${headCy - 2} Q ${headCx + 10} ${headCy + 2} ${headCx + 13} ${headCy - 2}`, stroke: "#1E293B", "stroke-width": "2.2", fill: "none", "stroke-linecap": "round" }));
    } else if (mood === "happy") {
      headG.appendChild(svgEl("path", { d: `M ${headCx - 5} ${headCy - 1} Q ${headCx - 2} ${headCy - 6} ${headCx + 1} ${headCy - 1}`, stroke: "#1E293B", "stroke-width": "2.4", fill: "none", "stroke-linecap": "round" }));
      headG.appendChild(svgEl("path", { d: `M ${headCx + 7} ${headCy - 1} Q ${headCx + 10} ${headCy - 6} ${headCx + 13} ${headCy - 1}`, stroke: "#1E293B", "stroke-width": "2.4", fill: "none", "stroke-linecap": "round" }));
    } else {
      headG.appendChild(svgEl("circle", { cx: String(headCx - 2), cy: String(headCy - 3), r: "3.2", fill: eyeFill, class: "pc-eye" }));
      headG.appendChild(svgEl("circle", { cx: String(headCx + 10), cy: String(headCy - 3), r: "3.2", fill: eyeFill, class: "pc-eye" }));
      headG.appendChild(svgEl("circle", { cx: String(headCx - 1), cy: String(headCy - 4.2), r: "1.1", fill: "#FFFFFF" }));
      headG.appendChild(svgEl("circle", { cx: String(headCx + 11), cy: String(headCy - 4.2), r: "1.1", fill: "#FFFFFF" }));
    }

    // Nose, Muzzle, Whiskers or Elephant Trunk
    if (isElephant) {
      headG.appendChild(svgEl("path", {
        d: `M ${headCx + 12} ${headCy + 4} Q ${headCx + 30} ${headCy + 8} ${headCx + 26} ${headCy + 22} Q ${headCx + 24} ${headCy + 26} ${headCx + 29} ${headCy + 24}`,
        fill: "none", stroke: b.fur, "stroke-width": "8", "stroke-linecap": "round", class: "pc-trunk"
      }));
    } else {
      headG.appendChild(svgEl("ellipse", { cx: String(headCx + 5), cy: String(headCy + 4), rx: isCat ? "3" : "4.2", ry: isCat ? "2.3" : "3", fill: b.nose }));
      headG.appendChild(svgEl("path", {
        d: `M ${headCx + 1} ${headCy + 9} Q ${headCx + 5} ${headCy + 13} ${headCx + 9} ${headCy + 9}`,
        fill: "none", stroke: "#1E293B", "stroke-width": "1.8", "stroke-linecap": "round"
      }));
      if (mood === "happy" || mood === "play") {
        headG.appendChild(svgEl("ellipse", { cx: String(headCx + 5), cy: String(headCy + 13), rx: "2.8", ry: "3.6", fill: "#FB7185" }));
      }
      if (isCat) {
        [-2, 3].forEach((dy) => {
          headG.appendChild(svgEl("line", { x1: String(headCx - 12), y1: String(headCy + 5 + dy), x2: String(headCx - 3), y2: String(headCy + 5 + dy * 0.5), stroke: "#475569", "stroke-width": "1.2" }));
          headG.appendChild(svgEl("line", { x1: String(headCx + 13), y1: String(headCy + 5 + dy * 0.5), x2: String(headCx + 22), y2: String(headCy + 5 + dy), stroke: "#475569", "stroke-width": "1.2" }));
        });
      }
    }

    // Wolverine claws or Thor Mjolnir
    if (h.accessory === "claws") {
      [0, 3.5, 7].forEach((dy) => {
        svg.appendChild(svgEl("line", { x1: "92", y1: String(bodyCy + 10 + dy), x2: "110", y2: String(bodyCy + 6 + dy), stroke: "#E2E8F0", "stroke-width": "1.8", "stroke-linecap": "round" }));
      });
    } else if (h.accessory === "mjolnir_cape") {
      svg.appendChild(svgEl("line", { x1: "95", y1: String(bodyCy + 14), x2: "106", y2: String(bodyCy + 2), stroke: "#78350F", "stroke-width": "3" }));
      svg.appendChild(svgEl("rect", { x: "101", y: String(bodyCy - 5), width: "13", height: "9", rx: "2", fill: "#94A3B8", stroke: "#475569", "stroke-width": "1" }));
    }

    svg.appendChild(headG);
    return svg;
  }

  // =========================================================================
  // 7. STYLES (SHADOW DOM ISOLATED)
  // =========================================================================
  const STYLES = `
    :host {
      all: initial;
      position: fixed;
      inset: 0;
      z-index: 2147483640;
      pointer-events: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    * { box-sizing: border-box; }

    .pc-stage {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }

    .pc-actor {
      position: fixed;
      bottom: 12px;
      left: 0;
      width: 128px;
      height: 110px;
      pointer-events: auto;
      cursor: pointer;
      user-select: none;
      will-change: transform;
      transition: opacity 0.25s ease;
    }

    .pc-actor.pc-hidden-all {
      opacity: 0;
      pointer-events: none !important;
    }

    .pc-actor.pc-facing-left .pc-pet-wrap {
      transform: scaleX(-1);
    }

    .pc-pet-wrap {
      width: 128px;
      height: 110px;
      transform-origin: center bottom;
      transition: transform 0.16s ease;
    }

    /* Walking / Running / Flying / Action Keyframes */
    .pc-walking .pc-leg-fl, .pc-walking .pc-leg-br {
      animation: pc-step-a 0.34s infinite alternate ease-in-out;
      transform-origin: 50% 0%;
    }
    .pc-walking .pc-leg-fr, .pc-walking .pc-leg-bl {
      animation: pc-step-b 0.34s infinite alternate ease-in-out;
      transform-origin: 50% 0%;
    }
    .pc-walking .pc-body, .pc-walking .pc-head {
      animation: pc-bob 0.34s infinite alternate ease-in-out;
    }
    .pc-tail {
      transform-origin: 38px 74px;
      animation: pc-wag 0.65s infinite alternate ease-in-out;
    }
    .pc-happy .pc-tail {
      animation-duration: 0.22s;
    }

    .pc-power-flight .pc-pet-wrap {
      animation: pc-fly 1.5s ease-in-out;
    }
    .pc-power-smash .pc-pet-wrap {
      animation: pc-smash 0.85s cubic-bezier(.22,1,.36,1);
    }
    .pc-power-shrink .pc-pet-wrap {
      animation: pc-shrink 1.6s ease-in-out;
    }

    @keyframes pc-step-a { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }
    @keyframes pc-step-b { from { transform: rotate(16deg); } to { transform: rotate(-16deg); } }
    @keyframes pc-bob { from { transform: translateY(0); } to { transform: translateY(-3px); } }
    @keyframes pc-wag { from { transform: rotate(-10deg); } to { transform: rotate(14deg); } }
    @keyframes pc-fly {
      0% { transform: translateY(0) scale(1); }
      30% { transform: translateY(-135px) scale(1.06); }
      75% { transform: translateY(-120px) scale(1.06); }
      100% { transform: translateY(0) scale(1); }
    }
    @keyframes pc-smash {
      0% { transform: translateY(0) scale(1); }
      35% { transform: translateY(-85px) scale(1.22); }
      60% { transform: translateY(6px) scale(1.32, 0.82); }
      100% { transform: translateY(0) scale(1); }
    }
    @keyframes pc-shrink {
      0% { transform: scale(1); }
      25% { transform: scale(0.35); }
      65% { transform: scale(1.45); }
      100% { transform: scale(1); }
    }

    /* Speech Bubble */
    .pc-bubble {
      position: absolute;
      bottom: 112px;
      left: 50%;
      transform: translateX(-50%) scale(0.92);
      background: #ffffff;
      color: #0f172a;
      border: 1.5px solid #e2e8f0;
      border-radius: 14px;
      padding: 6px 11px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .pc-bubble.pc-show {
      opacity: 1;
      transform: translateX(-50%) scale(1);
    }

    /* Physics Fetch Ball */
    .pc-ball {
      position: fixed;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #FEF08A, #FACC15 62%, #CA8A04);
      border: 1.5px solid #A16207;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
      pointer-events: auto;
      cursor: grab;
      z-index: 2;
    }

    /* Treat */
    .pc-treat {
      position: fixed;
      font-size: 20px;
      line-height: 1;
      pointer-events: auto;
      cursor: pointer;
      filter: drop-shadow(0 3px 5px rgba(0,0,0,0.25));
      z-index: 2;
    }

    /* VFX Burst */
    .pc-vfx {
      position: fixed;
      pointer-events: none;
      border-radius: 50%;
      z-index: 3;
      animation: pc-vfx-pop 0.75s ease-out forwards;
    }
    @keyframes pc-vfx-pop {
      0% { transform: scale(0.2); opacity: 0.95; }
      100% { transform: scale(2.6); opacity: 0; }
    }

    /* Visitor (Gecko / Cat cameo) */
    .pc-visitor {
      position: fixed;
      bottom: 14px;
      font-size: 28px;
      pointer-events: auto;
      cursor: pointer;
      transition: transform 0.2s ease;
      filter: drop-shadow(0 3px 6px rgba(0,0,0,0.22));
    }

    /* Prominent Hide/Show All Pill + Controls Launcher */
    .pc-fab-bar {
      position: fixed;
      right: 16px;
      bottom: 16px;
      display: flex;
      gap: 8px;
      align-items: center;
      pointer-events: auto;
      z-index: 20;
    }

    .pc-btn-pill {
      appearance: none;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: rgba(15, 23, 42, 0.88);
      color: #F8FAFC;
      padding: 7px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      backdrop-filter: blur(8px);
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.25);
      transition: transform 0.12s ease, background 0.15s ease;
    }
    .pc-btn-pill:hover {
      background: rgba(30, 41, 59, 0.96);
      transform: translateY(-1px);
    }
    .pc-btn-pill.pc-primary {
      background: #2563EB;
      border-color: #3B82F6;
    }
    .pc-btn-pill.pc-primary:hover {
      background: #1D4ED8;
    }

    /* Collapsible Control Panel */
    .pc-panel {
      position: fixed;
      right: 16px;
      bottom: 58px;
      width: 312px;
      max-height: 76vh;
      overflow-y: auto;
      background: rgba(15, 23, 42, 0.94);
      color: #F8FAFC;
      border: 1px solid rgba(148, 163, 184, 0.28);
      border-radius: 16px;
      padding: 14px;
      pointer-events: auto;
      backdrop-filter: blur(12px);
      box-shadow: 0 18px 40px rgba(2, 6, 23, 0.45);
      display: none;
      flex-direction: column;
      gap: 11px;
      z-index: 21;
    }
    .pc-panel.pc-open {
      display: flex;
    }
    .pc-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      font-weight: 700;
    }
    .pc-stat-row {
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      color: #CBD5E1;
      background: rgba(30, 41, 59, 0.75);
      padding: 6px 10px;
      border-radius: 10px;
    }
    .pc-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .pc-field label {
      font-size: 11px;
      font-weight: 600;
      color: #94A3B8;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .pc-select {
      width: 100%;
      padding: 7px 9px;
      border-radius: 9px;
      border: 1px solid rgba(148, 163, 184, 0.3);
      background: #1E293B;
      color: #F8FAFC;
      font-size: 12.5px;
    }
    .pc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
    }
    .pc-action-btn {
      appearance: none;
      border: 1px solid rgba(148, 163, 184, 0.25);
      background: #1E293B;
      color: #F8FAFC;
      padding: 7px 8px;
      border-radius: 9px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .pc-action-btn:hover {
      background: #334155;
    }
    .pc-action-btn.pc-accent {
      background: #7C3AED;
      border-color: #8B5CF6;
    }
    .pc-action-btn.pc-accent:hover {
      background: #6D28D9;
    }
    .pc-pomo-badge {
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      color: #38BDF8;
    }
  `;

  // =========================================================================
  // 8. HOST MOUNTING & DESKTOP CLICK-THROUGH BRIDGE
  // =========================================================================
  const host = el("div", { id: "puppy-companion-root" });
  const shadow = host.attachShadow({ mode: "open" });

  const styleNode = document.createElement("style");
  styleNode.textContent = STYLES;
  shadow.appendChild(styleNode);

  const stage = el("div", { className: "pc-stage" });
  shadow.appendChild(stage);

  function setDesktopClickThrough(ignore) {
    try {
      if (window.electronAPI && typeof window.electronAPI.setIgnoreMouseEvents === "function") {
        window.electronAPI.setIgnoreMouseEvents(Boolean(ignore), { forward: true });
      }
      if (window.chrome && window.chrome.webview && typeof window.chrome.webview.postMessage === "function") {
        window.chrome.webview.postMessage({ type: "PC_MOUSE_PASSTHROUGH", ignore: Boolean(ignore) });
      }
    } catch {
      // Browser tab context
    }
  }

  function attachInteractiveHover(node) {
    node.addEventListener("mouseenter", () => setDesktopClickThrough(false));
    node.addEventListener("mouseleave", () => setDesktopClickThrough(true));
  }

  // =========================================================================
  // 9. RUNTIME ENTITIES (MAIN PET, FRIENDS, BALL, TREATS, VISITORS)
  // =========================================================================
  const runtime = {
    x: state.position.x,
    vx: 0,
    targetX: null,
    facingLeft: false,
    mood: "idle",
    busyUntil: 0,
    ball: null, // { el, x, y, vx, vy, radius, active, caught }
    treats: [], // { el, x, y, createdAt }
    friends: [], // { id, breed, hero, el, petWrap, bubble, x, targetX, facingLeft }
    visitor: null
  };

  // Main Pet Actor
  const mainBubble = el("div", { className: "pc-bubble" });
  const mainPetWrap = el("div", { className: "pc-pet-wrap" });
  const mainActor = el("div", { className: "pc-actor", title: "Click to pet • Double-click to hide/show" }, [
    mainBubble,
    mainPetWrap
  ]);
  attachInteractiveHover(mainActor);
  stage.appendChild(mainActor);

  let bubbleTimer = null;
  function speak(text, durationMs = 2800) {
    mainBubble.textContent = text;
    mainBubble.classList.add("pc-show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      mainBubble.classList.remove("pc-show");
    }, durationMs);
  }

  function renderMainPet() {
    mainPetWrap.textContent = "";
    mainPetWrap.appendChild(buildPetSVG(state.breed, state.hero, runtime.mood));
    mainActor.classList.toggle("pc-hidden-all", state.hidden);
  }

  // =========================================================================
  // 10. INTERACTIVE ACTIONS (PETTING, BALL PHYSICS, TREATS, POWERS, ASSEMBLE)
  // =========================================================================
  function playAudioBeep(freq = 520, duration = 0.08) {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Autoplay policy blocked — safe to ignore
    }
  }

  function spawnVFX(x, y, color, size = 44) {
    const fx = el("div", {
      className: "pc-vfx",
      style: {
        left: `${x - size / 2}px`,
        top: `${y - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color}, transparent 72%)`
      }
    });
    stage.appendChild(fx);
    setTimeout(() => fx.remove(), 800);
  }

  function boostHappiness(delta) {
    state.happiness = Math.max(0, Math.min(100, state.happiness + delta));
    saveState(state);
    updatePanelStats();
  }

  // Click to pet, double-click to toggle Hide All
  let clickTimer = null;
  mainActor.addEventListener("click", () => {
    if (clickTimer) return;
    clickTimer = setTimeout(() => {
      clickTimer = null;
      runtime.mood = "happy";
      renderMainPet();
      boostHappiness(3);
      playAudioBeep(660, 0.09);
      const b = BREEDS[state.breed];
      const soundMap = {
        dog: "Woof! That feels great!",
        cat: "Purrrr~ *headbutt*",
        monkey: "Ooh ooh aah! High five!",
        elephant: "Pffft! *happy trumpet*"
      };
      speak(soundMap[b.species] || "Happy!");
      spawnVFX(runtime.x + 64, window.innerHeight - 85, "#F472B6", 38);
      setTimeout(() => {
        runtime.mood = "idle";
        renderMainPet();
      }, 1800);
    }, 220);
  });

  mainActor.addEventListener("dblclick", (e) => {
    e.preventDefault();
    clearTimeout(clickTimer);
    clickTimer = null;
    toggleHideAll();
  });

  // Physics Fetch Ball
  function throwBall(startX, startY, vx, vy) {
    if (runtime.ball && runtime.ball.el) {
      runtime.ball.el.remove();
    }
    const ballEl = el("div", { className: "pc-ball", title: "Click to kick ball" });
    attachInteractiveHover(ballEl);
    stage.appendChild(ballEl);

    const launchFromLeft = runtime.x < window.innerWidth / 2;
    const ball = {
      el: ballEl,
      x: startX ?? runtime.x + 64,
      y: startY ?? window.innerHeight - 105,
      vx: vx ?? (launchFromLeft ? 9.5 + Math.random() * 4 : -(9.5 + Math.random() * 4)),
      vy: vy ?? -(11 + Math.random() * 4),
      radius: 12,
      caught: false,
      createdAt: Date.now()
    };

    ballEl.addEventListener("click", () => {
      ball.vx = (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 6);
      ball.vy = -(10 + Math.random() * 4);
      ball.caught = false;
      playAudioBeep(520, 0.06);
    });

    runtime.ball = ball;
    runtime.mood = "play";
    renderMainPet();
    speak("Fetch time!!");
    playAudioBeep(580, 0.07);
  }

  // Treats
  function dropTreat(xPos) {
    const tx = xPos ?? Math.max(50, Math.min(window.innerWidth - 70, runtime.x + (Math.random() > 0.5 ? 160 : -160)));
    const b = BREEDS[state.breed];
    const emoji = b.species === "cat" ? "🐟" : b.species === "monkey" ? "🍌" : b.species === "elephant" ? "🥜" : "🦴";
    const tEl = el("div", { className: "pc-treat", text: emoji });
    attachInteractiveHover(tEl);
    tEl.style.left = `${tx}px`;
    tEl.style.bottom = "16px";
    stage.appendChild(tEl);

    const treat = { el: tEl, x: tx, createdAt: Date.now() };
    runtime.treats.push(treat);
    runtime.targetX = tx - 45;
    speak("Ooh! A treat!");
  }

  // Hero Special Power
  function triggerHeroPower() {
    const h = HERO_PRESETS[state.hero] || HERO_PRESETS.none;
    speak(h.power || "Super move!");
    playAudioBeep(740, 0.14);

    const centerX = runtime.x + 64;
    const centerY = window.innerHeight - 68;
    spawnVFX(centerX, centerY, h.glow || "#38BDF8", 92);

    mainActor.classList.remove("pc-power-flight", "pc-power-smash", "pc-power-shrink");
    void mainActor.offsetWidth; // restart animation

    if (h.effect === "flight") {
      mainActor.classList.add("pc-power-flight");
      setTimeout(() => mainActor.classList.remove("pc-power-flight"), 1550);
    } else if (h.effect === "smash") {
      mainActor.classList.add("pc-power-smash");
      setTimeout(() => mainActor.classList.remove("pc-power-smash"), 900);
    } else if (h.effect === "shrink") {
      mainActor.classList.add("pc-power-shrink");
      setTimeout(() => mainActor.classList.remove("pc-power-shrink"), 1650);
    } else if (h.effect === "shield") {
      throwBall(centerX, centerY - 12, runtime.facingLeft ? -14 : 14, -6);
    } else if (h.effect === "lightning" || h.effect === "snap") {
      spawnVFX(centerX, centerY - 60, "#FACC15", 130);
    }
    boostHappiness(5);
  }

  // Friend / Multi-Pet & Assemble Mode
  function syncFriendsDOM() {
    runtime.friends.forEach((f) => f.el.remove());
    runtime.friends = [];

    state.friends.forEach((fData, idx) => {
      const fWrap = el("div", { className: "pc-pet-wrap" });
      fWrap.appendChild(buildPetSVG(fData.breed, fData.hero, "idle"));
      const fBubble = el("div", { className: "pc-bubble" });
      const fActor = el("div", { className: "pc-actor" }, [fBubble, fWrap]);
      fActor.style.zIndex = String(1 + idx);
      attachInteractiveHover(fActor);
      stage.appendChild(fActor);

      const startX = Math.max(40, Math.min(window.innerWidth - 150, runtime.x + (idx + 1) * 110 * (idx % 2 === 0 ? -1 : 1)));
      runtime.friends.push({
        ...fData,
        el: fActor,
        petWrap: fWrap,
        bubble: fBubble,
        x: startX,
        targetX: null,
        facingLeft: false
      });
    });
    updateHiddenVisibility();
  }

  function addFriend(breedId = "corgi", heroId = "none") {
    if (state.friends.length >= 4) {
      speak("Squad is full (max 4 friends)!");
      return;
    }
    state.friends.push({
      id: `friend_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      breed: normalizeBreed(breedId),
      hero: HERO_PRESETS[heroId] ? heroId : "none"
    });
    saveState(state);
    syncFriendsDOM();
    speak("A new friend joined!");
  }

  function clearFriends() {
    state.friends = [];
    saveState(state);
    syncFriendsDOM();
    speak("Friends headed home!");
  }

  function triggerAssemble(team) {
    const squadPresets = team === "justice_league"
      ? [
          { breed: "husky", hero: "batman" },
          { breed: "shiba_inu", hero: "green_lantern" },
          { breed: "golden_retriever", hero: "superman" }
        ]
      : [
          { breed: "corgi", hero: "captain_america" },
          { breed: "husky", hero: "thor" },
          { breed: "british_shorthair", hero: "hulk" }
        ];

    state.hero = team === "justice_league" ? "superman" : "iron_man";
    state.friends = squadPresets.map((item, i) => ({
      id: `assemble_${team}_${i}`,
      breed: item.breed,
      hero: item.hero
    }));
    saveState(state);
    renderMainPet();
    syncFriendsDOM();
    updatePanelControls();
    triggerHeroPower();
    speak(team === "justice_league" ? "JUSTICE LEAGUE ASSEMBLE!" : "AVENGERS ASSEMBLE!", 3500);
  }

  // Visitor Cameo (Gecko / Cat)
  function spawnVisitor() {
    if (runtime.visitor) {
      runtime.visitor.remove();
      runtime.visitor = null;
    }
    const isGecko = Math.random() > 0.45;
    const vEl = el("div", {
      className: "pc-visitor",
      text: isGecko ? "🦎" : "🐈",
      title: isGecko ? "Friendly Gecko Visitor" : "Neighborhood Cat Visitor"
    });
    const vx = Math.max(40, Math.min(window.innerWidth - 80, Math.random() * (window.innerWidth - 120)));
    vEl.style.left = `${vx}px`;
    attachInteractiveHover(vEl);
    vEl.addEventListener("click", () => {
      speak(isGecko ? "Gecko says hi! 🦎" : "Meow visitor! 🐈");
      spawnVFX(vx + 14, window.innerHeight - 28, "#34D399", 40);
      vEl.remove();
      runtime.visitor = null;
    });
    stage.appendChild(vEl);
    runtime.visitor = vEl;
    speak(isGecko ? "Look! A gecko visited!" : "A cat stopped by!");
    setTimeout(() => {
      if (runtime.visitor === vEl) {
        vEl.remove();
        runtime.visitor = null;
      }
    }, 15000);
  }

  // Photo Booth PNG Export
  function exportPhotoBoothPNG() {
    const svgNode = buildPetSVG(state.breed, state.hero, "happy");
    svgNode.setAttribute("width", "512");
    svgNode.setAttribute("height", "440");

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgNode);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 560;
      canvas.height = 500;
      const ctx = canvas.getContext("2d");

      // Studio backdrop
      const grad = ctx.createLinearGradient(0, 0, 560, 500);
      grad.addColorStop(0, "#E0F2FE");
      grad.addColorStop(1, "#FEF3C7");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 560, 500);

      ctx.drawImage(img, 24, 30, 512, 440);
      ctx.fillStyle = "#0F172A";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      const breedLabel = BREEDS[state.breed]?.label || state.breed;
      const heroLabel = state.hero !== "none" ? ` • ${HERO_PRESETS[state.hero].label}` : "";
      ctx.fillText(`${state.name} (${breedLabel}${heroLabel})`, 280, 482);

      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pngBlob);
        a.download = `puppy-companion-${state.breed}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        speak("Snapshot saved! 📸");
      }, "image/png");
    };
    img.src = url;
  }

  // =========================================================================
  // 11. WALL-CLOCK POMODORO & 10:00 / 15:00 SNACK BREAK SCHEDULER
  // =========================================================================
  function togglePomodoro() {
    if (state.pomodoro.active) {
      state.pomodoro.active = false;
      state.pomodoro.endTime = 0;
      speak("Pomodoro paused.");
    } else {
      state.pomodoro.active = true;
      state.pomodoro.mode = "focus";
      state.pomodoro.endTime = Date.now() + state.pomodoro.focusMinutes * 60 * 1000;
      speak(`Focus mode: ${state.pomodoro.focusMinutes}m started!`);
    }
    saveState(state);
    updatePanelStats();
  }

  function checkTimers() {
    const now = Date.now();

    // Wall-clock accurate Pomodoro check (survives tab throttling)
    if (state.pomodoro.active && state.pomodoro.endTime > 0) {
      const remaining = state.pomodoro.endTime - now;
      if (remaining <= 0) {
        if (state.pomodoro.mode === "focus") {
          state.pomodoro.mode = "break";
          state.pomodoro.endTime = now + state.pomodoro.breakMinutes * 60 * 1000;
          speak("Focus complete! Drink water & stretch! 💧", 6000);
          playAudioBeep(880, 0.25);
        } else {
          state.pomodoro.active = false;
          state.pomodoro.endTime = 0;
          speak("Break over — ready for the next sprint!", 5000);
          playAudioBeep(660, 0.2);
        }
        saveState(state);
      }
    }

    // 10:00 & 15:00 scheduled snack / hydration break nudges
    if (state.snackReminders) {
      const d = new Date();
      const hh = d.getHours();
      const mm = d.getMinutes();
      const day = d.toISOString().slice(0, 10);
      if ((hh === 10 || hh === 15) && mm === 0) {
        const slot = `${day}_${hh}`;
        if (state.lastSnackSlot !== slot) {
          state.lastSnackSlot = slot;
          saveState(state);
          speak(hh === 10 ? "10:00 AM Snack & Water Break! 🍎💧" : "3:00 PM Afternoon Recharge Break! ☕🍪", 7000);
          playAudioBeep(720, 0.18);
        }
      }
    }

    updatePanelStats();
  }

  // =========================================================================
  // 12. CONTROL PANEL & PROMINENT HIDE/SHOW ALL BUTTON
  // =========================================================================
  function updateHiddenVisibility() {
    mainActor.classList.toggle("pc-hidden-all", state.hidden);
    runtime.friends.forEach((f) => f.el.classList.toggle("pc-hidden-all", state.hidden));
    if (runtime.ball && runtime.ball.el) {
      runtime.ball.el.style.display = state.hidden ? "none" : "block";
    }
    runtime.treats.forEach((t) => {
      t.el.style.display = state.hidden ? "none" : "block";
    });
    hideAllBtn.textContent = state.hidden ? "👁 Show All" : "🙈 Hide All";
  }

  function toggleHideAll() {
    state.hidden = !state.hidden;
    saveState(state);
    updateHiddenVisibility();
    if (!state.hidden) {
      speak("I'm back!");
    }
  }

  const statHappiness = el("span", { text: `❤️ ${state.happiness}%` });
  const statTreats = el("span", { text: `🦴 ${state.dailyTreats} today` });
  const statPomo = el("span", { className: "pc-pomo-badge", text: "⏱ Off" });

  const breedSelect = el("select", { className: "pc-select" });
  Object.values(BREEDS).forEach((b) => {
    breedSelect.appendChild(el("option", { value: b.id, text: `${b.label} (${b.species})` }));
  });
  breedSelect.value = state.breed;
  breedSelect.addEventListener("change", () => {
    state.breed = normalizeBreed(breedSelect.value);
    saveState(state);
    renderMainPet();
    speak(`Switched to ${BREEDS[state.breed].label}!`);
  });

  const heroSelect = el("select", { className: "pc-select" });
  Object.values(HERO_PRESETS).forEach((h) => {
    heroSelect.appendChild(el("option", { value: h.id, text: h.label }));
  });
  heroSelect.value = state.hero;
  heroSelect.addEventListener("change", () => {
    state.hero = heroSelect.value;
    saveState(state);
    renderMainPet();
    if (state.hero !== "none") {
      speak(`${HERO_PRESETS[state.hero].label} suit equipped!`);
    }
  });

  const pomoBtn = el("button", { className: "pc-action-btn", text: "⏱ Start Pomodoro", onClick: togglePomodoro });

  const panel = el("div", { className: "pc-panel" }, [
    el("div", { className: "pc-panel-header" }, [
      el("span", { text: "🐾 Puppy Companion" }),
      el("button", {
        className: "pc-action-btn",
        text: "✕",
        onClick: () => {
          state.dockOpen = false;
          panel.classList.remove("pc-open");
          saveState(state);
        }
      })
    ]),
    el("div", { className: "pc-stat-row" }, [statHappiness, statTreats, statPomo]),
    el("div", { className: "pc-field" }, [
      el("label", { text: "Species & Breed (17)" }),
      breedSelect
    ]),
    el("div", { className: "pc-field" }, [
      el("label", { text: "Hero / Villain Costume" }),
      heroSelect
    ]),
    el("div", { className: "pc-grid" }, [
      el("button", { className: "pc-action-btn", text: "🎾 Throw Ball", onClick: () => throwBall() }),
      el("button", { className: "pc-action-btn", text: "🦴 Drop Treat", onClick: () => dropTreat() }),
      el("button", { className: "pc-action-btn pc-accent", text: "⚡ Trigger Power", onClick: triggerHeroPower }),
      pomoBtn,
      el("button", { className: "pc-action-btn", text: "🦸 Avengers Mode", onClick: () => triggerAssemble("avengers") }),
      el("button", { className: "pc-action-btn", text: "🦇 Justice League", onClick: () => triggerAssemble("justice_league") }),
      el("button", {
        className: "pc-action-btn",
        text: "➕ Add Friend",
        onClick: () => {
          const keys = Object.keys(BREEDS);
          const randomBreed = keys[Math.floor(Math.random() * keys.length)];
          addFriend(randomBreed, "none");
        }
      }),
      el("button", { className: "pc-action-btn", text: "🧹 Clear Friends", onClick: clearFriends }),
      el("button", { className: "pc-action-btn", text: "🦎 Visitor Cameo", onClick: spawnVisitor }),
      el("button", { className: "pc-action-btn", text: "📸 Photo PNG", onClick: exportPhotoBoothPNG })
    ])
  ]);

  const hideAllBtn = el("button", {
    className: "pc-btn-pill",
    text: state.hidden ? "👁 Show All" : "🙈 Hide All",
    onClick: toggleHideAll
  });

  const menuBtn = el("button", {
    className: "pc-btn-pill pc-primary",
    text: "🐾 Controls",
    onClick: () => {
      state.dockOpen = !state.dockOpen;
      panel.classList.toggle("pc-open", state.dockOpen);
      saveState(state);
    }
  });

  const fabBar = el("div", { className: "pc-fab-bar" }, [hideAllBtn, menuBtn]);
  attachInteractiveHover(panel);
  attachInteractiveHover(fabBar);
  shadow.appendChild(panel);
  shadow.appendChild(fabBar);

  function updatePanelControls() {
    breedSelect.value = state.breed;
    heroSelect.value = state.hero;
    panel.classList.toggle("pc-open", state.dockOpen);
  }

  function updatePanelStats() {
    statHappiness.textContent = `❤️ ${state.happiness}%`;
    statTreats.textContent = `🦴 ${state.dailyTreats} today`;
    if (state.pomodoro.active && state.pomodoro.endTime > Date.now()) {
      const sec = Math.ceil((state.pomodoro.endTime - Date.now()) / 1000);
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      statPomo.textContent = `⏱ ${state.pomodoro.mode === "focus" ? "F" : "B"} ${m}:${s}`;
      pomoBtn.textContent = "⏹ Stop Pomodoro";
    } else {
      statPomo.textContent = "⏱ Off";
      pomoBtn.textContent = "⏱ Start Pomodoro";
    }
  }

  // =========================================================================
  // 13. DETERMINISTIC PHYSICS & AI MOVEMENT LOOP
  // =========================================================================
  let lastFrame = performance.now();
  let wanderCooldown = 2500;

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (!state.hidden) {
      const floorY = window.innerHeight - 26;
      const maxX = Math.max(80, window.innerWidth - 140);

      // 1) Update Fetch Ball Physics
      if (runtime.ball) {
        const b = runtime.ball;
        if (!b.caught) {
          b.vy += 28 * dt; // gravity
          b.x += b.vx * (dt * 60);
          b.y += b.vy * (dt * 60);

          // Wall bounce
          if (b.x < 12) {
            b.x = 12;
            b.vx = Math.abs(b.vx) * 0.78;
          } else if (b.x > window.innerWidth - 36) {
            b.x = window.innerWidth - 36;
            b.vx = -Math.abs(b.vx) * 0.78;
          }

          // Floor bounce + friction
          if (b.y >= floorY) {
            b.y = floorY;
            if (Math.abs(b.vy) > 1.8) {
              b.vy = -b.vy * 0.62;
            } else {
              b.vy = 0;
            }
            b.vx *= 0.95;
          }

          b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;

          // Pet chases the ball!
          runtime.targetX = Math.max(10, Math.min(maxX, b.x - 54));

          // Check catch
          const dist = Math.hypot((runtime.x + 64) - (b.x + 12), (window.innerHeight - 40) - (b.y + 12));
          if (dist < 46 && b.y > floorY - 36) {
            b.caught = true;
            boostHappiness(4);
            playAudioBeep(780, 0.08);
            speak("Got the ball! 🎾");
            runtime.mood = "happy";
            renderMainPet();
            // Leave ball resting next to pet for 12s before auto-clearing
            b.el.style.transform = `translate3d(${runtime.x + 92}px, ${floorY}px, 0)`;
            setTimeout(() => {
              if (runtime.ball === b && b.caught) {
                b.el.remove();
                runtime.ball = null;
                runtime.mood = "idle";
                renderMainPet();
              }
            }, 12000);
          }
        }
      }

      // 2) Check Treats Seeking & Eating
      if (runtime.treats.length > 0 && (!runtime.ball || runtime.ball.caught)) {
        const nearest = runtime.treats[0];
        runtime.targetX = Math.max(10, Math.min(maxX, nearest.x - 58));
        if (Math.abs((runtime.x + 64) - nearest.x) < 34) {
          nearest.el.remove();
          runtime.treats.shift();
          state.dailyTreats += 1;
          boostHappiness(8);
          playAudioBeep(620, 0.1);
          speak("Yum!! Thank you! 😋");
          spawnVFX(nearest.x, window.innerHeight - 36, "#FBBF24", 46);
        }
      }

      // 3) Main Pet Horizontal Movement
      if (runtime.targetX !== null) {
        const dx = runtime.targetX - runtime.x;
        if (Math.abs(dx) > 5) {
          const speed = (runtime.ball && !runtime.ball.caught) ? 280 : 140;
          const step = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
          runtime.x += step;
          runtime.facingLeft = dx < 0;
          mainActor.classList.add("pc-walking");
        } else {
          runtime.targetX = null;
          mainActor.classList.remove("pc-walking");
        }
      } else {
        mainActor.classList.remove("pc-walking");
        wanderCooldown -= dt * 1000;
        if (wanderCooldown <= 0) {
          wanderCooldown = 4500 + Math.random() * 5500;
          if (Math.random() > 0.35) {
            runtime.targetX = Math.max(20, Math.min(maxX, runtime.x + (Math.random() * 340 - 170)));
          }
        }
      }

      runtime.x = Math.max(10, Math.min(maxX, runtime.x));
      mainActor.style.transform = `translate3d(${runtime.x}px, 0, 0)`;
      mainActor.classList.toggle("pc-facing-left", runtime.facingLeft);

      // 4) Friends Follow / Autonomous Patrol
      runtime.friends.forEach((f, idx) => {
        const desired = Math.max(10, Math.min(maxX, runtime.x + (idx + 1) * 92 * (idx % 2 === 0 ? -1 : 1)));
        const fdx = desired - f.x;
        if (Math.abs(fdx) > 12) {
          f.x += Math.sign(fdx) * Math.min(Math.abs(fdx), 130 * dt);
          f.facingLeft = fdx < 0;
          f.el.classList.add("pc-walking");
        } else {
          f.el.classList.remove("pc-walking");
        }
        f.el.style.transform = `translate3d(${f.x}px, 0, 0)`;
        f.el.classList.toggle("pc-facing-left", f.facingLeft);
      });
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 14. CROSS-TAB SYNC & TEST HOOKS
  // =========================================================================
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    state = loadState();
    renderMainPet();
    syncFriendsDOM();
    updatePanelControls();
    updatePanelStats();
    updateHiddenVisibility();
  });

  window.addEventListener("resize", () => {
    const maxX = Math.max(80, window.innerWidth - 140);
    runtime.x = Math.min(runtime.x, maxX);
  });

  // Public API / Playwright Test Hooks
  window.__PUPPY_COMPANION__ = {
    getState: () => structuredCloneCompat(state),
    getBreeds: () => Object.keys(BREEDS),
    getHeroes: () => Object.keys(HERO_PRESETS),
    setBreed: (id) => {
      state.breed = normalizeBreed(id);
      saveState(state);
      renderMainPet();
      updatePanelControls();
    },
    setHero: (id) => {
      state.hero = HERO_PRESETS[id] ? id : "none";
      saveState(state);
      renderMainPet();
      updatePanelControls();
    },
    throwBall,
    dropTreat,
    triggerHeroPower,
    triggerAssemble,
    addFriend,
    clearFriends,
    spawnVisitor,
    togglePomodoro,
    toggleHideAll,
    exportPhotoBoothPNG,
    speak
  };

  // =========================================================================
  // 15. BOOTSTRAP
  // =========================================================================
  function mount() {
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", mount, { once: true });
      return;
    }
    document.body.appendChild(host);
    renderMainPet();
    syncFriendsDOM();
    updatePanelControls();
    updatePanelStats();
    updateHiddenVisibility();
    setInterval(checkTimers, 1000);
    requestAnimationFrame(tick);
    setTimeout(() => {
      if (!state.hidden) {
        speak(`Hi! ${state.name} is ready to hang out! 🐾`);
      }
    }, 600);
  }

  mount();
})();
