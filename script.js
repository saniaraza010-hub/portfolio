const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Update this address to your own email before publishing.
const portfolioEmail = "saniaraza010@gmail.com";
document.getElementById("emailLink").href = `mailto:${portfolioEmail}`;
document.getElementById("emailLink").textContent = `${portfolioEmail} ↗`;

const whatsappNumber = "923341851097";
const whatsappMessage = "Hello Saniya, I saw your portfolio and would like to talk.";
document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
});
// ===== Contact form (Formspree) =====
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button[type='submit']");
    button.disabled = true;
    formNote.textContent = "Sending...";
    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        form.reset();
        formNote.textContent = "Thank you! Your message has been sent.";
      } else {
        formNote.textContent = "Something went wrong. Please email me directly.";
      }
    } catch (err) {
      formNote.textContent = "Network error. Please try again.";
    }
    button.disabled = false;
  });
}

// ===== Dark mode =====
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  const setTheme = (dark) => {
    document.body.classList.toggle("dark", dark);
    themeToggle.textContent = dark ? "☀️" : "🌙";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved === "dark");
  themeToggle.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));
}

// ===== Active menu link =====
const pageSections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
pageSections.forEach((s) => spy.observe(s));

// ===== Progress bar + back to top =====
const progressBar = document.getElementById("progressBar");
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  if (progressBar) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  if (toTop) toTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Skill bars =====
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.level + "%";
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".bar-fill").forEach((b) => barObserver.observe(b));

// ===== Counter animation =====
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 1500, 1);
    el.textContent = Math.floor(p * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

  // ===== Scroll reveal =====
const revealItems = document.querySelectorAll(
  ".section-heading, .about-content, .qual-item, .skill-card, .project-card, .contact-inner > div, .contact-form"
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("show");
    // animation khatam hone par class hata do, taake hover effects theek chalein
    el.addEventListener("animationend", () => el.classList.remove("reveal", "show"), { once: true });
    revealObserver.unobserve(el);
  });
}, { threshold: 0.15 });

revealItems.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.animationDelay = (i % 3) * 0.12 + "s";
  revealObserver.observe(el);
});
  
  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  document.getElementById("formNote").textContent = "Opening your email app…";
  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
});

<button class="to-top" id="toTop" aria-label="Back to top">↑</button>
<script>
  const items = document.querySelectorAll(
    'section h2, section h3, section p, section img, section form'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    observer.observe(el);
  });
</script>
  
// ===== Typing effect =====
(function () {
  const words = ["responsive websites", "clean UI designs", "frontend projects"];
  const el = document.getElementById("typed");
  if (!el) return;
  let w = 0, c = 0, deleting = false;

  function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 100); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1200); }
    else if (c > 0) { c--; setTimeout(tick, 50); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
  }
  tick();
})();
