document.addEventListener("DOMContentLoaded", () => {
  // The video page and narrow screens use an overlay sidebar.
  const menuBtns = document.querySelectorAll(".menu-btn");
  const sidebar = document.querySelector(".sidebar");
  const mainContainer = document.querySelector(".main-container");
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  const isVideoPageSidebar = sidebar && sidebar.classList.contains("video-page-sidebar");

  function toggleSidebar() {
    if (!sidebar) return;

    if (isVideoPageSidebar || window.innerWidth < 1000) {
      sidebar.classList.toggle("mobile-open");
      overlay.classList.toggle("active");

      if (sidebar.classList.contains("mobile-open")) {
        document.body.style.overflow = "hidden"; // Prevent background scrolling
      } else {
        document.body.style.overflow = "";
      }
    } else {
      // On desktop, switch between the full and compact sidebar.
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

  const categoryPills = document.querySelectorAll(".category-pill");

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const container = pill.parentElement;
      container
        .querySelectorAll(".category-pill")
        .forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });
  const themeBtn = document.querySelectorAll("#theme-toggle");

  // Restore the saved theme when the page loads.
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "light") {
    document.body.classList.add("light-mode");
    const btnIcon = document.querySelector("#theme-toggle .material-icons");
    if (btnIcon) btnIcon.textContent = "dark_mode";
  }

  function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");

    const btnIcon = document.querySelector("#theme-toggle .material-icons");
    if (btnIcon) {
      btnIcon.textContent = isLight ? "dark_mode" : "light_mode";
    }
  }

  const singleThemeBtn = document.getElementById("theme-toggle");
  if (singleThemeBtn) {
    singleThemeBtn.addEventListener("click", toggleTheme);
  }

  // Hide Shorts captions after three seconds without interaction.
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

    showCaptions();

    // Keep captions visible while the viewer interacts with the short.
    shortsContainer.addEventListener("mousemove", showCaptions);
    shortsContainer.addEventListener("touchstart", showCaptions);
    shortsContainer.addEventListener("click", showCaptions);
    shortsContainer.addEventListener("scroll", showCaptions);
  }

  // Simulated video player controls.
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

    // Play and pause.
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

    // Settings menu.
    if (settingsBtn && settingsPopup) {
      settingsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = settingsPopup.classList.toggle("open");
        settingsBtn.classList.toggle("settings-open", isOpen);
      });

      const speedOptions = settingsPopup.querySelectorAll("#speed-options .settings-option");
      speedOptions.forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          speedOptions.forEach((o) => o.classList.remove("active"));
          opt.classList.add("active");
        });
      });

      const qualityOptions = settingsPopup.querySelectorAll("#quality-options .settings-option");
      qualityOptions.forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          qualityOptions.forEach((o) => o.classList.remove("active"));
          opt.classList.add("active");
        });
      });

      // Close the menu when the user clicks elsewhere.
      document.addEventListener("click", (e) => {
        if (!settingsPopup.contains(e.target) && !settingsBtn.contains(e.target)) {
          settingsPopup.classList.remove("open");
          settingsBtn.classList.remove("settings-open");
        }
      });
    }

    // Theater mode.
    if (theaterBtn && videoLayout) {
      theaterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isTheater = videoLayout.classList.toggle("theater-mode");
        theaterBtn.querySelector(".material-icons").textContent = isTheater
          ? "close_fullscreen"
          : "crop_free";
      });
    }

    // Fullscreen.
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

    // Volume.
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
      // Keep clicks on the slider from toggling playback.
      volumeSlider.addEventListener("click", (e) => e.stopPropagation());
    }

    // Subtitles.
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

    // Seeking restarts the CSS playback animation from the selected position.
    if (progressBar && progressFill && progressDot) {
      progressBar.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pct = Math.max(0, Math.min(100, (clickX / rect.width) * 100));

        progressFill.style.animation = "none";
        progressDot.style.animation = "none";

        progressFill.style.width = pct + "%";
        progressDot.style.left = pct + "%";

        if (!isPaused) {
          const remainingPct = 100 - pct;
          const remainingTime = (remainingPct / 100) * 30; // 30s total
          requestAnimationFrame(() => {
            progressFill.style.animation = `progress-fill ${remainingTime}s linear forwards`;
            progressFill.style.animationDelay = "0s";
            progressFill.style.width = "";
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

  // Video card navigation.

  // Collect the details shown on the video page from a feed card.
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

  // Collect the same details from a recommended video.
  function extractSuggestionCardData(card) {
    const title = card.querySelector(".suggestion-title")?.textContent?.trim() || "";
    const channel = card.querySelector(".suggestion-channel")?.textContent?.trim() || "";
    const meta = card.querySelector(".suggestion-meta")?.textContent?.trim() || "";
    const thumbnail = card.querySelector(".suggestion-thumbnail img")?.src || "";
    const duration = card.querySelector(".duration")?.textContent?.trim() || "";
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(channel)}&background=random`;
    return { title, channel, meta, thumbnail, duration, avatar };
  }

  // Save the selected video before opening its page.
  function navigateToVideo(data) {
    localStorage.setItem("yt_video_data", JSON.stringify(data));
    window.location.href = "video.html";
  }

  // Open the video page when a feed card is selected.
  const videoCards = document.querySelectorAll(".video-card");
  videoCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const data = extractVideoCardData(card);
      navigateToVideo(data);
    });
    // Keep the thumbnail link on the same navigation path as the rest of the card.
    const thumbLink = card.querySelector(".thumbnail-container");
    if (thumbLink) {
      thumbLink.addEventListener("click", (e) => {
        e.preventDefault();
        const data = extractVideoCardData(card);
        navigateToVideo(data);
      });
    }
  });

  // Recommendations use the same video page.
  const suggestionCards = document.querySelectorAll(".suggestion-card");
  suggestionCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const data = extractSuggestionCardData(card);
      navigateToVideo(data);
    });
  });

  // Restore the selected video's details on video.html.
  const isVideoPage = document.querySelector(".video-page-body");
  if (isVideoPage) {
    const storedData = localStorage.getItem("yt_video_data");
    if (storedData) {
      try {
        const data = JSON.parse(storedData);

        const titleEl = document.querySelector(".video-title-large");
        if (titleEl && data.title) {
          titleEl.textContent = data.title;
          document.title = data.title + " - YouTube Clone";
        }

        const channelLink = document.querySelector(".channel-name-link");
        if (channelLink && data.channel) {
          channelLink.textContent = data.channel;
        }

        const channelAvatar = document.querySelector(".channel-avatar-large");
        if (channelAvatar && data.avatar) {
          channelAvatar.src = data.avatar;
        }

        const subCount = document.querySelector(".sub-count");
        if (subCount && data.channel) {
          // Use the channel name to choose a consistent placeholder count.
          const subs = ["125K", "500K", "1.2M", "3.45M", "890K", "2.1M", "45K", "750K"];
          const idx = data.channel.length % subs.length;
          subCount.textContent = subs[idx] + " subscribers";
        }

        // Feed metadata is formatted as "views • upload date".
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

        const descText = document.querySelector(".description-text");
        if (descText && data.title && data.channel) {
          descText.innerHTML = `
            <p>${data.channel}'s video: "${data.title}"</p>
            <p>Enjoy this content and don't forget to like and subscribe!</p>
            <br />
            <p class="show-more">Show more</p>
          `;
        }

        const timestampEl = document.getElementById("player-timestamp");
        if (timestampEl && data.duration) {
          timestampEl.textContent = "0:00 / " + data.duration;
        }

        const categoryPills = document.querySelectorAll(
          ".secondary-column .category-pill"
        );
        if (categoryPills.length >= 2 && data.channel) {
          categoryPills[1].textContent = "From " + data.channel;
        }
      } catch (e) {
        // Keep the default video details if saved data is malformed.
      }
    }
  }
});
