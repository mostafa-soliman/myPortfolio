/**
 * projects.js — renders the numbered accordion from data/projects.js and
 * manages which row is open. Re-renders when the language changes; opening
 * and closing is done in place so focus and scroll position survive.
 */
import { projects, LINK_LABELS } from "../data/projects.js";
import { getLang, t, pick, onLangChange } from "./i18n.js";
import { renderShots } from "./gallery.js";

/** @type {string} */
let openId = projects.length ? projects[0].id : "";

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function techLine(project) {
  return project.tech.join(" · ");
}

function projectLinks(project) {
  const entries = Object.entries(project.links).filter(([, href]) => href);
  if (!entries.length) return "";
  return `
    <div class="project__links">
      ${entries
        .map(
          ([key, href]) => `
        <a class="btn btn--sm" href="${esc(href)}" target="_blank"
           rel="noopener noreferrer">${t(LINK_LABELS[key])}
          <span aria-hidden="true">↗</span></a>`
        )
        .join("")}
    </div>`;
}

function body(project) {
  const description = pick(project.description);
  const tagline = pick(project.tagline);
  const details = pick(project.details);
  const badges = [project.type, project.status]
    .filter(Boolean)
    .map((key) => `<span class="badge">${esc(t(key))}</span>`)
    .join("");
  const extra = [pick(project.role), project.period, project.platforms]
    .filter(Boolean)
    .join(" · ");

  return `
    <div class="project__body" id="p-${esc(project.id)}-body">
      ${tagline ? `<p class="project__desc">${esc(tagline)}</p>` : ""}
      <p class="project__desc">${badges}${esc(description)}</p>
      ${details ? `<p class="project__desc">${esc(details)}</p>` : ""}
      ${featureList(project)}
      <p class="project__meta">${esc(techLine(project))}</p>
      ${extra ? `<p class="project__meta">${esc(extra)}</p>` : ""}
      ${renderShots(project)}
      ${projectLinks(project)}
    </div>`;
}

/**
 * Optional bulleted feature list; renders nothing when the project has none.
 * @param {import("../data/projects.js").projects[number]} project
 * @returns {string} HTML
 */
function featureList(project) {
  const list = project.features;
  if (!list) return "";
  const items = list.items[getLang()] || list.items.en || [];
  return `
      <p class="project__desc"><strong>${esc(pick(list.label))}</strong></p>
      <ul class="project__features">${items
        .map((item) => `<li>${esc(item)}</li>`)
        .join("")}</ul>`;
}

function row(project, i) {
  const isOpen = project.id === openId;
  const num = String(i + 1).padStart(2, "0");
  return `
    <article class="project${isOpen ? " is-open" : ""}" data-project="${esc(project.id)}">
      <h3 class="project__heading">
        <button class="project__head" type="button"
                data-project-toggle="${esc(project.id)}"
                aria-expanded="${isOpen}"
                aria-controls="p-${esc(project.id)}-body">
          <span class="project__num">${num}</span>
          <span class="project__title">${esc(pick(project.title))}</span>
          <span class="project__tech">${esc(techLine(project))}</span>
          <span class="project__toggle" aria-hidden="true">+</span>
        </button>
      </h3>
      ${body(project)}
    </article>`;
}

function render() {
  const root = document.getElementById("projectList");
  if (!root) return;
  let seenPrevious = false;
  root.innerHTML = projects
    .map((project, i) => {
      const heading =
        project.section === "previous" && !seenPrevious
          ? `<h3 class="projects__group">${esc(t("previousAndroid"))}</h3>`
          : "";
      if (project.section === "previous") seenPrevious = true;
      return heading + row(project, i);
    })
    .join("");
}

/**
 * Open exactly one row (or none when id is empty) without re-rendering.
 * @param {string} id
 */
function setOpen(id) {
  openId = id;
  document.querySelectorAll(".project").forEach((article) => {
    const match = article.dataset.project === id;
    article.classList.toggle("is-open", match);
    const btn = article.querySelector("[data-project-toggle]");
    if (btn) btn.setAttribute("aria-expanded", String(match));
  });
}

export function initProjects() {
  const root = document.getElementById("projectList");
  if (!root) return;

  render();

  document.addEventListener("click", (e) => {
    const head = e.target.closest("[data-project-toggle]");
    if (!head) return;
    const id = head.dataset.projectToggle;
    setOpen(openId === id ? "" : id);
  });

  onLangChange(render);
}
