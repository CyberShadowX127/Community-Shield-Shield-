/* Community Shield iOS PWA install helper */
(() => {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  const modal = document.getElementById("cs-ios-install-modal");
  if (!modal) return;

  const show = () => {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("cs-ios-modal-open");
  };
  const hide = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cs-ios-modal-open");
  };

  document.querySelectorAll("[data-cs-install]").forEach(button => {
    button.addEventListener("click", () => {
      if (isIOS && !isStandalone) show();
      else if (isStandalone) alert("درع المجتمع مثبت بالفعل على جهازك.");
      else document.dispatchEvent(new CustomEvent("communityshield:install-request"));
    });
  });

  document.getElementById("cs-ios-install-close")?.addEventListener("click", hide);
  modal.addEventListener("click", event => {
    if (event.target === modal) hide();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) hide();
  });
})();
