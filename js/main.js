(function () {
  const STORAGE_KEY = "portfolio-theme";
  const SECTIONS = ["hero", "about", "skills", "education", "certificates", "projects", "experience", "contact"];
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const icon = toggle.querySelector(".theme-toggle__icon");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollProgressFill = document.getElementById("scroll-progress-fill");
  const scrollDots = document.querySelectorAll(".scroll-dot");
  const imageViewer = document.querySelector(".image-viewer");
  const imageViewerImage = imageViewer.querySelector(".image-viewer__image");
  const imageViewerClose = imageViewer.querySelector(".image-viewer__close");

  document.querySelectorAll(".cert-item__link").forEach(function (link) {
    link.addEventListener("click", function (event) {
      const imagePath = new URL(link.href).pathname;

      if (!/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(imagePath)) {
        return;
      }

      event.preventDefault();
      const certificateName = link.closest(".cert-item").querySelector(".cert-item__name");
      imageViewerImage.src = link.href;
      imageViewerImage.alt = certificateName.textContent.trim();
      imageViewer.showModal();
    });
  });

  imageViewerClose.addEventListener("click", function () {
    imageViewer.close();
  });

  imageViewer.addEventListener("click", function (event) {
    if (event.target === imageViewer) {
      imageViewer.close();
    }
  });

  imageViewer.addEventListener("close", function () {
    imageViewerImage.removeAttribute("src");
    imageViewerImage.alt = "";
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";

    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    icon.textContent = isDark ? "☀" : "🌙";
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    applyTheme(saved || "dark");
  }

  function setNavOpen(isOpen) {
    siteNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  function setActiveNavLink() {
    let currentSection = "hero";
    const headerOffset = getHeaderOffset();

    SECTIONS.forEach(function (id) {
      const section = document.getElementById(id);

      if (!section) {
        return;
      }

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop - headerOffset - sectionHeight / 3) {
        currentSection = id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");

      link.classList.toggle(
        "is-active",
        href === "#" + currentSection
      );
    });
  }

  function getHeaderOffset() {
    const headerHeight = getComputedStyle(root).getPropertyValue("--header-height");
    return parseFloat(headerHeight) || 64;
  }

  function updateScrollProgressBar() {
    if (!scrollProgressFill) return;
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll <= 0) {
      scrollProgressFill.style.height = "0%";
      return;
    }
    const scrollPercentage = (window.scrollY / totalScroll) * 100;
    scrollProgressFill.style.height = scrollPercentage + "%";
  }

  function highlightScrollDots() {
    let currentSection = "hero";
    const headerOffset = getHeaderOffset();

    SECTIONS.forEach(function (id) {
      const section = document.getElementById(id);
      if (!section) return;

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop - headerOffset - sectionHeight / 3) {
        currentSection = id;
      }
    });

    scrollDots.forEach(function (dot) {
      const dataSec = dot.getAttribute("data-section");
      dot.classList.toggle("is-active", dataSec === currentSection);
    });
  }

  function updateScrollProgress() {
    updateScrollProgressBar();
    highlightScrollDots();
  }

  toggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setNavOpen(false);
    });
  });

  // Projects filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });

      updateScrollProgress();
    });
  });

  window.addEventListener("hashchange", function () {
    setActiveNavLink();
    updateScrollProgress();
  });

  window.addEventListener("scroll", function () {
    updateScrollProgress();
    setActiveNavLink();
  }, { passive: true });
  // Ambient Mouse Glow Tracking
  const mouseGlow = document.getElementById("mouse-glow");
  if (mouseGlow) {
    window.addEventListener("mousemove", function (e) {
      mouseGlow.style.opacity = "1";
      mouseGlow.style.left = e.clientX + "px";
      mouseGlow.style.top = e.clientY + "px";
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      mouseGlow.style.opacity = "0";
    });
  }

  // Interactive Hero Terminal Console
  const terminalOutput = document.getElementById("terminal-output");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");

  if (terminalOutput && terminalForm && terminalInput) {
    const startupLines = [
      "sanjeev.shrestha login: guest",
      "password: **********",
      "welcome to portfolio console v2.0.4",
      "status: student @ islington college",
      "connection: secure [port 8080]",
      'type "help" to list available commands.'
    ];

    function printLine(text, type = "response", delay = 0) {
      setTimeout(function () {
        const line = document.createElement("div");
        line.className = "terminal-console__line terminal-console__line--" + type;
        line.textContent = text;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }, delay);
    }

    function runStartupSequence() {
      startupLines.forEach(function (line, index) {
        printLine(line, "response", index * 200);
      });
    }

    terminalForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const rawInput = terminalInput.value;
      const cmd = rawInput.trim().toLowerCase();
      terminalInput.value = "";

      if (cmd === "") {
        return;
      }

      printLine("guest@portfolio:~$ " + rawInput, "command", 0);

      setTimeout(function () {
        handleCommand(cmd);
      }, 100);
    });

    function handleCommand(cmd) {
      switch (cmd) {
        case "help":
          printLine("Available commands:", "response");
          printLine("  help     - Show this help listing", "response");
          printLine("  about    - Display about me summary", "response");
          printLine("  skills   - List technical skill details", "response");
          printLine("  projects - List current highlighted projects", "response");
          printLine("  clear    - Clear terminal screen", "response");
          printLine("  sudo     - Gain administrator privileges", "response");
          break;
        case "about":
          printLine("Sanjeev Shrestha — BSc Computing with AI, Islington College.", "response");
          printLine("Passionate about AI, machine learning, and software development.", "response");
          printLine("AWS certified. Harvard CS50 graduate. DSML trained.", "response");
          break;
        case "skills":
          printLine("Languages: Python, Java, HTML, CSS, JavaScript", "response");
          printLine("AI/ML: Machine Learning, Artificial Intelligence (learning)", "response");
          printLine("Tools: Git, GitHub, VS Code, AWS Cloud", "response");
          break;
        case "projects":
          printLine("1. MedStore Pvt. Ltd. - CLI medicine inventory system.", "response");
          printLine("2. AI Model Subscription Manager - Java Swing desktop app.", "response");
          printLine("3. Personal Portfolio - This site. HTML, CSS, JS.", "response");
          break;
        case "clear":
          terminalOutput.innerHTML = "";
          break;
        case "sudo":
          printLine("guest is not in the sudoers file. This incident will be reported.", "response");
          break;
        default:
          printLine("Command not found: " + cmd + '. Type "help" for a list of commands.', "response");
      }
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    runStartupSequence();
  }

  // 3D Card Tilt Effect
  const tiltCards = document.querySelectorAll(".skill-icon-card, .cert-group, .edu-card__body, .exp-card__body, .project-list__item, .terminal-box"); tiltCards.forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      const dx = x - xc;
      const dy = y - yc;

      const tiltX = -(dy / yc) * 6;
      const tiltY = (dx / xc) * 6;

      card.style.transform = "perspective(1000px) rotateX(" + tiltX + "deg) rotateY(" + tiltY + "deg) scale3d(1.02, 1.02, 1.02)";
      card.style.zIndex = "15";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      card.style.zIndex = "1";
    });
  });

  // Intersection Observer for scroll entrance reveal animations
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  window.addEventListener("resize", updateScrollProgress);

  initTheme();
  setActiveNavLink();
  updateScrollProgress();
})();
