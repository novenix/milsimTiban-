(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Top Scroll Progress & Simulated Altimeter (2108m -> 2087m)
  const progressBar = document.getElementById("scrollBar");
  const altimeter = document.getElementById("altimeterReadout");
  const stage = document.getElementById("dioramaStage");

  let isPointerOverStage = false;

  const updateOnScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (progressBar) {
      progressBar.style.width = `${(progress * 100).toFixed(1)}%`;
    }
    if (altimeter) {
      const alt = Math.round(2108 - progress * 21);
      altimeter.textContent = `COTA ${alt} m s.n.m.`;
    }
    // Gentle 3D camera glide on hero diorama while scrolling top viewport
    if (stage && !reducedMotion && !isPointerOverStage && window.scrollY < 760) {
      const t = window.scrollY / 760;
      const rx = 46 - t * 18;
      const rz = -8 + t * 8;
      const sc = 0.94 + t * 0.05;
      stage.style.setProperty("--rx", `${rx.toFixed(1)}deg`);
      stage.style.setProperty("--rz", `${rz.toFixed(1)}deg`);
      stage.style.setProperty("--sc", sc.toFixed(3));
    }
  };

  window.addEventListener("scroll", () => requestAnimationFrame(updateOnScroll), { passive: true });
  updateOnScroll();

  // 2. Interactive 3D Diorama Drag / Pointer Tilt & Day/Night Mode
  if (stage && !reducedMotion) {
    stage.addEventListener("pointerenter", () => { isPointerOverStage = true; });
    stage.addEventListener("pointerleave", () => {
      isPointerOverStage = false;
      stage.style.setProperty("--rx", "46deg");
      stage.style.setProperty("--rz", "-8deg");
    });
    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 .. 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;   // -0.5 .. 0.5
      const rx = 44 - ny * 22;
      const rz = -8 + nx * 24;
      stage.style.setProperty("--rx", `${rx.toFixed(1)}deg`);
      stage.style.setProperty("--rz", `${rz.toFixed(1)}deg`);
    });
  }

  const btnDay = document.getElementById("btnModeDay");
  const btnNight = document.getElementById("btnModeNight");
  if (btnDay && btnNight && stage) {
    btnDay.addEventListener("click", () => {
      stage.classList.remove("is-night");
      btnDay.classList.add("active");
      btnNight.classList.remove("active");
    });
    btnNight.addEventListener("click", () => {
      stage.classList.add("is-night");
      btnNight.classList.add("active");
      btnDay.classList.remove("active");
    });
  }

  // 3. Interactive 3D Terrain Pins (Real Elevation + Tactical Role)
  const pins = document.querySelectorAll(".pin-3d");
  const pinTitle = document.getElementById("pinTitle");
  const pinDesc = document.getElementById("pinDesc");
  const pinAlt = document.getElementById("pinAlt");

  pins.forEach((pin) => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      pins.forEach((p) => p.classList.remove("active"));
      pin.classList.add("active");
      if (pinTitle) pinTitle.textContent = pin.dataset.title || "";
      if (pinDesc) pinDesc.textContent = pin.dataset.desc || "";
      if (pinAlt) pinAlt.textContent = pin.dataset.alt || "";
    });
  });

  // 4. 3D Card Pointer Tilt on Desktop
  if (!reducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--card-rx", `${(-y * 8).toFixed(2)}deg`);
        card.style.setProperty("--card-ry", `${(x * 10).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--card-rx", "0deg");
        card.style.setProperty("--card-ry", "0deg");
      });
    });
  }

  // 5. Scroll-Reveal 3D Choreography for 10v10 Operations & 5v5 Submissions
  const revealTargets = document.querySelectorAll(".mission-3d-row, .sub-card");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in-view"));
  }

  // 6. Native <dialog> Fullscreen Map Lightbox with Backdrop Dismiss
  const modal = document.getElementById("mapModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalClose = document.getElementById("modalClose");

  if (modal && modalImg) {
    document.querySelectorAll("[data-zoom-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        modalImg.src = trigger.dataset.zoomSrc;
        modalImg.alt = trigger.dataset.zoomTitle || "Mapa táctico";
        if (modalTitle) modalTitle.textContent = trigger.dataset.zoomTitle || "Tablero Táctico";
        modal.showModal();
      });
    });

    if (modalClose) {
      modalClose.addEventListener("click", () => modal.close());
    }

    // Light dismiss when clicking outside modal box
    modal.addEventListener("click", (e) => {
      const rect = modal.getBoundingClientRect();
      const clickedOutside =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;
      if (clickedOutside) modal.close();
    });
  }

  // 7. Easy WhatsApp / Native Share Button
  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Operación Tibaná — Milsim Gelsoft 10 vs 10",
        text: "Mira el terreno real en 3D y las misiones Milsim que estamos armando en Tibaná:",
        url: window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (_) {
          // User cancelled share sheet
        }
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        const prev = shareBtn.textContent;
        shareBtn.textContent = "¡Link copiado!";
        setTimeout(() => { shareBtn.textContent = prev; }, 2200);
      } catch (_) {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareData.text + " " + window.location.href)}`, "_blank");
      }
    });
  }
})();
