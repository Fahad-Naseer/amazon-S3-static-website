
document.documentElement.classList.add("js");

// ---------- 1. Data (object and arrays) ----------
const student = {
  name: "Fahad Naseer",
  email: "fhdnaseer009@gmail.com"
};

const projects = [
  {
    title: "Event Management System",
    stack: "C++, OOP, file handling, data structures, exception handling",
    description: "A console application for creating events with a date, time and venue, and registering attendees for each session.",
    link: "https://github.com/Fahad-Naseer/Event-Management-System",
    extra: false
  },
  {
    title: "Interactive Portfolio Website",
    stack: "HTML5, CSS3, JavaScript",
    description: "This website, built for the Web Development and Design course. It has dark mode, a project list with a show more button, and a validated contact form.",
    link: "https://github.com/Fahad-Naseer",
    extra: true
  },
  {
    title: "Cloud project (planned)",
    stack: "AWS",
    description: "[ADD] placeholder for your first cloud project, for example deploying one of the systems above.",
    link: "[ADD] repository or demo link",
    extra: true
  }
];

const skills = {
  "Languages": ["C++", "Python", "JavaScript", "SQL (MSSQL)", "HTML5 and CSS3"],
  "Networking": ["Computer Networks (coursework)", "Network infrastructure (learning)", "[ADD] tools or labs"],
  "Core CS": ["Object-oriented programming", "Data structures", "Analysis of Algorithms", "Linear Algebra", "Software Requirements Engineering"],
  "Cloud": ["[ADD] cloud platform you are learning", "[ADD] services or labs completed"]
};

let showingAll = false;

// ---------- 2. Dynamic welcome message ----------
function showWelcome() {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }
  document.getElementById("welcome").textContent =
    greeting + ", and welcome to the portfolio of " + student.name + ".";
}

// ---------- 3. Dark mode toggle ----------
function setDarkMode(on) {
  document.documentElement.classList.toggle("dark-mode", on);
  const btn = document.getElementById("themeBtn");
  btn.textContent = on ? "Light mode" : "Dark mode";
  btn.setAttribute("aria-pressed", on);
  try { localStorage.setItem("darkMode", on); } catch (e) { /* storage unavailable */ }
}

document.getElementById("themeBtn").addEventListener("click", function () {
  setDarkMode(!document.documentElement.classList.contains("dark-mode"));
});

try { setDarkMode(localStorage.getItem("darkMode") === "true"); } catch (e) { setDarkMode(false); }

// ---------- 4. Projects and Show More ----------
function renderSkeleton() {
  document.getElementById("projectList").innerHTML =
    '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
}

function linkHtml(url) {
  return url.indexOf("http") === 0 ? '<a href="' + url + '" rel="noopener">' + url.replace("https://", "") + "</a>" : url;
}

function renderProjects() {
  let html = "";
  projects.forEach(function (p) {
    const hidden = p.extra && !showingAll ? " hidden" : "";
    html += '<article class="project' + (p.extra ? " extra" : "") + '"' + hidden + ">" +
      "<div><h3>" + p.title + '</h3><p class="mono stack">' + p.stack + "</p></div>" +
      "<div><p>" + p.description + "</p><p>" + linkHtml(p.link) + "</p></div></article>";
  });
  document.getElementById("projectList").innerHTML = html;
}

function toggleMoreProjects() {
  showingAll = !showingAll;
  document.querySelectorAll(".extra").forEach(function (card) {
    card.hidden = !showingAll;
  });
  const btn = document.getElementById("moreBtn");
  btn.textContent = showingAll ? "Show fewer projects" : "Show more projects";
  btn.setAttribute("aria-expanded", showingAll);
}

document.getElementById("moreBtn").addEventListener("click", toggleMoreProjects);
renderSkeleton();
setTimeout(renderProjects, 600); // skeleton shows briefly, then the cards appear

// ---------- 5. Skills tabs ----------
document.getElementById("tabs").addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#tabs button").forEach(function (b) {
    b.setAttribute("aria-pressed", b === btn);
  });
  document.getElementById("skillList").innerHTML =
    skills[btn.dataset.key].map(function (s) { return "<li>" + s + "</li>"; }).join("");
});

// ---------- 6. Contact form validation ----------
const checks = {
  name: function (v) { return v.trim().length < 2 ? "Enter your name." : ""; },
  email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, such as name@example.com."; },
  message: function (v) { return v.trim().length < 10 ? "Write at least 10 characters." : ""; }
};

function validateField(id) {
  const field = document.getElementById(id);
  const error = checks[id](field.value);
  document.getElementById(id + "Error").textContent = error;
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

Object.keys(checks).forEach(function (id) {
  const field = document.getElementById(id);
  field.addEventListener("input", function () { validateField(id); });
  field.addEventListener("blur", function () { validateField(id); });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // frontend demonstration: no normal form submission
  const status = document.getElementById("formStatus");
  const allValid = Object.keys(checks).map(validateField).every(Boolean);
  if (allValid) {
    status.className = "mono ok";
    status.textContent = "Thank you, " + document.getElementById("name").value.trim() +
      ". Your message passed validation. This form is a demonstration, so nothing was sent.";
    this.reset();
  } else {
    status.className = "mono bad";
    status.textContent = "Fix the highlighted fields and try again.";
  }
});

document.getElementById("copyBtn").addEventListener("click", function () {
  const msg = document.getElementById("copyMsg");
  if (navigator.clipboard) {
    navigator.clipboard.writeText(student.email).then(
      function () { msg.textContent = "Copied"; },
      function () { msg.textContent = "Copy failed. Select the address below."; });
  } else {
    msg.textContent = "Select the address below and copy it.";
  }
});

// ---------- 7. Active nav link and fade-in on scroll ----------
const navLinks = document.querySelectorAll(".nav nav a");
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach(function (s) { spy.observe(s); });

  const reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); reveal.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".fade").forEach(function (el) { reveal.observe(el); });
} else {
  document.querySelectorAll(".fade").forEach(function (el) { el.classList.add("visible"); });
}

// ---------- 8. Privacy and Terms pages (hash routing) ----------
function route() {
  const hash = location.hash.slice(1);
  const legal = hash === "privacy" || hash === "terms";
  document.getElementById("main").hidden = legal;
  document.getElementById("privacyPage").hidden = hash !== "privacy";
  document.getElementById("termsPage").hidden = hash !== "terms";
  if (legal) {
    window.scrollTo(0, 0);
  } else if (hash && document.getElementById(hash)) {
    document.getElementById(hash).scrollIntoView();
  }
}
window.addEventListener("hashchange", route);

showWelcome();
route();
