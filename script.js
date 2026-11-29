/* ==========================================================================
   ASMAULL HUSNA DISHA — ACADEMIC PORTFOLIO
   Small, beginner-friendly JavaScript file.

   It only does five things:
   1. Opens and closes the mobile navigation menu.
   2. Highlights the navigation link for the section you are viewing.
   3. Gently fades in sections as you scroll.
   4. Handles the "Print / PDF" and "Back to top" buttons.
   5. Fills a thin progress bar as the page is scrolled.

   Every line is plain browser JavaScript - no libraries or build tools.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 1. Mobile navigation menu ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function closeMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    // Clicking a link or pressing Escape closes the menu again.
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!mainNav.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- 2. Highlight the current section in the navigation ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveLink(sectionId) {
    navLinks.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + sectionId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      // Watch the part of the page just below the sticky header.
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- 3. Fade in content while scrolling ---------- */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Show it once; no need to keep watching this element.
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });

    // Safety net: if someone jumps with an anchor link or scrolls very fast,
    // show anything that is already above the bottom of the screen.
    function revealPassedElements() {
      revealElements.forEach(function (element) {
        if (element.getBoundingClientRect().top < window.innerHeight - 20) {
          element.classList.add("is-visible");
          revealObserver.unobserve(element);
        }
      });
    }

    let scrollTicking = false;
    window.addEventListener("scroll", function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        revealPassedElements();
        updateProgress();
        scrollTicking = false;
      });
    }, { passive: true });

    revealPassedElements();
  } else {
    // Older browsers: show everything without animation.
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  /* ---------- 4. Buttons ---------- */
  const printButton = document.getElementById("print-button");
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      if ("scrollBehavior" in document.documentElement.style) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    });
  }

  /* ---------- 5. Scroll progress bar ---------- */
  const progressBar = document.getElementById("scroll-progress");

  function updateProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = Math.min(100, Math.max(0, percent)) + "%";
  }

  updateProgress();
  window.addEventListener("resize", updateProgress);
});
