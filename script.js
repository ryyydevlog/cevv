/* ==========================================================================
   PORTFOLIO DATA, STATE & INTERACTIVITY
   ========================================================================== */

const DEFAULT_PORTRAIT_SVG =
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 720'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23f5f3ff'/%3E%3Cstop offset='55%25' stop-color='%23ede9fe'/%3E%3Cstop offset='100%25' stop-color='%23ddd6fe'/%3E%3C/linearGradient%3E%3ClinearGradient id='shirt' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23ffffff'/%3E%3Cstop offset='100%25' stop-color='%23f3f0ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='720' fill='url(%23bg)'/%3E%3Ccircle cx='300' cy='250' r='175' fill='%237c3aed' opacity='0.12'/%3E%3Cg fill='%2318181b'%3E%3Cellipse cx='300' cy='255' rx='92' ry='112'/%3E%3Cpath d='M202 225c4-76 52-122 104-122 58 0 102 42 104 118-16-24-36-38-58-42-14 16-34 24-58 24-28 0-50-10-66-28-14 14-22 30-26 50z'/%3E%3Crect x='272' y='352' width='56' height='58' rx='22' fill='%2327272a'/%3E%3Cpath d='M138 720c8-158 72-242 162-242s154 84 162 242z' fill='url(%23shirt)' stroke='%23e4e4e7' stroke-width='3'/%3E%3Cpath d='M254 478l46 58 46-58' fill='none' stroke='%237c3aed' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='267' cy='252' r='7' fill='%23ffffff'/%3E%3Ccircle cx='333' cy='252' r='7' fill='%23ffffff'/%3E%3Cpath d='M282 298q18 14 36 0' fill='none' stroke='%23ffffff' stroke-width='5' stroke-linecap='round'/%3E%3C/g%3E%3C/svg%3E";

const DEFAULT_PROFILE = {
  displayName: "Ashhhhhhhhh",
  roleTitle: "Developer & Designer",
  tagline: "your friendly chaos creator",
  bio: "Driven by curiosity and a love for design, I craft clean, functional, and expressive digital experiences. As a builder and creator, I’m always experimenting, shipping, and exploring bold ideas.",
  callout:
    "Turning chaotic concepts into crisp interfaces, interactive web apps, and memorable visual systems.",
  email: "hello@ashhhhhhhhh.dev",
  phone: "+60 12-345 6789",
  photoDataUrl: DEFAULT_PORTRAIT_SVG,
};

