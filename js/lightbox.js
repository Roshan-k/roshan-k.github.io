(function () {
  var imgs = document.querySelectorAll(".sq-shot__frame img");
  if (!imgs.length || typeof HTMLDialogElement === "undefined") return;

  var dialog = document.createElement("dialog");
  dialog.className = "sq-lightbox";
  dialog.setAttribute("aria-label", "Full-size screenshot");
  var close = document.createElement("button");
  close.type = "button";
  close.className = "sq-lightbox__close";
  close.innerHTML = 'Close <span aria-hidden="true">&times;</span>';
  var big = document.createElement("img");
  big.alt = "";
  dialog.appendChild(close);
  dialog.appendChild(big);
  document.body.appendChild(dialog);

  var opener = null;
  var byKey = false;

  function open(img, key) {
    opener = img;
    byKey = !!key;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    big.width = img.naturalWidth || img.width;
    big.height = img.naturalHeight || img.height;
    dialog.showModal();
    close.focus();
  }

  function shut() { if (dialog.open) dialog.close(); }

  dialog.addEventListener("close", function () {
    big.removeAttribute("src");
    if (!opener) return;
    if (!byKey) {
      opener.classList.add("no-ring");
      opener.addEventListener("blur", function off() { this.classList.remove("no-ring"); this.removeEventListener("blur", off); });
    }
    opener.focus({ preventScroll: true });
  });
  close.addEventListener("click", shut);
  dialog.addEventListener("click", function (e) { if (e.target === dialog) shut(); });

  imgs.forEach(function (img) {
    img.setAttribute("data-zoom", "");
    var icon = document.createElement("span");
    icon.className = "sq-zoom-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" focusable="false"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    img.parentNode.appendChild(icon);
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Open full size: " + img.alt);
    img.addEventListener("click", function () { open(img, false); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img, true); }
    });
  });
})();
