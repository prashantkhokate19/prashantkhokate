// Personalize the profile, projects, and skills below before publishing.
const projects = [
  {
    name: "Project One", type: "Web application",
    description: "A starter project entry. Replace this with a concise description of the problem you solved and the value it creates.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85",
    alt: "Colorful abstract web design composition",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-one", demo: "https://example.com"
  },
  {
    name: "Project Two", type: "Product design",
    description: "A flexible space for your next build. Add the user need, your approach, and what makes the solution useful.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85",
    alt: "Minimal workspace with product design sketches",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-two", demo: "https://example.com"
  },
  {
    name: "Project Three", type: "Mobile experience",
    description: "Turn a course project, experiment, or side project into a clear story about your problem-solving process.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
    alt: "Smartphone displaying a colorful app interface",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-three", demo: "https://example.com"
  },
  {
    name: "Project Four", type: "Data & insights",
    description: "Showcase a dashboard, data tool, or visualization and explain how it helps someone make a better decision.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    alt: "Data visualization dashboard on a monitor",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-four", demo: "https://example.com"
  },
  {
    name: "Project Five", type: "Creative coding",
    description: "A place for your creative coding, open-source contribution, or an experiment that taught you something new.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=85",
    alt: "Colorful retro digital game art",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-five", demo: "https://example.com"
  },
  {
    name: "Project Six", type: "Developer tool",
    description: "Tell the story behind a useful tool, automation, or API you built to make a workflow a little better.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=85",
    alt: "Code editor showing a software project",
    technologies: ["Add stack", "Add tools"],
    features: ["Describe the most useful feature.", "Share a technical detail you are proud of.", "Explain the outcome or what you learned."],
    github: "https://github.com/yourusername/project-six", demo: "https://example.com"
  },
  {
    name: "Map Creator", type: "Interactive mapping",
    description: "A starter space for a map-making project. Describe what people can map, explore, or discover with your app.",
    image: "images/map-creator.svg",
    alt: "Illustrated map preview with streets, green spaces, and a location pin",
    technologies: ["Add map library", "Add stack"],
    features: ["Describe how people create or explore map locations.", "Add a mapping feature you implemented.", "Share the result or what you learned."],
    github: "https://github.com/yourusername/map-creator", demo: "https://example.com"
  }
];

// Add only skills you actually know and are comfortable discussing.
const skills = {
  "Programming": [],
  "Frontend": [],
  "Backend": [],
  "Database": [],
  "Tools": [],
  "Core Concepts": []
};

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
let toastTimer;

function isPlaceholderLink(url) {
  return !url || url.includes("yourusername") || url.includes("example.com") || url === "#";
}

function makeProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card";
  article.tabIndex = 0;
  article.setAttribute("role", "button");
  article.setAttribute("aria-label", `View details for ${project.name}`);

  const imageWrap = document.createElement("div");
  imageWrap.className = "project-image-wrap";
  const image = document.createElement("img");
  image.className = "project-image";
  image.src = project.image;
  image.alt = project.alt;
  image.loading = "lazy";
  imageWrap.append(image);

  const overlay = document.createElement("div");
  overlay.className = "project-overlay";
  overlay.innerHTML = `<div class="overlay-top"><span class="overlay-badge">Selected work · 0${index + 1}</span><span class="overlay-links"><a href="${project.github}" aria-label="GitHub repository" target="_blank" rel="noreferrer">gh</a><a href="${project.demo}" aria-label="Live demo" target="_blank" rel="noreferrer">↗</a></span></div><div class="overlay-bottom"><strong>${project.name}</strong><span>${project.technologies.join(" · ")}</span></div>`;
  imageWrap.append(overlay);

  const caption = document.createElement("div");
  caption.className = "project-caption";
  const top = document.createElement("div");
  top.className = "project-caption-top";
  top.innerHTML = `<h3>${project.name}</h3><span class="project-type">${project.type}</span>`;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "project-tags";
  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.append(tag);
  });
  caption.append(top, description, tags);
  article.append(imageWrap, caption);
  article.addEventListener("click", (event) => {
    if (event.target.closest(".overlay-links a")) return;
    openProject(project, index);
  });
  article.addEventListener("keydown", (event) => {
    if (event.target.closest(".overlay-links a")) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(project, index);
    }
  });
  return article;
}

function openProject(project, index) {
  const featureList = project.features.map((feature) => `<li>${feature}</li>`).join("");
  const links = [
    !isPlaceholderLink(project.github) ? `<a class="button button-dark" href="${project.github}" target="_blank" rel="noreferrer">View source ↗</a>` : "",
    !isPlaceholderLink(project.demo) ? `<a class="button button-light" href="${project.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""
  ].filter(Boolean).join("");
  dialogContent.innerHTML = `
    <div class="dialog-hero"><img src="${project.image}" alt="${project.alt}"></div>
    <div class="dialog-body">
      <p class="section-kicker">PROJECT 0${index + 1} · ${project.type.toUpperCase()}</p>
      <h2 id="dialog-title">${project.name}</h2>
      <p>${project.description}</p>
      <h3>What it does</h3>
      <ul class="dialog-features">${featureList}</ul>
      <div class="dialog-tags">${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}</div>
      <div class="dialog-actions">${links || '<span class="edit-note">Add your GitHub and live demo URLs in script.js to show project links.</span>'}</div>
    </div>`;
  dialog.showModal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3500);
}

function downloadResume() {
  const content = [
    "YOUR NAME",
    "Software Engineer",
    "Email: prajwaltulasikatti@gmail.com | GitHub: github.com/yourusername | LinkedIn: linkedin.com/in/yourusername",
    "",
    "PROFILE",
    "Replace this summary with a short introduction to your experience and career goals.",
    "",
    "SKILLS",
    ...Object.entries(skills).map(([category, items]) => `${category}: ${items.length ? items.join(", ") : "[Add your skills]"}`),
    "",
    "SELECTED PROJECTS",
    ...projects.map((project) => `- ${project.name}: ${project.description}`),
    "",
    "EXPERIENCE & EDUCATION",
    "[Add your experience, education, certifications, and achievements.]"
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "your-name-resume.txt";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Starter resume downloaded — personalize it before sharing.");
}

function renderSkills() {
  let total = 0;
  Object.entries(skills).forEach(([category, items]) => {
    const container = document.querySelector(`[data-skill-category="${category}"]`);
    if (!container) return;
    container.replaceChildren();
    items.forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      container.append(tag);
      total += 1;
    });
    if (items.length === 0) {
      const placeholder = document.createElement("span");
      placeholder.className = "empty-skill";
      placeholder.textContent = "Add only skills you know";
      container.append(placeholder);
    }
  });
  document.querySelector('[data-stat="skills"]').textContent = String(total).padStart(2, "0");
}

grid.replaceChildren(...projects.map(makeProjectCard));
renderSkills();
document.querySelector('[data-stat="projects"]').textContent = String(projects.length).padStart(2, "0");
document.querySelector("[data-project-range]").textContent = `01 — ${String(projects.length).padStart(2, "0")}`;
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
document.querySelectorAll("[data-download-resume]").forEach((button) => button.addEventListener("click", downloadResume));

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  dialogContent.replaceChildren();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  window.location.href = `mailto:prajwaltulasikatti@gmail.com?subject=${subject}&body=${body}`;
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".primary-nav .nav-link");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => observer.observe(section));
}