const PROJECTS = [
  {
    id: "learnlogicify",
    title: "Learnlogicify Landing Page",
    category: "ui",
    categoryLabel: "UI & Landing",
    stack: "React • UI Systems",
    year: "2026",
    featuredHome: true,
    mockType: "learning",
    summary:
      "Interactive learning platform landing page built around modular study cards, clear visual hierarchy, and fast onboarding.",
    highlights: [
      "Designed a crisp purple-and-white component hierarchy for study paths",
      "Built responsive interactive preview cards with smooth hover transitions",
      "Optimized typography rhythm and scannable feature blocks for high engagement",
    ],
  },
  {
    id: "winzee",
    title: "Winzee Web Chat Application",
    category: "web",
    categoryLabel: "Web Apps",
    stack: "TypeScript • Realtime UI",
    year: "2026",
    featuredHome: true,
    mockType: "winzee",
    summary:
      "Expressive real-time web chat interface featuring luminous violet gradients, instant message states, and sleek room switching.",
    highlights: [
      "Crafted custom violet glow surfaces with readable contrast in active rooms",
      "Implemented optimistic message rendering and keyboard-first navigation",
      "Structured modular state for threads, reactions, and presence indicators",
    ],
  },
  {
    id: "chatgpt-clone",
    title: "ChatGPT Clone",
    category: "ai",
    categoryLabel: "AI Interfaces",
    stack: "Next.js • Streaming AI",
    year: "2025",
    featuredHome: true,
    mockType: "chatgpt",
    summary:
      "Conversational AI workspace with token-by-token streaming responses, conversation history sidebar, and code block formatting.",
    highlights: [
      "Added real-time streaming output with stop/regenerate controls",
      "Built persistent thread switching and quick prompt starter presets",
      "Styled code snippets and markdown blocks for effortless readability",
    ],
  },
  {
    id: "gemini-clone",
    title: "Gemini Clone",
    category: "ai",
    categoryLabel: "AI Interfaces",
    stack: "React • Multimodal UI",
    year: "2025",
    featuredHome: true,
    mockType: "gemini",
    summary:
      "Modern AI assistant interface inspired by multimodal workflows, featuring prompt suggestions, dark surfaces, and violet highlights.",
    highlights: [
      "Designed a dark-mode canvas accented with deep violet focus states",
      "Created quick-action prompt chips and structured response cards",
      "Ensured fluid layout scaling from mobile viewports to widescreen displays",
    ],
  },
  {
    id: "violet-pulse-studio",
    title: "PulseKit Design System",
    category: "ui",
    categoryLabel: "UI & Landing",
    stack: "Design Tokens • CSS",
    year: "2026",
    featuredHome: false,
    mockType: "learning",
    summary:
      "Reusable black, white, and purple UI kit with accessible buttons, cards, badges, and responsive grid primitives.",
    highlights: [
      "Centralized color tokens and spacing scales for rapid page assembly",
      "Consistent focus rings and keyboard-accessible modal dialogs",
    ],
  },
  {
    id: "task-sprint-board",
    title: "SprintFlow Workspace",
    category: "web",
    categoryLabel: "Web Apps",
    stack: "React • State Store",
    year: "2025",
    featuredHome: false,
    mockType: "winzee",
    summary:
      "Lightweight project & sprint tracker for solo builders and small teams to organize tasks without bloated menus.",
    highlights: [
      "Fast tag filtering, priority badges, and instant status toggles",
      "Clean desktop and mobile card layouts with zero clutter",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Front-End Development",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Styling & Design",
    items: ["Tailwind CSS", "Design Systems", "Responsive UI", "Figma to Code", "Glass & Glow UI"],
  },
  {
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "Bash"],
  },
  {
    title: "Back-End & APIs",
    items: ["Node.js", "REST APIs", "WebSockets", "Auth Flows", "JSON Schemas"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "SQLite", "Supabase", "Prisma / ORM", "Indexing"],
  },
  {
    title: "Web & UI Motion",
    items: ["CSS Transitions", "Micro-Interactions", "Scroll Reveal", "SVG Motion"],
  },
  {
    title: "Version Control & Collab",
    items: ["Git", "GitHub", "Pull Requests", "Issue Triage", "Code Reviews"],
  },
  {
    title: "Cloud & Deployment",
    items: ["Vercel", "Netlify", "Docker Basics", "CI/CD Pipelines", "Env Management"],
  },
  {
    title: "UX & Prototyping",
    items: ["Wireframing", "Interactive Flows", "Usability Polish", "Component Specs"],
  },
  {
    title: "Testing & Debugging",
    items: ["Browser DevTools", "Network Profiling", "Error Boundaries", "QA Checklists"],
  },
  {
    title: "AI & Prompt Workflows",
    items: ["Streaming Chat UI", "Prompt Patterns", "Tool Calling UI", "Rapid Iteration"],
  },
  {
    title: "Creative Problem Solving",
    items: ["Rapid Prototyping", "Concept-to-Ship", "Visual Storytelling", "Clean Architecture"],
  },
];

const STORAGE_KEY = "ashhhhhhhhh_bwp_portfolio_v1";

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors (e.g., very large image)
  }
}

let state = {
  view: "home",
  projectFilter: "all",
  profile: loadProfile(),
};

/* ==========================================================================
   RENDERING HELPERS
   ========================================================================== */

function buildMockArtwork(project) {
  if (project.mockType === "learning") {
    return `
      <div class="mock-canvas mock-learning">
        <div class="mock-learning-top">
          <span>LEARNLOGICIFY</span>
          <span>STUDY UI</span>
        </div>
        <div class="mock-learning-hero">
          <strong>Master Logic &amp; Code Faster</strong>
          <span>Structured lessons • Interactive practice</span>
        </div>
        <div class="mock-learning-cards">
          <div class="mock-mini-tile">01 Foundations</div>
          <div class="mock-mini-tile">02 Patterns</div>
          <div class="mock-mini-tile">03 Live Labs</div>
        </div>
      </div>
    `;
  }

  if (project.mockType === "winzee") {
    return `
      <div class="mock-canvas mock-winzee">
        <div class="mock-winzee-mark">Winzee</div>
        <div class="mock-winzee-sub">Realtime Chat • Violet Rooms</div>
      </div>
    `;
  }

  if (project.mockType === "chatgpt") {
    return `
      <div class="mock-canvas mock-ai-dark">
        <div class="mock-ai-ring">◎</div>
        <div class="mock-ai-label">ChatGPT Clone</div>
        <div class="mock-ai-prompt">Streaming responses &amp; thread history</div>
      </div>
    `;
  }

  return `
    <div class="mock-canvas mock-ai-dark">
      <div class="mock-ai-ring">✦</div>
      <div class="mock-ai-label">Gemini Clone</div>
      <div class="mock-ai-prompt">Multimodal prompts &amp; smart cards</div>
    </div>
  `;
}

