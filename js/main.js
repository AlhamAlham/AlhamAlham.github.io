(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const yearEl = document.getElementById("current-year");

  const unlockForm = document.getElementById("resume-unlock-form");
  const passwordInput = document.getElementById("resume-password");
  const lockCard = document.getElementById("resume-lock-card");
  const unlockedContainer = document.getElementById("resume-unlocked-container");
  const resumeErrorEl = document.getElementById("resume-error");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  menuToggle?.addEventListener("click", () => {
    if (!mobileNav) return;
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function decryptVault(password) {
    const vault = window.RESUME_VAULT;
    if (!vault || !window.crypto || !window.crypto.subtle) {
      throw new Error("Secure Web Crypto API is unavailable in this browser context.");
    }

    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      "PBKDF2",
      false,
      ["deriveKey"]
    );

    const aesKey = await window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: base64ToBytes(vault.salt),
        iterations: vault.iterations || 100000,
        hash: "SHA-256"
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );

    const decryptedBuffer = await window.crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: base64ToBytes(vault.iv)
      },
      aesKey,
      base64ToBytes(vault.data)
    );

    return new TextDecoder().decode(decryptedBuffer);
  }

  if (unlockForm && passwordInput && lockCard && unlockedContainer) {
    unlockForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (resumeErrorEl) {
        resumeErrorEl.hidden = true;
        resumeErrorEl.textContent = "";
      }

      const enteredPassword = passwordInput.value;
      if (!enteredPassword) return;

      try {
        const html = await decryptVault(enteredPassword);
        unlockedContainer.innerHTML = html;
        lockCard.hidden = true;
        unlockedContainer.hidden = false;
        passwordInput.value = "";

        const lockBtn = document.getElementById("lock-resume-btn");
        lockBtn?.addEventListener("click", () => {
          unlockedContainer.innerHTML = "";
          unlockedContainer.hidden = true;
          lockCard.hidden = false;
          passwordInput.focus();
        });
      } catch (err) {
        if (resumeErrorEl) {
          resumeErrorEl.textContent =
            err && err.message && err.message.includes("Web Crypto")
              ? err.message
              : "Incorrect password. Please try again.";
          resumeErrorEl.hidden = false;
        }
        passwordInput.select();
      }
    });
  }
})();
