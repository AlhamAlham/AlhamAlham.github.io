(function () {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const gridEl = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modalBackdrop = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailAddressEl = document.getElementById("email-address");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("current-year");

  // Proposal tabs
  const versionTabs = document.querySelectorAll("[data-version-tab]");
  const proposalFinalEl = document.getElementById("proposal-final");
  const proposalDraftEl = document.getElementById("proposal-draft");

  // Resume vault
  const unlockForm = document.getElementById("resume-unlock-form");
  const passwordInput = document.getElementById("resume-password");
  const lockCard = document.getElementById("resume-lock-card");
  const unlockedContainer = document.getElementById("resume-unlocked-container");
  const resumeErrorEl = document.getElementById("resume-error");

  let activeFilter = "all";
  let lastFocusedTrigger = null;
  let toastTimer = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || ""));
  }

  function formatLinkAttrs(url) {
    return isExternalUrl(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function renderProjects(filter) {
    if (!gridEl) return;

    const visibleProjects =
      filter === "all" ? projects : projects.filter((project) => project.category === filter);

    if (visibleProjects.length === 0) {
      gridEl.innerHTML = `<p class="section-subtitle">No projects in this category yet.</p>`;
      return;
    }

    gridEl.innerHTML = visibleProjects
      .map((project) => {
        const tagsHtml = project.stack.map((tech) => `<li>${escapeHtml(tech)}</li>`).join("");
        const repoLabel = isExternalUrl(project.repoUrl) ? "GitHub ↗" : "Read Proposal →";
        const liveLinkHtml = project.liveUrl
          ? `<a href="${escapeHtml(project.liveUrl)}"${formatLinkAttrs(project.liveUrl)}>${
              isExternalUrl(project.liveUrl) ? "Live Demo ↗" : "View Page →"
            }</a>`
          : "";

        return `
          <article class="project-card">
            <div>
              <div class="project-top">
                <span class="mono-label">${escapeHtml(project.categoryLabel)}</span>
                <span class="project-year">${escapeHtml(project.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
              <p class="project-metric">${escapeHtml(project.metric)}</p>
              <ul class="tag-list">${tagsHtml}</ul>
            </div>
            <div class="project-footer">
              <div class="project-links">
                <a href="${escapeHtml(project.repoUrl)}"${formatLinkAttrs(project.repoUrl)}>${repoLabel}</a>
                ${liveLinkHtml}
              </div>
              <button class="details-btn" type="button" data-project-id="${escapeHtml(project.id)}">
                Case Study →
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openProjectModal(projectId, triggerEl) {
    const project = projects.find((item) => item.id === projectId);
    if (!project || !modalBackdrop || !modalTitle || !modalCategory || !modalBody) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalCategory.textContent = `${project.categoryLabel} · ${project.year}`;
    modalTitle.textContent = project.title;

    const architectureItems = (project.architecture || [])
      .map((point) => `<li>${escapeHtml(point)}</li>`)
      .join("");
    const stackItems = (project.stack || [])
      .map((tech) => `<li>${escapeHtml(tech)}</li>`)
      .join("");

    const primaryLabel = isExternalUrl(project.repoUrl)
      ? "View GitHub Profile ↗"
      : "Open Research Proposal →";
    const liveButton = project.liveUrl && project.liveUrl !== project.repoUrl
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.liveUrl)}"${formatLinkAttrs(project.liveUrl)}>Live Demo ↗</a>`
      : "";

    modalBody.innerHTML = `
      <div class="modal-section">
        <h4>Problem</h4>
        <p>${escapeHtml(project.problem)}</p>
      </div>
      <div class="modal-section">
        <h4>Architecture &amp; Engineering Details</h4>
        <ul>${architectureItems}</ul>
      </div>
      <div class="modal-section">
        <h4>Outcome</h4>
        <p>${escapeHtml(project.metric)}</p>
      </div>
      <div class="modal-section">
        <h4>Stack</h4>
        <ul class="tag-list">${stackItems}</ul>
      </div>
      <div class="modal-actions">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(project.repoUrl)}"${formatLinkAttrs(project.repoUrl)}>
          ${primaryLabel}
        </a>
        ${liveButton}
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      });
      renderProjects(activeFilter);
    });
  });

  gridEl?.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-id]");
    if (!trigger) return;
    openProjectModal(trigger.dataset.projectId, trigger);
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  // Mobile navigation toggle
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

  // Copy email helper
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  copyEmailBtn?.addEventListener("click", async () => {
    const email = emailAddressEl?.textContent?.trim();
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // Proposal Finalized vs Draft toggle
  if (versionTabs.length > 0 && proposalFinalEl && proposalDraftEl) {
    versionTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.versionTab;
        versionTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
        proposalFinalEl.hidden = target !== "final";
        proposalDraftEl.hidden = target !== "draft";
      });
    });
  }

  // Resume AES-256-GCM decryption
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

  if (gridEl) {
    renderProjects(activeFilter);
  }
})();
