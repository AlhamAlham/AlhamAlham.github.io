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
        const liveLinkHtml = project.liveUrl
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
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
                <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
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

    const liveButton = project.liveUrl
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
      : "";

    modalBody.innerHTML = `
      <div class="modal-section">
        <h4>Problem</h4>
        <p>${escapeHtml(project.problem)}</p>
      </div>
      <div class="modal-section">
        <h4>Architecture &amp; Engineering Decisions</h4>
        <ul>${architectureItems}</ul>
      </div>
      <div class="modal-section">
        <h4>Impact</h4>
        <p>${escapeHtml(project.metric)}</p>
      </div>
      <div class="modal-section">
        <h4>Stack</h4>
        <ul class="tag-list">${stackItems}</ul>
      </div>
      <div class="modal-actions">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
          View GitHub Repository ↗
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

  // Filter interactions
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

  // Event delegation for "Case Study" buttons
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

  // Initial render
  renderProjects(activeFilter);
})();
