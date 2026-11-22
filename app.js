(function () {
  "use strict";

  const data = window.CV_DATA;
  const root = document.getElementById("cv-root");
  const footerNote = document.getElementById("footer-note");
  const themeToggle = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");

  if (!data || !root) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function link(label, href) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (/^https?:\/\//i.test(href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function createSection(title) {
    const section = el("section", "cv-section");
    section.appendChild(el("h2", "section-title", title));
    return section;
  }

  function renderHeader(profile) {
    const header = el("header", "cv-header");
    header.appendChild(el("h1", "cv-name", profile.name));
    if (profile.headline) {
      header.appendChild(el("p", "cv-headline", profile.headline));
    }

    const contactList = el("ul", "cv-contact");
    const items = [];

    if (profile.location) {
      items.push({ label: "Location:", content: document.createTextNode(profile.location) });
    }
    if (profile.email) {
      items.push({ label: "Email:", content: link(profile.email, `mailto:${profile.email}`) });
    }
    if (profile.phone) {
      items.push({ label: "Phone:", content: link(profile.phone, `tel:${profile.phone.replace(/\s+/g, "")}`) });
    }
    if (profile.github && profile.github.url) {
      items.push({ label: "GitHub:", content: link(profile.github.label || profile.github.url, profile.github.url) });
    }
    if (profile.linkedin && profile.linkedin.url) {
      items.push({ label: "LinkedIn:", content: link(profile.linkedin.label || profile.linkedin.url, profile.linkedin.url) });
    }
    if (profile.website && profile.website.url) {
      items.push({ label: "Web:", content: link(profile.website.label || profile.website.url, profile.website.url) });
    }

    for (const item of items) {
      const li = el("li");
      li.appendChild(el("span", "contact-label", item.label));
      li.appendChild(item.content);
      contactList.appendChild(li);
    }

    header.appendChild(contactList);
    return header;
  }

  function renderSummary(summary) {
    const section = createSection("Profile");
    section.appendChild(el("p", "summary-text", summary));
    return section;
  }

  function renderExperience(experience) {
    const section = createSection("Experience");
    const list = el("div", "entry-list");

    for (const exp of experience) {
      const article = el("article", "entry");
      const header = el("div", "entry-header");
      const titleGroup = el("div", "entry-title-group");

      titleGroup.appendChild(el("h3", "entry-title", exp.role));
      if (exp.company) {
        titleGroup.appendChild(el("span", "entry-subtitle", `— ${exp.company}`));
      }
      header.appendChild(titleGroup);

      const metaParts = [exp.period, exp.location].filter(Boolean);
      if (metaParts.length) {
        header.appendChild(el("span", "entry-meta", metaParts.join(" · ")));
      }
      article.appendChild(header);

      if (exp.bullets && exp.bullets.length) {
        const ul = el("ul", "entry-bullets");
        for (const bullet of exp.bullets) {
          ul.appendChild(el("li", null, bullet));
        }
        article.appendChild(ul);
      }

      list.appendChild(article);
    }

    section.appendChild(list);
    return section;
  }

  function renderProjects(projects) {
    const section = createSection("Selected Projects");
    const list = el("div", "entry-list");

    for (const proj of projects) {
      const article = el("article", "entry");
      const header = el("div", "entry-header");
      const titleGroup = el("div", "entry-title-group");

      const h3 = el("h3", "entry-title");
      if (proj.url) {
        h3.appendChild(link(proj.name, proj.url));
      } else {
        h3.textContent = proj.name;
      }
      titleGroup.appendChild(h3);

      if (proj.subtitle) {
        titleGroup.appendChild(el("span", "entry-subtitle", `— ${proj.subtitle}`));
      }
      header.appendChild(titleGroup);

      if (proj.period) {
        header.appendChild(el("span", "entry-meta", proj.period));
      }
      article.appendChild(header);

      if (proj.bullets && proj.bullets.length) {
        const ul = el("ul", "entry-bullets");
        for (const bullet of proj.bullets) {
          ul.appendChild(el("li", null, bullet));
        }
        article.appendChild(ul);
      }

      if (proj.stack && proj.stack.length) {
        const tags = el("ul", "tag-list");
        for (const tech of proj.stack) {
          tags.appendChild(el("li", "tag", tech));
        }
        article.appendChild(tags);
      }

      list.appendChild(article);
    }

    section.appendChild(list);
    return section;
  }

  function renderSkills(skills) {
    const section = createSection("Technical Skills");
    const grid = el("div", "skills-grid");

    for (const group of skills) {
      const block = el("div", "skill-group");
      block.appendChild(el("h3", "skill-group-title", group.category));
      block.appendChild(el("p", "skill-items", group.items.join(" · ")));
      grid.appendChild(block);
    }

    section.appendChild(grid);
    return section;
  }

  function renderEducation(education) {
    const section = createSection("Education");
    const list = el("div", "entry-list");

    for (const edu of education) {
      const article = el("article", "entry");
      const header = el("div", "entry-header");
      const titleGroup = el("div", "entry-title-group");

      titleGroup.appendChild(el("h3", "entry-title", edu.degree));
      header.appendChild(titleGroup);

      if (edu.period) {
        header.appendChild(el("span", "entry-meta", edu.period));
      }
      article.appendChild(header);

      if (edu.institution) {
        article.appendChild(el("p", "entry-description", edu.institution));
      }
      if (edu.details) {
        article.appendChild(el("p", "entry-description", edu.details));
      }

      list.appendChild(article);
    }

    section.appendChild(list);
    return section;
  }

  function renderCertifications(certifications) {
    const section = createSection("Certifications & Events");
    const list = el("ul", "entry-bullets");

    for (const cert of certifications) {
      const parts = [cert.name, cert.issuer, cert.date].filter(Boolean);
      list.appendChild(el("li", null, parts.join(" — ")));
    }

    section.appendChild(list);
    return section;
  }

  function renderLanguages(languages) {
    const section = createSection("Languages");
    const list = el("ul", "inline-list");

    for (const lang of languages) {
      const li = el("li");
      li.appendChild(el("strong", null, `${lang.name}: `));
      li.appendChild(document.createTextNode(lang.level));
      list.appendChild(li);
    }

    section.appendChild(list);
    return section;
  }

  // Render CV
  root.replaceChildren();
  root.appendChild(renderHeader(data.profile));
  if (data.summary) root.appendChild(renderSummary(data.summary));
  if (data.experience && data.experience.length) root.appendChild(renderExperience(data.experience));
  if (data.projects && data.projects.length) root.appendChild(renderProjects(data.projects));
  if (data.skills && data.skills.length) root.appendChild(renderSkills(data.skills));
  if (data.education && data.education.length) root.appendChild(renderEducation(data.education));
  if (data.certifications && data.certifications.length) {
    root.appendChild(renderCertifications(data.certifications));
  }
  if (data.languages && data.languages.length) root.appendChild(renderLanguages(data.languages));

  if (footerNote && data.footerNote) {
    footerNote.textContent = data.footerNote;
  }

  // Theme handling
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  const savedTheme = localStorage.getItem("cv-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("cv-theme", next);
      applyTheme(next);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
})();
