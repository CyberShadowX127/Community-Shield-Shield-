/* Community Shield - Android & iPhone Install Buttons */
(() => {
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  const androidButton = document.getElementById("installApp");
  const modal = document.getElementById("cs-ios-install-modal");

  if (!androidButton || !modal) return;

  // Create dedicated iPhone install button
  if (!document.getElementById("cs-iphone-install")) {
    const iphoneButton = document.createElement("button");

    iphoneButton.id = "cs-iphone-install";
    iphoneButton.type = "button";
    iphoneButton.className = androidButton.className;
    iphoneButton.textContent = " تثبيت iPhone";
    iphoneButton.setAttribute("aria-label", "تعليمات تثبيت درع المجتمع على iPhone");

    androidButton.insertAdjacentElement("afterend", iphoneButton);

    iphoneButton.addEventListener("click", () => {
      if (isStandalone) {
        alert("تطبيق درع المجتمع مثبت بالفعل على جهازك.");
        return;
      }

      if (!isIOS) {
        alert("هذا الزر مخصص لأجهزة iPhone وiPad. استخدم زر تثبيت التطبيق لأندرويد.");
        return;
      }

      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("cs-ios-modal-open");
    });
  }

  const closeButton = document.getElementById("cs-ios-install-close");

  const hideModal = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cs-ios-modal-open");
  };

  closeButton?.addEventListener("click", hideModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) hideModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) hideModal();
  });
})();
