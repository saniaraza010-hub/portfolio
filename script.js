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
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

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
