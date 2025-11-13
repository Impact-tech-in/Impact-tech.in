window.addEventListener("load", () => {
  const intro = document.getElementById("logo-intro");
  if (intro) {
    setTimeout(() => {
      intro.style.opacity = "0";
      setTimeout(() => {
        intro.style.display = "none";
      }, 1000);
    }, 1800); // Show for 1.8 seconds
  }
});

// Consolidated DOM ready logic (merged handlers, contact sends to server)
document.addEventListener("DOMContentLoaded", () => {
  // mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    // close when link clicked (mobile)
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  // back-to-top show/hide
  const backTop = document.getElementById("backTop");
  if (backTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 360) backTop.classList.add("show");
      else backTop.classList.remove("show");
    });
    backTop.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // === HERO SLIDER ===
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0) {
    function showSlide(index) {
      slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    }
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }
    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    }
    if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); resetInterval(); });
    if (prevBtn) prevBtn.addEventListener("click", () => { prevSlide(); resetInterval(); });

    function startSlider() { slideInterval = setInterval(nextSlide, 5000); }
    function resetInterval() { clearInterval(slideInterval); startSlider(); }

    showSlide(currentSlide);
    startSlider();
  }

  // === SMOOTH SCROLL ===
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href") || "";
      if (!href.startsWith("#")) return; // allow normal navigation for external links
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({ top: targetSection.offsetTop - 60, behavior: "smooth" });
      }
    });
  });

  // === REVEAL ON SCROLL ===
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => obs.observe(r));
  }

  // === HERO PARALLAX ===
  (function heroParallax() {
    const hero = document.querySelector(".hero-slider");
    const heroBg = document.querySelector(".hero-bg");
    if (!hero || !heroBg) return;
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroBg.style.transform = `translate3d(${x * 6}px, ${y * 4}px, 0) scale(1.02)`;
    });
  })();

  // === SLIDING BUTTON INTERACTION ===
  document.querySelectorAll(".slide-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.add("clicked");
      setTimeout(() => btn.classList.remove("clicked"), 300);
    });
  });

  // === CONTACT FORM - send to feedback server ===
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").trim();
      const email = (data.get("email") || "").trim();
      const message = (data.get("message") || "").trim();

      if (!name || !email || !message) {
        status.textContent = "⚠️ Please complete all fields.";
        status.style.color = "#ff8a8a";
        return;
      }

      status.textContent = "⏳ Sending...";
      status.style.color = "#ffd580";

      const SERVER_URL = "http://localhost:5000/send-feedback"; // change if hosted

      try {
        const res = await fetch(SERVER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, page: window.location.href }),
        });

        const json = await res.json().catch(() => ({}));

        if (res.ok && json.ok) {
          status.textContent = "✅ Message sent. Thank you!";
          status.style.color = "#9ff3c6";
          form.reset();
        } else {
          status.textContent = "⚠️ Sending failed: " + (json.error || res.statusText || "Server error");
          status.style.color = "#ff8a8a";
        }
      } catch (err) {
        console.error("Send feedback error:", err);
        status.textContent = "⚠️ Network error. Is the server running?";
        status.style.color = "#ff8a8a";
      }

      setTimeout(() => (status.textContent = ""), 6000);
    });
  }

  // === NAV ACTIVE ===
  (function () {
    const links = document.querySelectorAll(".nav-links a");
    const current = location.pathname.split("/").pop() || "Impacttech.html";
    links.forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      if (href === current || (href === "Impacttech.html" && current === "")) a.classList.add("active");
      else a.classList.remove("active");
    });
  })();
});

