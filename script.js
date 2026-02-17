document.addEventListener("DOMContentLoaded", () => {
  // Sidebar Toggle Logic
  const menuBtns = document.querySelectorAll(".menu-btn");
  const sidebar = document.querySelector(".sidebar");
  const mainContainer = document.querySelector(".main-container");
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  function toggleSidebar() {
    if (!sidebar) return; // Guard clause

    if (window.innerWidth >= 1000) {
      // Desktop: Toggle between full and mini sidebar
      sidebar.classList.toggle("mini-sidebar");
      if (mainContainer) mainContainer.classList.toggle("large-container");
    } else {
      // Mobile/Tablet: Toggle overlay sidebar
      sidebar.classList.toggle("mobile-open");
      overlay.classList.toggle("active");

      if (sidebar.classList.contains("mobile-open")) {
        document.body.style.overflow = "hidden"; // Prevent background scrolling
      } else {
        document.body.style.overflow = "";
      }
    }
  }

  menuBtns.forEach((btn) => {
    btn.addEventListener("click", toggleSidebar);
  });

  overlay.addEventListener("click", () => {
    if (sidebar) sidebar.classList.remove("mobile-open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  });

  // Category Pill Logic
  const categoryPills = document.querySelectorAll(".category-pill");

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      // Remove active class from all pills in the same container
      const container = pill.parentElement;
      container
        .querySelectorAll(".category-pill")
        .forEach((p) => p.classList.remove("active"));
      // Add active class to clicked pill
      pill.classList.add("active");
    });
  });
  // Theme Toggle Logic
  const themeBtn = document.querySelectorAll("#theme-toggle");

  // Check local storage on load
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "light") {
    document.body.classList.add("light-mode");
    // Update icon immediately
    const btnIcon = document.querySelector("#theme-toggle .material-icons");
    if (btnIcon) btnIcon.textContent = "dark_mode";
  }

  function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");
    // Save to local storage
    localStorage.setItem("theme", isLight ? "light" : "dark");

    // Update icon
    const btnIcon = document.querySelector("#theme-toggle .material-icons");
    if (btnIcon) {
      btnIcon.textContent = isLight ? "dark_mode" : "light_mode";
    }
  }

  const singleThemeBtn = document.getElementById("theme-toggle");
  if (singleThemeBtn) {
    singleThemeBtn.addEventListener("click", toggleTheme);
  }

  // Shorts caption auto-hide (3s inactivity)
  const shortsContainer = document.querySelector(".shorts-container");
  if (shortsContainer) {
    let hideTimer = null;

    function showCaptions() {
      shortsContainer.classList.remove("captions-hidden");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        shortsContainer.classList.add("captions-hidden");
      }, 3000);
    }

    // Start the initial timer
    showCaptions();

    // Reset on any mouse or touch activity
    shortsContainer.addEventListener("mousemove", showCaptions);
    shortsContainer.addEventListener("touchstart", showCaptions);
    shortsContainer.addEventListener("click", showCaptions);
    shortsContainer.addEventListener("scroll", showCaptions);
  }
});
