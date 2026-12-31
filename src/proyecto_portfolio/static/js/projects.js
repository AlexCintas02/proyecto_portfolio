/* Selector de demos por proyecto, filtrado por categoría y modal de detalle */

function initDemoTabs() {
  const demoContainers = document.querySelectorAll(".flagship-demos");
  if (!demoContainers.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches) {
    document.querySelectorAll(".flagship-demos video").forEach((video) => {
      video.removeAttribute("autoplay");
      if (typeof video.pause === "function") video.pause();
    });
  }

  demoContainers.forEach((container) => {
    const demoTabs = container.querySelectorAll(".demo-tab");
    const demoPanels = container.querySelectorAll(".demo-panel");
    if (!demoTabs.length || !demoPanels.length) return;

    demoTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetIndex = tab.dataset.demoIndex;

        demoTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        if (window.innerWidth <= 768 && typeof tab.scrollIntoView === "function") {
          tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }

        demoPanels.forEach((panel) => {
          const match = panel.dataset.demoPanel === targetIndex;
          const video = panel.querySelector("video");
          panel.hidden = !match;
          panel.classList.remove("is-entering");

          if (match) {
            void panel.offsetWidth;
            panel.classList.add("is-entering");
            if (video && !reducedMotion.matches && typeof video.play === "function") {
              video.play().catch(() => {});
            }
          } else if (video && typeof video.pause === "function") {
            video.pause();
          }
        });
      });
    });
  });
}

function initProjects() {
  initDemoTabs();

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const hidden = selected !== "all" && category !== selected;
        card.hidden = hidden;
        if (!hidden) {
          card.classList.add("is-revealed");
        }
      });
    });
  });

  const dataElement = document.getElementById("projects-data");
  const modal = document.getElementById("project-modal");
  if (!dataElement || !modal) return;

  let projectsById = new Map();
  try {
    const parsed = JSON.parse(dataElement.textContent || "[]");
    projectsById = new Map(parsed.map((item) => [item.id, item]));
  } catch {
    return;
  }

  const closeBtn = document.getElementById("modal-close");
  let lastTrigger = null;

  function openProjectModal(projectId, trigger) {
    const project = projectsById.get(projectId);
    if (!project) return;

    lastTrigger = trigger;

    document.getElementById("modal-category").textContent = project.category;
    document.getElementById("modal-date").textContent = project.date;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-description").textContent = project.description;

    const problemBlock = document.getElementById("modal-problem-block");
    if (project.problem) {
      document.getElementById("modal-problem").textContent = project.problem;
      problemBlock.hidden = false;
    } else {
      problemBlock.hidden = true;
    }

    const solutionBlock = document.getElementById("modal-solution-block");
    if (project.solution) {
      document.getElementById("modal-solution").textContent = project.solution;
      solutionBlock.hidden = false;
    } else {
      solutionBlock.hidden = true;
    }

    const highlightsBlock = document.getElementById("modal-highlights-block");
    const highlightsList = document.getElementById("modal-highlights");
    highlightsList.innerHTML = "";
    if (project.highlights && project.highlights.length > 0) {
      project.highlights.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        highlightsList.appendChild(li);
      });
      highlightsBlock.hidden = false;
    } else {
      highlightsBlock.hidden = true;
    }

    const techList = document.getElementById("modal-tech");
    techList.innerHTML = "";
    (project.tech_stack || []).forEach((tech) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = tech;
      techList.appendChild(li);
    });

    const demoLink = document.getElementById("modal-demo");
    if (project.demo_url) {
      demoLink.href = project.demo_url;
      demoLink.hidden = false;
    } else {
      demoLink.removeAttribute("href");
      demoLink.hidden = true;
    }

    const repoLink = document.getElementById("modal-repo");
    if (project.repo_url) {
      repoLink.href = project.repo_url;
      repoLink.hidden = false;
      repoLink.classList.toggle("btn-primary", !project.demo_url);
      repoLink.classList.toggle("btn-secondary", Boolean(project.demo_url));
    } else {
      repoLink.removeAttribute("href");
      repoLink.hidden = true;
    }

    const actionsBar = modal.querySelector(".modal-actions");
    if (actionsBar) {
      actionsBar.hidden = !project.demo_url && !project.repo_url;
    }

    document.body.classList.add("modal-open");
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function closeProjectModal() {
    document.body.classList.remove("modal-open");
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
    if (lastTrigger) {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll(".js-open-project").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectModal(button.dataset.projectId, button);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  modal.addEventListener("cancel", () => {
    document.body.classList.remove("modal-open");
  });

  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });
}

window.initProjects = initProjects;