// logo intro particles + finish sequence
window.addEventListener("load", () => {
  const intro = document.getElementById("logo-intro");
  if (!intro) return;

  if (!intro.querySelector(".logo-intro-tag")) {
    const tag = document.createElement("div");
    tag.className = "logo-intro-tag";
    tag.textContent = "Innovating for education, safety & equity";
    intro.appendChild(tag);
  }

  let particleContainer = document.getElementById("logo-particles");
  if (!particleContainer) {
    particleContainer = document.createElement("div");
    particleContainer.id = "logo-particles";
    intro.appendChild(particleContainer);
  }

  function spawnParticles(count = 22) {
    const rect = intro.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      const size = Math.floor(6 + Math.random() * 18);
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      const x = (rect.width / 2) - 80 + (Math.random() * 160);
      const y = rect.height / 2 + (Math.random() * 40) - 20;
      p.style.left = `${x + (Math.random() * 40 - 20)}px`;
      p.style.top = `${y + (Math.random() * 40 - 20)}px`;
      p.style.animationDuration = (1.6 + Math.random() * 1.6).toFixed(2) + "s";
      p.style.animationDelay = (Math.random() * 0.6) + "s";
      particleContainer.appendChild(p);
      p.addEventListener("animationend", () => p.remove());
    }
  }

  function finishIntro() {
    intro.classList.add("intro-hide");
    setTimeout(() => { if (intro.parentNode) intro.remove(); }, 900);
  }

  setTimeout(() => spawnParticles(26), 220);
  setTimeout(() => spawnParticles(12), 620);
  setTimeout(() => spawnParticles(8), 1200);
  const totalShow = 2600;
  setTimeout(() => finishIntro(), totalShow);
  intro.addEventListener("click", () => finishIntro());
  setTimeout(() => { if (document.getElementById("logo-intro")) finishIntro(); }, 6000);
});

// Logo intro finish (safe: only runs if #logo-intro present)
window.addEventListener("load", () => {
  const intro = document.getElementById("logo-intro");
  if (!intro) return;

  // keep intro visible for 1800ms then fade out
  const SHOW_MS = 1800;
  setTimeout(() => {
    intro.classList.add("intro-hide");
    // remove from DOM after transition
    setTimeout(() => {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, 1000);
  }, SHOW_MS);

  // allow click to skip intro
  intro.addEventListener("click", () => {
    intro.classList.add("intro-hide");
    setTimeout(() => { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 400);
  });
});

// Enhanced logo intro sparkles (non-blocking, safe if element missing)
window.addEventListener("load", () => {
  const intro = document.getElementById("logo-intro");
  if (!intro) return;

  const wrap = intro.querySelector(".logo-wrap") || intro;
  // spawn a few sparkles around the logo
  function spawnSpark() {
    const s = document.createElement("div");
    s.className = "logo-spark";
    const rect = wrap.getBoundingClientRect();
    // random position around logo center
    const rx = rect.width * (0.2 + Math.random() * 0.6);
    const ry = rect.height * (0.2 + Math.random() * 0.6);
    s.style.left = `${rx}px`;
    s.style.top = `${ry}px`;
    s.style.width = `${6 + Math.round(Math.random() * 8)}px`;
    s.style.height = s.style.width;
    wrap.appendChild(s);
    // remove after animation
    setTimeout(() => { if (s.parentNode) s.parentNode.removeChild(s); }, 1200);
  }

  // gentle periodic sparkles while intro visible
  const sparkInterval = setInterval(() => {
    spawnSpark();
  }, 210);

  // finish intro after show time
  const SHOW_MS = 1800;
  setTimeout(() => {
    intro.classList.add("intro-hide");
    clearInterval(sparkInterval);
    setTimeout(() => { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 700);
  }, SHOW_MS);

  // allow click to skip
  intro.addEventListener("click", () => {
    intro.classList.add("intro-hide");
    clearInterval(sparkInterval);
    setTimeout(() => { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 400);
  });
});

// Add this small block at the end of myweb.js (or replace if already present)
(function () {
  // keep nav active across pages
  const links = document.querySelectorAll(".nav-links a");
  const current = location.pathname.split("/").pop() || "Impacttech.html";
  links.forEach((a) => {
    const href = a.getAttribute("href");
    if (!href) return;
    if (href === current || (href === "Impacttech.html" && current === "")) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });
})();