function renderProjectCard(project) {
  return `
    <article class="work-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Open case study for ${project.title}">
      <div class="work-thumb">
        ${buildMockArtwork(project)}
        <span class="work-thumb-badge">${project.categoryLabel}</span>
        <span class="work-thumb-open">View Case Study →</span>
      </div>
      <div class="work-caption-row">
        <span class="work-title-link">
          <span class="work-link-icon">⌘</span>
          <span>${project.title}</span>
        </span>
        <span class="work-stack-pill">${project.stack}</span>
      </div>
    </article>
  `;
}

function renderHomeWorks() {
  const container = document.getElementById("homeWorksGrid");
  const featured = PROJECTS.filter((p) => p.featuredHome).slice(0, 4);
  container.innerHTML = featured.map(renderProjectCard).join("");
}

function renderSkillsBento() {
  const container = document.getElementById("skillsBentoGrid");
  container.innerHTML = SKILL_GROUPS.map(
    (group) => `
      <article class="bento-card">
        <div class="bento-card-top">
          <h3 class="bento-card-title">${group.title}</h3>
          <span class="bento-count-tag">${group.items.length}</span>
        </div>
        <div class="bento-chip-list">
          ${group.items
            .map(
              (skill) => `
                <span class="skill-chip">
                  <span class="skill-chip-dot"></span>
                  <span>${skill}</span>
                </span>
              `
            )
            .join("")}
        </div>
      </article>
    `
  ).join("");
}

function renderProjectsArchive() {
  const container = document.getElementById("projectsArchiveGrid");
  const filtered =
    state.projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.projectFilter);

  container.innerHTML = filtered.map(renderProjectCard).join("");
}

function mountSharedFooters() {
  const tpl = document.getElementById("sharedCtaFooterTemplate");
  const mounts = document.querySelectorAll(
    ".home-footer-mount, .skills-footer-mount, .projects-footer-mount"
  );
  mounts.forEach((mount) => {
    mount.innerHTML = "";
    mount.appendChild(tpl.content.cloneNode(true));
  });
}

