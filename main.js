(function () {
  "use strict";

  const data = window.portfolioData;
  const projectGrid = document.querySelector("#projects-grid");
  const projectDialog = document.querySelector("#project-dialog");
  const imageDialog = document.querySelector("#image-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const form = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const menuToggle = document.querySelector(".nav-toggle");
  const navigation = document.querySelector("#primary-navigation");
  let returnFocus = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function assetUrl(path) {
    return encodeURI(path);
  }

  function renderPerson() {
    document.querySelectorAll('[data-person="name"]').forEach((element) => {
      element.textContent = data.person.name;
    });

    const resumeLink = document.querySelector("#resume-link");
    if (resumeLink && data.person.resume) {
      resumeLink.href = assetUrl(data.person.resume);
      resumeLink.download = "";
      resumeLink.textContent = "Download résumé";
    }

    const heroResumeLink = document.querySelector("#hero-resume-link");
    if (heroResumeLink && data.person.resume) {
      heroResumeLink.href = assetUrl(data.person.resume);
      heroResumeLink.download = "";
      heroResumeLink.innerHTML = 'Download résumé <span aria-hidden="true">↓</span>';
    }

    const links = document.querySelector("#contact-links");
    const socialLinks = [
      data.person.email && {
        label: "Email",
        href: `mailto:${data.person.email}`,
      },
      data.person.linkedin && {
        label: "LinkedIn",
        href: data.person.linkedin,
      },
      data.person.github && {
        label: "GitHub",
        href: data.person.github,
      },
    ].filter(Boolean);

    links.innerHTML = socialLinks
      .map((link) => {
        const external = link.href.startsWith("http");
        return `<a href="${escapeHtml(link.href)}"${external ? ' target="_blank" rel="noreferrer"' : ""}>${escapeHtml(link.label)} ↗</a>`;
      })
      .join("");

    const setupNote = document.querySelector("#contact-setup-note");
    if (!data.person.email && !data.person.linkedin && !data.person.contactEndpoint) {
      setupNote.textContent =
        "Direct contact and message delivery aren’t configured yet. Add verified details in portfolio-data.js before sharing.";
    }

    document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  }

  function renderSkills() {
    document.querySelector("#skills-grid").innerHTML = data.skills
      .map(
        (skill) => `
          <article class="skill-card">
            <div class="skill-card-top"><span>${escapeHtml(skill.number)} / SKILL SET</span><span aria-hidden="true">↗</span></div>
            <h3>${escapeHtml(skill.title)}</h3>
            <p>${escapeHtml(skill.description)}</p>
            <div class="skill-tags">${skill.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          </article>`,
      )
      .join("");
  }

  function projectCard(project) {
    const tools = project.tools
      .slice(0, 4)
      .map((tool) => `<span>${escapeHtml(tool)}</span>`)
      .join("");
    const demoAction = project.video
      ? `<button class="project-action secondary" type="button" data-open-project="${escapeHtml(project.id)}" data-focus-video="true">Watch demo <span aria-hidden="true">▷</span></button>`
      : project.standalone
        ? `<a class="project-action secondary" href="${assetUrl(project.standalone)}" target="_blank" rel="noreferrer">Open dashboard <span aria-hidden="true">↗</span></a>`
        : "";

    return `
      <article class="project-card${project.featured ? " featured" : ""}" data-project-card="${escapeHtml(project.id)}">
        <button class="project-image-button" type="button" data-expand-image="${escapeHtml(project.id)}" aria-label="Expand screenshot: ${escapeHtml(project.imageCaption)}">
          <img src="${assetUrl(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" />
          <span class="image-expand" aria-hidden="true">↗</span>
        </button>
        <div class="project-card-content">
          <div class="project-meta"><span>${escapeHtml(project.category.toUpperCase())}</span><span>${escapeHtml(project.number)} / ${escapeHtml(project.year)}</span></div>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.description)}</p>
          <div class="project-tools">${tools}</div>
          <div class="project-actions">
            <button class="project-action" type="button" data-open-project="${escapeHtml(project.id)}">View case study <span aria-hidden="true">↗</span></button>
            ${demoAction}
          </div>
        </div>
      </article>`;
  }

  function renderProjects() {
    projectGrid.innerHTML = data.projects.map(projectCard).join("");
  }

  function renderCapabilities() {
    document.querySelector("#capabilities-list").innerHTML = data.capabilities
      .map(
        (item) => `
          <article class="capability-row">
            <span class="capability-number">${escapeHtml(item.number)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <span class="capability-arrow" aria-hidden="true">↗</span>
          </article>`,
      )
      .join("");
  }

  function openImage(path, alt, caption, trigger) {
    returnFocus = trigger || document.activeElement;
    document.querySelector("#expanded-image").src = assetUrl(path);
    document.querySelector("#expanded-image").alt = alt;
    document.querySelector("#expanded-caption").textContent = caption;
    document.body.classList.add("dialog-open");
    imageDialog.showModal();
  }

  function openProject(project, focusVideo) {
    returnFocus = document.activeElement;
    const features = project.features
      .map((feature) => `<li>${escapeHtml(feature)}</li>`)
      .join("");
    const workbook = project.workbook
      ? `<a class="button button-primary" href="${assetUrl(project.workbook)}" download>Download the workbook <span aria-hidden="true">↓</span></a>`
      : "";
    const standalone = project.standalone
      ? `<a class="button button-text" href="${assetUrl(project.standalone)}" target="_blank" rel="noreferrer">Open the dashboard <span aria-hidden="true">↗</span></a>`
      : "";
    const video = project.video
      ? `<p class="dialog-video-label">${escapeHtml(project.videoLabel)} · ${escapeHtml(project.videoDuration || "Video walkthrough")}</p>
         <video class="dialog-video" controls preload="metadata" playsinline aria-label="${escapeHtml(project.videoLabel)}">
           <source src="${assetUrl(project.video)}" type="video/mp4" />
           Your browser does not support embedded video. <a href="${assetUrl(project.video)}">Download the video</a>.
         </video>`
      : "";

    dialogContent.innerHTML = `
      <button class="dialog-close" type="button" aria-label="Close project details">×</button>
      <button class="dialog-cover-button" type="button" aria-label="Expand screenshot: ${escapeHtml(project.imageCaption)}">
        <img class="dialog-cover" src="${assetUrl(project.image)}" alt="${escapeHtml(project.imageAlt)}" />
      </button>
      <div class="dialog-body">
        <div class="project-meta"><span>${escapeHtml(project.category.toUpperCase())}</span><span>${escapeHtml(project.year)} · PROJECT ${escapeHtml(project.number)}</span></div>
        <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
        <p class="dialog-intro">${escapeHtml(project.description)}</p>
        <div class="project-tools">${project.tools.map((tool) => `<span>${escapeHtml(tool)}</span>`).join("")}</div>
        <div class="dialog-statements">
          <section class="dialog-block"><h3>The question</h3><p>${escapeHtml(project.challenge)}</p></section>
          <section class="dialog-block"><h3>Approach</h3><p>${escapeHtml(project.approach)}</p></section>
          <section class="dialog-block"><h3>What’s included</h3><ul class="dialog-feature-list">${features}</ul></section>
          <section class="dialog-block"><h3>What the work shows</h3><p>${escapeHtml(project.takeaway)}</p></section>
          <section class="dialog-block"><h3>Outcome</h3><p>${escapeHtml(project.outcome)}</p></section>
          <section class="dialog-block"><h3>Screenshot</h3><p>${escapeHtml(project.imageCaption)} — select the preview to expand it.</p></section>
        </div>
        <div class="dialog-assets">${workbook}${standalone}</div>
        ${video}
      </div>`;
    document.body.classList.add("dialog-open");
    projectDialog.showModal();

    if (focusVideo) {
      projectDialog.querySelector(".dialog-video-label")?.scrollIntoView({ block: "center" });
      projectDialog.querySelector(".dialog-video")?.focus({ preventScroll: true });
    } else {
      projectDialog.querySelector(".dialog-close").focus();
    }
  }

  function setStatus(message, kind) {
    formStatus.textContent = message;
    formStatus.classList.toggle("is-error", kind === "error");
    formStatus.classList.toggle("is-success", kind === "success");
  }

  function closeMenu() {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  function bindInteractions() {
    document.querySelector("#project-filters").addEventListener("click", (event) => {
      const filter = event.target.closest("[data-filter]");
      if (!filter) return;

      document.querySelectorAll(".filter-chip").forEach((button) => {
        const isActive = button === filter;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      document.querySelectorAll("[data-project-card]").forEach((card) => {
        const project = data.projects.find((item) => item.id === card.dataset.projectCard);
        card.hidden = filter.dataset.filter !== "all" && !project.tags.includes(filter.dataset.filter);
      });
    });

    projectGrid.addEventListener("click", (event) => {
      const imageButton = event.target.closest("[data-expand-image]");
      if (imageButton) {
        const project = data.projects.find((item) => item.id === imageButton.dataset.expandImage);
        openImage(project.image, project.imageAlt, project.imageCaption, imageButton);
        return;
      }

      const detailButton = event.target.closest("[data-open-project]");
      if (detailButton) {
        const project = data.projects.find((item) => item.id === detailButton.dataset.openProject);
        openProject(project, detailButton.dataset.focusVideo === "true");
      }
    });

    projectDialog.addEventListener("click", (event) => {
      if (event.target.closest(".dialog-close")) {
        projectDialog.close();
        return;
      }

      const imageButton = event.target.closest(".dialog-cover-button");
      if (imageButton) {
        const project = data.projects.find((item) => item.title === projectDialog.querySelector("#dialog-title").textContent);
        openImage(project.image, project.imageAlt, project.imageCaption, imageButton);
      }
    });

    projectDialog.addEventListener("close", () => {
      projectDialog.querySelector("video")?.pause();
      document.body.classList.remove("dialog-open");
      if (!imageDialog.open && returnFocus?.isConnected) returnFocus.focus();
    });

    imageDialog.addEventListener("click", (event) => {
      if (event.target === imageDialog || event.target.closest(".image-close")) {
        imageDialog.close();
      }
    });

    imageDialog.addEventListener("close", () => {
      if (projectDialog.open) {
        projectDialog.querySelector(".dialog-cover-button")?.focus();
      } else {
        document.body.classList.remove("dialog-open");
        if (returnFocus?.isConnected) returnFocus.focus();
      }
    });

    window.addEventListener("scroll", () => {
      document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setStatus("", "");

      if (!form.reportValidity()) {
        form.querySelector(":invalid")?.setAttribute("aria-invalid", "true");
        return;
      }

      if (!data.person.contactEndpoint) {
        setStatus(
          "Your message is ready, but it hasn’t been sent. Message delivery isn’t configured yet; add a form endpoint in portfolio-data.js.",
          "error",
        );
        return;
      }

      const button = form.querySelector(".form-submit");
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      setStatus("Sending your note…", "");

      try {
        const response = await fetch(data.person.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });

        if (!response.ok) {
          throw new Error(`The contact service returned ${response.status}.`);
        }

        form.reset();
        setStatus("Thanks — your message has been sent.", "success");
      } catch (error) {
        console.error("Contact form submission failed:", error);
        setStatus("Your message couldn’t be sent. Please try again later.", "error");
      } finally {
        button.disabled = false;
        button.removeAttribute("aria-busy");
      }
    });
  }

  renderPerson();
  renderSkills();
  renderProjects();
  renderCapabilities();
  bindInteractions();
})();
