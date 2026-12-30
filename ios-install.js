
/* Community Shield - Always Visible iPhone Install Button */
(() => {
  function init() {
    const androidButton = document.getElementById("installApp");
    if (!androidButton) return;

    if (document.getElementById("cs-iphone-install")) return;

    const iphoneButton = document.createElement("button");
    iphoneButton.id = "cs-iphone-install";
    iphoneButton.type = "button";
    iphoneButton.className = androidButton.className;
    iphoneButton.textContent = " تثبيت iPhone";

    iphoneButton.style.display = "inline-flex";
    iphoneButton.style.visibility = "visible";
    iphoneButton.style.opacity = "1";
    iphoneButton.style.marginInlineStart = "8px";

    androidButton.insertAdjacentElement("afterend", iphoneButton);

    iphoneButton.addEventListener("click", () => {
      const modal = document.getElementById("cs-ios-install-modal");

      if (modal) {
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("cs-ios-modal-open");
      } else {
        alert(
          "لتثبيت درع المجتمع على iPhone:\n\n" +
          "1. افتح المنصة باستخدام Safari.\n" +
          "2. اضغط زر المشاركة.\n" +
          "3. اختر إضافة إلى الشاشة الرئيسية.\n" +
          "4. اضغط إضافة."
        );
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
