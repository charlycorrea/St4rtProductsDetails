/* ST4RT Product Details — Accordion
   - (+) abre, (−) cierra
   - Comportamiento tipo “single open” (abre uno y cierra los demás)
*/
(function () {
  function initAccordion(root) {
    const acc = root.querySelector("[data-pd-accordion]");
    if (!acc) return;

    const toggles = Array.from(acc.querySelectorAll("[data-pd-toggle]"));
    const panels = Array.from(acc.querySelectorAll("[data-pd-panel]"));

    function closeAll(exceptId) {
      panels.forEach((p) => {
        const isTarget = exceptId && p.id === exceptId;
        if (!isTarget) p.removeAttribute("data-open");
      });

      toggles.forEach((btn) => {
        const controls = btn.getAttribute("aria-controls");
        const expanded = exceptId && controls === exceptId;
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");

        const sign = btn.querySelector("[data-pd-sign]");
        if (sign) sign.textContent = expanded ? "−" : "+";
      });
    }

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? acc.querySelector("#" + CSS.escape(panelId)) : null;
        if (!panel) return;

        const isOpen = panel.hasAttribute("data-open");

        if (isOpen) {
          panel.removeAttribute("data-open");
          btn.setAttribute("aria-expanded", "false");
          const sign = btn.querySelector("[data-pd-sign]");
          if (sign) sign.textContent = "+";
        } else {
          closeAll(panelId);
          panel.setAttribute("data-open", "");
          btn.setAttribute("aria-expanded", "true");
          const sign = btn.querySelector("[data-pd-sign]");
          if (sign) sign.textContent = "−";
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-st4rt-pd]").forEach(initAccordion);
  });
})();