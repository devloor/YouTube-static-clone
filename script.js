document.addEventListener("DOMContentLoaded", () => {
  // Sidebar Toggle Logic
  const menuBtns = document.querySelectorAll(".menu-btn");
  const sidebar = document.querySelector(".sidebar");
  const mainContainer = document.querySelector(".main-container");
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  const isVideoPageSidebar = sidebar && sidebar.classList.contains("video-page-sidebar");

  function toggleSidebar() {
    if (!sidebar) return; // Guard clause

    // Video page: always use overlay mode (no persistent sidebar)
    if (isVideoPageSidebar || window.innerWidth < 1000) {
      // Mobile/Tablet or Video Page: Toggle overlay sidebar
      sidebar.classList.toggle("mobile-open");
      overlay.classList.toggle("active");

      if (sidebar.classList.contains("mobile-open")) {
        document.body.style.overflow = "hidden"; // Prevent background scrolling
      } else {
        document.body.style.overflow = "";
      }
    } else {
      // Desktop: Toggle between full and mini sidebar
      sidebar.classList.toggle("mini-sidebar");
      if (mainContainer) mainContainer.classList.toggle("large-container");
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

  // ===== VIDEO PLAYER CONTROLS =====
  const cssPlayer = document.querySelector(".css-player");
  if (cssPlayer) {
    const centerPlayBtn = document.getElementById("center-play-btn");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const settingsBtn = document.getElementById("settings-btn");
    const settingsPopup = document.getElementById("settings-popup");
    const theaterBtn = document.getElementById("theater-btn");
    const fullscreenBtn = document.getElementById("fullscreen-btn");
    const volumeBtn = document.getElementById("volume-btn");
    const volumeSlider = document.getElementById("volume-slider");
    const subtitlesBtn = document.getElementById("subtitles-btn");
    const subtitlesOverlay = document.getElementById("subtitles-overlay");
    const progressBar = document.getElementById("progress-bar");
    const progressFill = document.getElementById("progress-fill");
    const progressDot = document.getElementById("progress-dot");
    const playerWrapper = cssPlayer.closest(".player-wrapper");
    const videoLayout = document.querySelector(".video-container-layout");

    let isPaused = true; // Start paused so user clicks to "play"
    cssPlayer.classList.add("paused"); // Start in paused state

    // --- Play/Pause ---
    function togglePlayPause() {
      isPaused = !isPaused;
      cssPlayer.classList.toggle("paused", isPaused);

      const icon = isPaused ? "play_arrow" : "pause";
      if (playPauseBtn) {
        playPauseBtn.querySelector(".material-icons").textContent = icon;
      }
      if (centerPlayBtn) {
        centerPlayBtn.querySelector(".material-icons").textContent = icon;
      }
    }

    if (centerPlayBtn) {
      centerPlayBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlayPause();
      });
    }
    if (playPauseBtn) {
      playPauseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlayPause();
      });
    }
    // Click anywhere on the player to toggle play/pause
    cssPlayer.addEventListener("click", (e) => {
      // Don't toggle if clicking controls area
      if (e.target.closest(".player-controls") || e.target.closest(".settings-popup")) return;
      togglePlayPause();
    });

    // --- Settings Popup ---
    if (settingsBtn && settingsPopup) {
      settingsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = settingsPopup.classList.toggle("open");
        settingsBtn.classList.toggle("settings-open", isOpen);
      });

      // Speed options
      const speedOptions = settingsPopup.querySelectorAll("#speed-options .settings-option");
      speedOptions.forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          speedOptions.forEach((o) => o.classList.remove("active"));
          opt.classList.add("active");
        });
      });

      // Quality options
      const qualityOptions = settingsPopup.querySelectorAll("#quality-options .settings-option");
      qualityOptions.forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          qualityOptions.forEach((o) => o.classList.remove("active"));
          opt.classList.add("active");
        });
      });

      // Close settings when clicking outside
      document.addEventListener("click", (e) => {
        if (!settingsPopup.contains(e.target) && !settingsBtn.contains(e.target)) {
          settingsPopup.classList.remove("open");
          settingsBtn.classList.remove("settings-open");
        }
      });
    }

    // --- Theater Mode ---
    if (theaterBtn && videoLayout) {
      theaterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isTheater = videoLayout.classList.toggle("theater-mode");
        theaterBtn.querySelector(".material-icons").textContent = isTheater
          ? "close_fullscreen"
          : "crop_free";
      });
    }

    // --- Fullscreen ---
    if (fullscreenBtn && playerWrapper) {
      fullscreenBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!document.fullscreenElement) {
          playerWrapper.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });

      document.addEventListener("fullscreenchange", () => {
        const isFs = !!document.fullscreenElement;
        fullscreenBtn.querySelector(".material-icons").textContent = isFs
          ? "fullscreen_exit"
          : "fullscreen";
      });
    }

    // --- Volume ---
    let isMuted = false;
    let lastVolume = 75;

    if (volumeBtn) {
      volumeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        isMuted = !isMuted;
        volumeBtn.querySelector(".material-icons").textContent = isMuted
          ? "volume_off"
          : "volume_up";
        if (volumeSlider) {
          if (isMuted) {
            lastVolume = volumeSlider.value;
            volumeSlider.value = 0;
          } else {
            volumeSlider.value = lastVolume;
          }
        }
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener("input", (e) => {
        e.stopPropagation();
        const val = parseInt(volumeSlider.value);
        if (val === 0) {
          isMuted = true;
          volumeBtn.querySelector(".material-icons").textContent = "volume_off";
        } else {
          isMuted = false;
          lastVolume = val;
          volumeBtn.querySelector(".material-icons").textContent =
            val < 50 ? "volume_down" : "volume_up";
        }
      });
      // Prevent click from propagating to player (would toggle play/pause)
      volumeSlider.addEventListener("click", (e) => e.stopPropagation());
    }

    // --- Subtitles Toggle ---
    let subtitlesOn = false;
    let subtitleTimer = null;

    if (subtitlesBtn) {
      subtitlesBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        subtitlesOn = !subtitlesOn;
        subtitlesBtn.classList.toggle("subtitles-active", subtitlesOn);

        if (subtitlesOverlay) {
          subtitlesOverlay.querySelector("span").textContent = subtitlesOn
            ? "Subtitles / CC are ON"
            : "Subtitles / CC are OFF";
          subtitlesOverlay.classList.add("visible");
          clearTimeout(subtitleTimer);
          subtitleTimer = setTimeout(() => {
            subtitlesOverlay.classList.remove("visible");
          }, 1500);
        }
      });
    }

    // --- Progress Bar Click-to-Seek ---
    if (progressBar && progressFill && progressDot) {
      progressBar.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pct = Math.max(0, Math.min(100, (clickX / rect.width) * 100));

        // Stop the running animations
        progressFill.style.animation = "none";
        progressDot.style.animation = "none";

        // Set position directly
        progressFill.style.width = pct + "%";
        progressDot.style.left = pct + "%";

        // If playing, restart animations from this point after a brief moment
        if (!isPaused) {
          const remainingPct = 100 - pct;
          const remainingTime = (remainingPct / 100) * 30; // 30s total
          requestAnimationFrame(() => {
            progressFill.style.animation = `progress-fill ${remainingTime}s linear forwards`;
            progressFill.style.animationDelay = "0s";
            progressFill.style.width = "";
            // Override keyframes start
            progressFill.style.setProperty("--seek-start", pct + "%");

            progressDot.style.animation = `dot-position ${remainingTime}s linear forwards`;
            progressDot.style.animationDelay = "0s";
            progressDot.style.left = "";
            progressDot.style.setProperty("--seek-start", pct + "%");
          });
        }
      });
    }
  }

  // ===== DYNAMIC VIDEO NAVIGATION =====

  /**
   * Extracts video data from a .video-card element.
   * Returns an object with title, channel, meta (views/date), thumbnail, duration.
   */
  function extractVideoCardData(card) {
    const title = card.querySelector(".video-title")?.textContent?.trim() || "";
    const channel = card.querySelector(".channel-name")?.textContent?.trim() || "";
    const meta = card.querySelector(".video-meta")?.textContent?.trim() || "";
    const thumbnail = card.querySelector(".thumbnail")?.src || "";
    const duration = card.querySelector(".duration")?.textContent?.trim() || "";
    const avatarImg = card.querySelector(".channel-avatar");
    const avatar = avatarImg ? avatarImg.src : "";
    return { title, channel, meta, thumbnail, duration, avatar };
  }

  /**
   * Extracts video data from a .suggestion-card element (sidebar on video page).
   */
  function extractSuggestionCardData(card) {
    const title = card.querySelector(".suggestion-title")?.textContent?.trim() || "";
    const channel = card.querySelector(".suggestion-channel")?.textContent?.trim() || "";
    const meta = card.querySelector(".suggestion-meta")?.textContent?.trim() || "";
    const thumbnail = card.querySelector(".suggestion-thumbnail img")?.src || "";
    const duration = card.querySelector(".duration")?.textContent?.trim() || "";
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(channel)}&background=random`;
    return { title, channel, meta, thumbnail, duration, avatar };
  }

  /**
   * Stores video data in localStorage and navigates to video.html.
   */
  function navigateToVideo(data) {
    localStorage.setItem("yt_video_data", JSON.stringify(data));
    window.location.href = "video.html";
  }

  // --- Intercept .video-card clicks on all pages ---
  const videoCards = document.querySelectorAll(".video-card");
  videoCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const data = extractVideoCardData(card);
      navigateToVideo(data);
    });
    // Also intercept the thumbnail link so it doesn't navigate directly
    const thumbLink = card.querySelector(".thumbnail-container");
    if (thumbLink) {
      thumbLink.addEventListener("click", (e) => {
        e.preventDefault();
        const data = extractVideoCardData(card);
        navigateToVideo(data);
      });
    }
  });

  // --- Intercept .suggestion-card clicks on video.html ---
  const suggestionCards = document.querySelectorAll(".suggestion-card");
  suggestionCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const data = extractSuggestionCardData(card);
      navigateToVideo(data);
    });
  });

  // --- Populate video.html from localStorage ---
  const isVideoPage = document.querySelector(".video-page-body");
  if (isVideoPage) {
    const storedData = localStorage.getItem("yt_video_data");
    if (storedData) {
      try {
        const data = JSON.parse(storedData);

        // Update video title
        const titleEl = document.querySelector(".video-title-large");
        if (titleEl && data.title) {
          titleEl.textContent = data.title;
          document.title = data.title + " - YouTube Clone";
        }

        // Update channel name
        const channelLink = document.querySelector(".channel-name-link");
        if (channelLink && data.channel) {
          channelLink.textContent = data.channel;
        }

        // Update channel avatar
        const channelAvatar = document.querySelector(".channel-avatar-large");
        if (channelAvatar && data.avatar) {
          channelAvatar.src = data.avatar;
        }

        // Update subscriber count with a generated value
        const subCount = document.querySelector(".sub-count");
        if (subCount && data.channel) {
          // Generate a believable subscriber count from channel name
          const subs = ["125K", "500K", "1.2M", "3.45M", "890K", "2.1M", "45K", "750K"];
          const idx = data.channel.length % subs.length;
          subCount.textContent = subs[idx] + " subscribers";
        }

        // Update view count and upload date from meta string "100K views • 2 days ago"
        if (data.meta) {
          const viewCountEl = document.querySelector(".view-count-bold");
          const uploadDateEl = document.querySelector(".upload-date");
          const parts = data.meta.split("•").map((s) => s.trim());
          if (viewCountEl && parts[0]) {
            viewCountEl.textContent = parts[0];
          }
          if (uploadDateEl && parts[1]) {
            uploadDateEl.textContent = parts[1];
          }
        }

        // Update description text
        const descText = document.querySelector(".description-text");
        if (descText && data.title && data.channel) {
          descText.innerHTML = `
            <p>${data.channel}'s video: "${data.title}"</p>
            <p>Enjoy this content and don't forget to like and subscribe!</p>
            <br />
            <p class="show-more">Show more</p>
          `;
        }

        // Update player timestamp based on duration
        const timestampEl = document.getElementById("player-timestamp");
        if (timestampEl && data.duration) {
          timestampEl.textContent = "0:00 / " + data.duration;
        }

        // Update "From Channel" pill text
        const categoryPills = document.querySelectorAll(
          ".secondary-column .category-pill"
        );
        if (categoryPills.length >= 2 && data.channel) {
          categoryPills[1].textContent = "From " + data.channel;
        }
      } catch (e) {
        // Silently fail if JSON is invalid
      }
    }
  }
});
