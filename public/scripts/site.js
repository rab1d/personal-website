// site.js — shared vanilla JS: theme, fontpair, parallax, cursor, modals
(function () {
  // ── Persisted preferences ──────────────────────────────────────────────
  const root = document.documentElement;
  const saved = (() => { try { return JSON.parse(localStorage.getItem("arafat-prefs") || "{}"); } catch { return {}; } })();
  const prefs = Object.assign({ theme: "light", fontpair: "editorial" }, saved);
  root.setAttribute("data-theme", prefs.theme);
  root.setAttribute("data-fontpair", prefs.fontpair);
  function save() { localStorage.setItem("arafat-prefs", JSON.stringify(prefs)); }
  window.__arafat = {
    prefs, save,
    setTheme(t) { prefs.theme = t; root.setAttribute("data-theme", t); save(); },
    setFont(f)  { prefs.fontpair = f; root.setAttribute("data-fontpair", f); save(); }
  };

  // ── Cursor follower ────────────────────────────────────────────────────
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  document.body.appendChild(cursor);
  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;
  document.addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; cursor.classList.add("visible"); });
  document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
  function loop() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();
  function hookHovers() {
    document.querySelectorAll("a, button, .project, .vlog-card, [data-hover]").forEach(el => {
      if (el.dataset.hookd) return; el.dataset.hookd = "1";
      el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
  }
  hookHovers();
  window.__hookHovers = hookHovers;

  // ── Parallax on hero memoji ───────────────────────────────────────────
  const stage = document.querySelector(".memoji-stage");
  if (stage) {
    const blobs = stage.querySelectorAll(".memoji-blob");
    const chips = stage.querySelectorAll(".orbit-chip");
    const disc  = stage.querySelector(".memoji-disc");
    document.addEventListener("mousemove", e => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - (rect.left + rect.width / 2)) / window.innerWidth);
      const ny = ((e.clientY - (rect.top + rect.height / 2)) / window.innerHeight);
      blobs.forEach((b, i) => {
        const m = (i + 1) * 14;
        b.style.transform = `translate(${nx * m}px, ${ny * m}px)`;
      });
      chips.forEach((c, i) => {
        const m = 10 + (i % 2) * 6;
        c.style.transform = `translate(${nx * m}px, ${ny * m}px)`;
      });
      if (disc) disc.style.transform = `translate(${nx * 6}px, ${ny * 6}px)`;
    });
    setTimeout(() => stage.classList.add("entered"), 50);
  }

  // ── Scroll-driven reveals ─────────────────────────────────────────────
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach(el => io.observe(el));

  // ── Project modals ────────────────────────────────────────────────────
  let backdrop = document.querySelector(".modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-hd">
          <div class="eyebrow" data-modal-eyebrow></div>
          <button class="modal-close" aria-label="Close">✕</button>
        </div>
        <div class="modal-body" data-modal-body></div>
      </div>`;
    document.body.appendChild(backdrop);
  }
  const closeModal = () => { backdrop.classList.remove("open"); document.body.style.overflow = ""; };
  backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
  backdrop.querySelector(".modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  function openProjectModal(p) {
    backdrop.querySelector("[data-modal-eyebrow]").textContent = p.eyebrow;
    const cta = p.link ? `<a class="project-cta" href="${p.link}">Read the full case <span class="arrow">→</span></a>` : "";
    backdrop.querySelector("[data-modal-body]").innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.subtitle}</p>
      <div class="project-meta">
        ${p.meta.map(m => `<div class="meta-item"><span class="meta-k">${m.k}</span><span class="meta-v">${m.v}</span></div>`).join("")}
      </div>
      <div style="margin-top:28px;">${cta}</div>
    `;
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  window.__openProjectModal = openProjectModal;

  document.querySelectorAll(".project[data-project-id]").forEach(el => {
    el.addEventListener("click", e => {
      if (e.target.closest(".project-cta")) return;
      e.preventDefault();
      const id = el.dataset.projectId;
      const p = (window.PROJECTS || []).find(x => x.id === id);
      if (p) openProjectModal(p);
    });
  });
})();
