(() => {
  "use strict";

  const STAGE_DATA = {
    "cold-splice": {
      src: "assets/cold-splice-flood.png",
      alt: "COLD SPLICE 1974 deep-sea bathysphere porthole floodlight capture",
      genre: "Horror-Mystery · 1974 Deep-Sea Analog",
      caption: "Splice subsea trunks at 1,400m. Catch the 19 Hz Mimic before you flip the floodlight.",
      href: "https://0xsmiley.itch.io/cold-splice?src=rivetbox_site",
    },
    sunbreak: {
      src: "assets/sunbreak-eclipse.png",
      alt: "SUNBREAK Eclipse Zenith 3D gameplay capture",
      genre: "Racing · 3D Solar-Glider Roguelite",
      caption: "Carve the horizon across 5 procedural biomes at 680+ KM/H.",
      href: "https://0xsmiley.itch.io/sunbreak?src=rivetbox_site",
    },
    counterweight: {
      src: "assets/counterweight-torque.png",
      alt: "COUNTERWEIGHT 120Hz brass balance scale gameplay capture",
      genre: "Strategy · Tabletop Balance Roguelite",
      caption: "Inspect forged weights, play the Broker, and master 120Hz lever torque.",
      href: "https://0xsmiley.itch.io/counterweight?src=rivetbox_site",
    },
    jankjet: {
      src: "assets/jankjet-action.png",
      alt: "JANKJET twin-thruster crate smash gameplay capture",
      genre: "Action · Physics Rage-Incremental",
      caption: "Smash crates, bank scrap after every crash, and climb 1,000m to orbit.",
      href: "https://0xsmiley.itch.io/jankjet?src=rivetbox_site",
    },
  };

  // Hero stage switcher
  const stageImg = document.getElementById("stage-image");
  const stageGenre = document.getElementById("stage-genre");
  const stageCaption = document.getElementById("stage-caption");
  const stageLink = document.getElementById("stage-play-link");
  const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));

  function activateStage(gameKey) {
    const item = STAGE_DATA[gameKey];
    if (!item || !stageImg) return;
    stageImg.src = item.src;
    stageImg.alt = item.alt;
    stageGenre.textContent = item.genre;
    stageCaption.textContent = item.caption;
    stageLink.href = item.href;
    stageTabs.forEach((tab) => {
      const selected = tab.dataset.game === gameKey;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateStage(tab.dataset.game));
  });

  // Gallery filter
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxDownload = document.getElementById("lightbox-download");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeTriggers = Array.from(document.querySelectorAll("[data-lightbox-close]"));

  const allLightboxItems = [];
  const seenSrc = new Set();
  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    const src = el.getAttribute("data-lightbox-src");
    const title = el.getAttribute("data-lightbox-title") || "";
    if (src && !seenSrc.has(src)) {
      seenSrc.add(src);
      allLightboxItems.push({ src, title });
    }
  });

  let currentIndex = 0;
  let lastFocus = null;

  function renderLightbox(index) {
    if (!allLightboxItems.length) return;
    currentIndex = (index + allLightboxItems.length) % allLightboxItems.length;
    const item = allLightboxItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title;
    lightboxDownload.href = item.src;
    lightboxDownload.setAttribute("download", item.src.split("/").pop() || "rivetbox-screenshot.png");
  }

  function openLightbox(src) {
    const idx = allLightboxItems.findIndex((item) => item.src === src);
    lastFocus = document.activeElement;
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.getAttribute("data-lightbox-src"));
    });
  });

  prevBtn.addEventListener("click", () => renderLightbox(currentIndex - 1));
  nextBtn.addEventListener("click", () => renderLightbox(currentIndex + 1));
  closeTriggers.forEach((el) => el.addEventListener("click", closeLightbox));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderLightbox(currentIndex - 1);
    if (event.key === "ArrowRight") renderLightbox(currentIndex + 1);
  });

  // Plaintext Press Fact Sheet copy button
  const copyBtn = document.getElementById("copy-facts-btn");
  const copyLabel = document.getElementById("copy-facts-label");
  const PLAINTEXT_FACTS = [
    "RIVETBOX STUDIO — PRESS FACT SHEET",
    "Official Arcade & Press Kit: https://s54r.github.io/rivetbox/",
    "Founded: 2026 | Asset Policy: 100% Zero-AI (Custom GLSL, Procedural Geometry & WebAudio)",
    "Release Roadmap: Steam & PS5 Candidate (COLD SPLICE) · Steam Next Fest June 2027",
    "",
    "LIVE BROWSER TITLES (FREE HTML5):",
    "1. COLD SPLICE (Horror-Mystery / 1974 Deep-Sea Analog · Steam + PS5 Candidate)",
    "   Play: https://0xsmiley.itch.io/cold-splice?src=rivetbox_site",
    "   Specs: Three.js + 1974 PS1/CRT GLSL shaders, procedural deep-sea DSP, 173 KB zipped bundle",
    "",
    "2. SUNBREAK (Racing / 3D Solar-Glider Roguelite)",
    "   Play: https://0xsmiley.itch.io/sunbreak?src=rivetbox_site",
    "   Specs: Three.js + Custom GLSL, 5 biomes, 18 Sector Rig modules, 1280x720/800 60fps",
    "",
    "3. COUNTERWEIGHT (Strategy / Tabletop Balance Roguelite)",
    "   Play: https://0xsmiley.itch.io/counterweight?src=rivetbox_site",
    "   Specs: Procedural Canvas 2D, 120Hz balance physics, 18 Vault Relics, ~51KB bundle",
    "",
    "4. JANKJET (Action / Physics Rage-Incremental)",
    "   Play: https://0xsmiley.itch.io/jankjet?src=rivetbox_site",
    "   Specs: Procedural Canvas 2D, 120Hz twin-thruster physics, 1,000m climb, Steam Deck L2/R2",
    "",
    "Creator Rights: Monetized videos, reviews, and livestreams are expressly permitted.",
  ].join("\n");

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PLAINTEXT_FACTS);
        copyLabel.textContent = "Copied Fact Sheet";
        setTimeout(() => {
          copyLabel.textContent = "Copy Plaintext Fact Sheet";
        }, 2400);
      } catch {
        copyLabel.textContent = "Press Kit Ready Above";
      }
    });
  }
})();