function applyProfileToUI() {
  const { displayName, roleTitle, tagline, bio, callout, email, phone, photoDataUrl } =
    state.profile;

  document.title = `${displayName} — ${roleTitle} Portfolio`;
  document.getElementById("headerBrandName").textContent = displayName;
  document.getElementById("headerRoleBadge").textContent = roleTitle;

  const words = roleTitle.trim().split(/\s+/);
  const leftEl = document.querySelector(".hero-title-left");
  const rightEl = document.querySelector(".hero-title-right");
  if (words.length >= 2) {
    const lastWord = words.pop();
    leftEl.textContent = words.join(" ");
    rightEl.textContent = lastWord;
  } else {
    leftEl.textContent = roleTitle;
    rightEl.textContent = "Portfolio";
  }

  document.getElementById("heroBioText").textContent = bio;
  document.getElementById("heroCalloutText").textContent = callout;

  const portraitImg = document.getElementById("heroPortraitImg");
  portraitImg.src = photoDataUrl || DEFAULT_PORTRAIT_SVG;
  portraitImg.alt = `${displayName} portrait`;

  document.querySelectorAll(".meta-email-value").forEach((el) => {
    el.textContent = email;
  });
  document.querySelectorAll(".meta-phone-value").forEach((el) => {
    el.textContent = phone;
  });
  document.querySelectorAll(".footer-tagline").forEach((el) => {
    el.innerHTML = `your friendly <span class="purple-text-bright">${escapeHtml(tagline)}</span>`;
  });
  document.querySelectorAll(".footer-giant-word").forEach((el) => {
    el.textContent = displayName;
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   NAVIGATION, MODALS & TOAST
   ========================================================================== */

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toastBanner");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function setActiveView(viewName, scrollTop = true) {
  state.view = viewName;
  document.querySelectorAll(".portfolio-view").forEach((viewEl) => {
    viewEl.classList.toggle("active", viewEl.id === `view-${viewName}`);
  });
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  document.getElementById("modalPreviewBanner").innerHTML = buildMockArtwork(project);
  document.getElementById("modalProjectCategory").textContent = project.categoryLabel;
  document.getElementById("modalProjectYear").textContent = project.year;
  document.getElementById("modalProjectTitle").textContent = project.title;
  document.getElementById("modalProjectDesc").textContent = project.summary;

  document.getElementById("modalProjectTags").innerHTML = project.stack
    .split("•")
    .map((t) => `<span class="modal-tag">${escapeHtml(t.trim())}</span>`)
    .join("");

  document.getElementById("modalProjectHighlights").innerHTML = project.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join("");

  openModal("projectModal");
}

function populateCustomizeForm() {
  document.getElementById("inputDisplayName").value = state.profile.displayName;
  document.getElementById("inputRoleTitle").value = state.profile.roleTitle;
  document.getElementById("inputTagline").value = state.profile.tagline;
  document.getElementById("inputBio").value = state.profile.bio;
  document.getElementById("inputEmail").value = state.profile.email;
  document.getElementById("inputPhone").value = state.profile.phone;
  document.getElementById("inputPhotoFile").value = "";
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */

function bindEvents() {
  // View tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveView(btn.dataset.view));
  });

  // Project category filter pills
  document.getElementById("projectFilterBar").addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    state.projectFilter = pill.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p === pill);
    });
    renderProjectsArchive();
  });

  // Delegated clicks across the whole document
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".work-card");
    if (card) {
      openProjectModal(card.dataset.projectId);
      return;
    }

    const jumpBtn = e.target.closest("[data-jump]");
    if (jumpBtn) {
      setActiveView(jumpBtn.dataset.jump);
      return;
    }

    if (e.target.closest("[data-open-contact]")) {
      closeModal("projectModal");
      document.getElementById("contactStatusMsg").textContent = "";
      openModal("contactModal");
      return;
    }

    if (e.target.closest("[data-copy-email]")) {
      navigator.clipboard?.writeText(state.profile.email).catch(() => {});
      showToast(`Copied email: ${state.profile.email}`);
      return;
    }

    if (e.target.closest("[data-copy-phone]")) {
      navigator.clipboard?.writeText(state.profile.phone).catch(() => {});
      showToast(`Copied phone: ${state.profile.phone}`);
      return;
    }

    if (e.target.closest("[data-scroll-top]")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Keyboard accessibility for project cards
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const card = e.target.closest(".work-card");
      if (card) openProjectModal(card.dataset.projectId);
    }
    if (e.key === "Escape") {
      ["projectModal", "contactModal", "customizeModal"].forEach(closeModal);
    }
  });

  // Modal close buttons & backdrop clicks
  document.getElementById("closeProjectModal").addEventListener("click", () => closeModal("projectModal"));
  document.getElementById("modalDoneBtn").addEventListener("click", () => closeModal("projectModal"));
  document.getElementById("closeContactModal").addEventListener("click", () => closeModal("contactModal"));
  document.getElementById("closeCustomizeModal").addEventListener("click", () => closeModal("customizeModal"));

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Top bar buttons
  document.getElementById("openContactTopBtn").addEventListener("click", () => {
    document.getElementById("contactStatusMsg").textContent = "";
    openModal("contactModal");
  });

  document.getElementById("openCustomizeBtn").addEventListener("click", () => {
    populateCustomizeForm();
    openModal("customizeModal");
  });

  // Contact form submit
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const senderName = formData.get("name") || "there";
    document.getElementById("contactStatusMsg").textContent =
      `Message ready for ${state.profile.displayName}! Thanks, ${senderName}.`;
    showToast("Inquiry recorded locally — ready to send!");
    e.target.reset();
  });

  // Photo file upload preview
  document.getElementById("inputPhotoFile").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        state.profile.photoDataUrl = reader.result;
        applyProfileToUI();
        saveProfile(state.profile);
        showToast("Updated portrait photo");
      }
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("resetPhotoBtn").addEventListener("click", () => {
    state.profile.photoDataUrl = DEFAULT_PORTRAIT_SVG;
    document.getElementById("inputPhotoFile").value = "";
    applyProfileToUI();
    saveProfile(state.profile);
    showToast("Restored default portrait");
  });

  document.getElementById("resetAllDefaultsBtn").addEventListener("click", () => {
    state.profile = { ...DEFAULT_PROFILE };
    localStorage.removeItem(STORAGE_KEY);
    populateCustomizeForm();
    applyProfileToUI();
    showToast("Reset all profile details to default");
  });

  document.getElementById("customizeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile.displayName =
      document.getElementById("inputDisplayName").value.trim() || DEFAULT_PROFILE.displayName;
    state.profile.roleTitle =
      document.getElementById("inputRoleTitle").value.trim() || DEFAULT_PROFILE.roleTitle;
    state.profile.tagline =
      document.getElementById("inputTagline").value.trim() || DEFAULT_PROFILE.tagline;
    state.profile.bio =
      document.getElementById("inputBio").value.trim() || DEFAULT_PROFILE.bio;
    state.profile.email =
      document.getElementById("inputEmail").value.trim() || DEFAULT_PROFILE.email;
    state.profile.phone =
      document.getElementById("inputPhone").value.trim() || DEFAULT_PROFILE.phone;

    saveProfile(state.profile);
    applyProfileToUI();
    closeModal("customizeModal");
    showToast("Saved portfolio changes");
  });
}

/* ==========================================================================
   INITIALIZE
   ========================================================================== */

mountSharedFooters();
renderHomeWorks();
renderSkillsBento();
renderProjectsArchive();
applyProfileToUI();
bindEvents();
Processed and analysed in code
