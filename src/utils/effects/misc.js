import VanillaTilt from "vanilla-tilt";

/** Vanilla Tilt on every [data-tilt] element. */
export function initTilt(root = document) {
  const els = Array.from(root.querySelectorAll("[data-tilt]"));
  if (els.length) VanillaTilt.init(els);
  return () => els.forEach((el) => el.vanillaTilt?.destroy());
}

/** Count-up numbers for ".counter" elements (jquery.counterup replacement). */
export function initCounters(root = document) {
  const els = Array.from(root.querySelectorAll(".counter"));
  if (!els.length) return () => {};
  const timers = new Set();

  const run = (el) => {
    const original = el.textContent.trim();
    const target = parseFloat(original.replace(/,/g, ""));
    if (Number.isNaN(target)) return;
    const hasComma = /\d,\d/.test(original);
    const decimals = (original.split(".")[1] || "").replace(/\D/g, "").length;
    const steps = 100; // time 1000ms / delay 10ms
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      let value = ((target * i) / steps).toFixed(decimals);
      if (hasComma) value = Number(value).toLocaleString("en-US", { minimumFractionDigits: decimals });
      el.textContent = i >= steps ? original : value;
      if (i >= steps) {
        clearInterval(id);
        timers.delete(id);
      }
    }, 10);
    timers.add(id);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        run(entry.target);
        io.unobserve(entry.target);
      }
    });
  });
  els.forEach((el) => io.observe(el));
  return () => {
    io.disconnect();
    timers.forEach(clearInterval);
  };
}

/** Looping typewriter effect for ".typing" (footer) and ".typings" (hero) headings. */
export function initTyping(root = document) {
  const timeouts = new Set();
  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timeouts.delete(id);
      fn();
    }, ms);
    timeouts.add(id);
  };

  root.querySelectorAll(".typing, .typings").forEach((el) => {
    const text = el.dataset.text || el.textContent.trim();
    if (!text) return;
    const cycle = () => {
      let i = 0;
      el.textContent = "";
      const typeChar = () => {
        el.textContent = text.substring(0, i + 1);
        i += 1;
        if (i < text.length) later(typeChar, 200);
        else later(cycle, 1000);
      };
      typeChar();
    };
    cycle();
  });
  return () => timeouts.forEach(clearTimeout);
}

/**
 * Delegated click handlers that replace the template's inline/jQuery handlers:
 * - booking tabs  (<button class="tab" data-tab="hotel">  ->  #hotel.add-bg)
 * - bootstrap tabs (<a class="nav-link" data-bs-toggle="tab" href="#grid">)
 * - empty "#" links (prevent jumping to the top)
 */
export function initDomEvents() {
  const onClick = (e) => {
    const bookingTab = e.target.closest(".tab[data-tab]");
    if (bookingTab) {
      document.querySelectorAll(".tab[data-tab]").forEach((t) => t.classList.remove("active"));
      bookingTab.classList.add("active");
      document.querySelectorAll(".add-bg").forEach((box) => box.classList.remove("active"));
      document.getElementById(bookingTab.dataset.tab)?.classList.add("active");
      return;
    }

    const bsTab = e.target.closest('[data-bs-toggle="tab"]');
    if (bsTab) {
      e.preventDefault();
      const target = bsTab.getAttribute("data-bs-target") || bsTab.getAttribute("href");
      const pane = target && document.querySelector(target);
      const list = bsTab.closest('[role="tablist"], .nav') || document;
      list.querySelectorAll('[data-bs-toggle="tab"]').forEach((l) => {
        l.classList.remove("active");
        l.setAttribute("aria-selected", "false");
      });
      bsTab.classList.add("active");
      bsTab.setAttribute("aria-selected", "true");
      if (pane) {
        Array.from(pane.parentElement.children).forEach((p) => p.classList.remove("active", "show"));
        pane.classList.add("active", "show");
      }
      return;
    }

    const emptyLink = e.target.closest('a[href="#"]');
    if (emptyLink) e.preventDefault();
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
