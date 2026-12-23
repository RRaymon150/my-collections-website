(function () {
  var EMAIL = "hopeandtrust.dev@gmail.com";
  var copyButton = document.getElementById("copy-email");
  var statusNode = document.getElementById("copy-status");
  var emailNode = document.getElementById("email-address");

  function message(key, fallback) {
    if (window.SiteI18n && typeof window.SiteI18n.t === "function") {
      return window.SiteI18n.t(key) || fallback;
    }
    return fallback;
  }

  function showStatus(text) {
    if (statusNode) {
      statusNode.textContent = text;
    }
  }

  function selectEmail() {
    if (!emailNode || !window.getSelection) {
      return;
    }
    var range = document.createRange();
    range.selectNodeContents(emailNode);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function fallbackCopy() {
    var area = document.createElement("textarea");
    area.value = EMAIL;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    document.body.removeChild(area);
    return copied;
  }

  function copyFailed() {
    selectEmail();
    showStatus(message("contact.copyFail", "Copia non riuscita. Seleziona l’indirizzo e copialo a mano."));
  }

  function copySucceeded() {
    showStatus(message("contact.copied", "Email copiata."));
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(copySucceeded).catch(function () {
          if (fallbackCopy()) {
            copySucceeded();
          } else {
            copyFailed();
          }
        });
        return;
      }
      if (fallbackCopy()) {
        copySucceeded();
      } else {
        copyFailed();
      }
    });
  }

  if (window.SiteI18n && typeof window.SiteI18n.onChange === "function") {
    window.SiteI18n.onChange(function () {
      if (statusNode) {
        statusNode.textContent = "";
      }
    });
  }
})();
