(function () {
  "use strict";

  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const printBtn = document.getElementById("printBtn");
  const menuBtn = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const tocSearch = document.getElementById("tocSearch");
  const refSearch = document.getElementById("refSearch");
  const progressEl = document.getElementById("readingProgress");
  const popover = document.getElementById("citePopover");
  const lightbox = document.getElementById("svgLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncIframeThemes(theme) {
    document.querySelectorAll("iframe.chart-frame").forEach((frame) => {
      try {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ theme }, "*");
        }
      } catch (_) {}
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("cmi-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
    syncIframeThemes(theme);
  }

  function initTheme() {
    const saved = localStorage.getItem("cmi-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    }
  }

  function initIframes() {
    const frames = document.querySelectorAll("iframe.chart-frame");
    frames.forEach((frame) => {
      frame.addEventListener("load", () => {
        syncIframeThemes(currentTheme());
        try {
          const doc = frame.contentDocument;
          if (doc && doc.documentElement) {
            const h = doc.documentElement.scrollHeight;
            if (h > 200) frame.style.height = `${h + 16}px`;
          }
        } catch (_) {}
      });
    });

    window.addEventListener("message", (event) => {
      const msg = event && event.data;
      if (msg && msg.type === "cmi-chart-height" && msg.id && msg.height) {
        const target = document.querySelector(`iframe.chart-frame[data-chart-id="${msg.id}"]`);
        if (target) {
          target.style.height = `${Math.max(360, Number(msg.height))}px`;
        }
      }
    });
  }

  function initMath() {
    if (typeof renderMathInElement === "function") {
      renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function initCitationPopovers() {
    if (!popover) return;
    const links = document.querySelectorAll("a.cite-link");
    links.forEach((link) => {
      const show = (evt) => {
        const targetId = link.getAttribute("href")?.slice(1);
        const refLi = targetId ? document.getElementById(targetId) : null;
        if (!refLi) return;
        const num = link.textContent.trim();
        popover.innerHTML = `<span class="cite-popover-num">${num}</span>${refLi.innerHTML}`;
        popover.classList.add("visible");
        const pad = 12;
        const rect = popover.getBoundingClientRect();
        let x = (evt.clientX || link.getBoundingClientRect().left) + 12;
        let y = (evt.clientY || link.getBoundingClientRect().top) - rect.height - 10;
        if (x + rect.width + pad > window.innerWidth) x = Math.max(pad, window.innerWidth - rect.width - pad);
        if (y < pad) y = Math.min(window.innerHeight - rect.height - pad, (evt.clientY || link.getBoundingClientRect().bottom) + 14);
        popover.style.left = `${x}px`;
        popover.style.top = `${y}px`;
      };
      link.addEventListener("mouseenter", show);
      link.addEventListener("focus", show);
      link.addEventListener("mouseleave", () => popover.classList.remove("visible"));
      link.addEventListener("blur", () => popover.classList.remove("visible"));
    });
  }

  function initLightbox() {
    if (!lightbox || !lightboxImg) return;
    const open = (src, alt) => {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "Expanded figure illustration";
      lightbox.classList.add("open");
    };
    const close = () => lightbox.classList.remove("open");

    document.querySelectorAll(".figure-svg-img").forEach((img) => {
      img.addEventListener("click", () => open(img.getAttribute("src"), img.getAttribute("alt")));
    });
    document.querySelectorAll("[data-zoom-src]").forEach((btn) => {
      btn.addEventListener("click", () => open(btn.getAttribute("data-zoom-src"), btn.getAttribute("data-zoom-alt")));
    });
    if (lightboxClose) lightboxClose.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function initMobileMenu() {
    const closeMenu = () => {
      sidebar?.classList.remove("open");
      backdrop?.classList.remove("open");
    };
    menuBtn?.addEventListener("click", () => {
      const isOpen = sidebar?.classList.toggle("open");
      backdrop?.classList.toggle("open", Boolean(isOpen));
    });
    backdrop?.addEventListener("click", closeMenu);
    document.querySelectorAll("#tocList a").forEach((a) => a.addEventListener("click", closeMenu));
  }

  function initFilters() {
    if (tocSearch) {
      const tocItems = Array.from(document.querySelectorAll("#tocList li"));
      tocSearch.addEventListener("input", () => {
        const q = tocSearch.value.trim().toLowerCase();
        tocItems.forEach((li) => {
          li.style.display = !q || li.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      });
    }
    if (refSearch) {
      const refItems = Array.from(document.querySelectorAll("#referencesList li"));
      refSearch.addEventListener("input", () => {
        const q = refSearch.value.trim().toLowerCase();
        refItems.forEach((li) => {
          li.style.display = !q || li.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      });
    }
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll("#tocList a"));
    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute("href")?.slice(1);
      if (id) map.set(id, a);
    });
    const targets = Array.from(map.keys()).map((id) => document.getElementById(id)).filter(Boolean);
    if ("IntersectionObserver" in window && targets.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              links.forEach((l) => l.classList.remove("active"));
              map.get(entry.target.id)?.classList.add("active");
            }
          });
        },
        { rootMargin: "-15% 0px -75% 0px", threshold: 0 }
      );
      targets.forEach((t) => obs.observe(t));
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!progressEl) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressEl.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100).toFixed(1) : 0}%`;
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initIframes();
    initMath();
    initCitationPopovers();
    initLightbox();
    initMobileMenu();
    initFilters();
    initScrollSpy();
    printBtn?.addEventListener("click", () => window.print());
  });
})();