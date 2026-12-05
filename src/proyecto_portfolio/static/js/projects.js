/* Filtrado por categoría, selector de demos visuales y modal de detalle */

function initDemoTabs() {
  const demoTabs = document.querySelectorAll(".demo-tab");
  const demoPanels = document.querySelectorAll(".demo-panel");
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
        panel.hidden = !match;
        panel.classList.remove("is-entering");
        if (match) {
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        } else {
          const video = panel.querySelector("video");
          if (video && typeof video.pause === "function") {
            video.pause();
          }
        }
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

      if (window.innerWidth <= 768 && typeof button.scrollIntoView === "function") {
        button.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }

      let visibleIndex = 0;
      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const visible = selected === "all" || category === selected;
        card.hidden = !visible;
        card.classList.remove("is-filter-enter");
        if (visible) {
          card.classList.add("is-visible");
          card.style.setProperty("--filter-i", String(visibleIndex));
          void card.offsetWidth;
          card.classList.add("is-filter-enter");
          visibleIndex += 1;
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

    const repoLink = document.getElementById("modal-repo");
    repoLink.href = project.repo_url;

    const demoLink = document.getElementById("modal-demo");
    if (project.demo_url) {
      demoLink.href = project.demo_url;
      demoLink.hidden = false;
    } else {
      demoLink.hidden = true;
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
