here
/* Community Shield - iPhone Install Controller */
(() => {
  "use strict";

  function initIOSInstall() {
    const iphoneButton = document.getElementById("cs-iphone-install");
    const modal = document.getElementById("cs-ios-install-modal");
    const closeButton = document.getElementById("cs-ios-install-close");

    if (!iphoneButton) {
      console.warn("Community Shield: iPhone button not found.");
      return;
    }

    if (iphoneButton.dataset.initialized === "true") return;
    iphoneButton.dataset.initialized = "true";

    iphoneButton.style.display = "inline-flex";
    iphoneButton.style.visibility = "visible";
    iphoneButton.style.opacity = "1";

    function openInstructions() {
      if (!modal) {
        alert(
          "تثبيت درع المجتمع على iPhone:\n\n" +
          "1. افتح المنصة باستخدام متصفح Safari على iPhone.\n" +
          "2. اضغط زر المشاركة.\n" +
          "3. اختر إضافة إلى الشاشة الرئيسية.\n" +
          "4. اضغط إضافة."
        );
        return;
      }

      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("cs-ios-modal-open");
    }

    function closeInstructions() {
      if (!modal) return;

      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("cs-ios-modal-open");
    }

    iphoneButton.addEventListener("click", openInstructions);

    if (closeButton) {
      closeButton.addEventListener("click", closeInstructions);
    }

    if (modal) {
      modal.addEventListener("click", event => {
        if (event.target === modal) {
          closeInstructions();
        }
      });
    }

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal && !modal.hidden) {
        closeInstructions();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIOSInstall);
  } else {
    initIOSInstall();
  }
})();
