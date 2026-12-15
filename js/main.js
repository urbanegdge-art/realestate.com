/* =========================================================
   URBANEDGE REAL ESTATE - MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // -----------------------------------------------------
    // 1. Header Scroll & Mobile Navigation
    // -----------------------------------------------------
    const header = document.querySelector(".site-header") || document.querySelector("header");
    const menuToggle = document.getElementById("menuToggle") || document.getElementById("mobileMenuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileMenuClose = document.getElementById("mobileMenuClose");

    // Header scroll background effect
    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    // Open mobile menu drawer
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            mobileMenu.classList.add("active");
            document.body.style.overflow = "hidden"; // Disable background scrolling
        });
    }

    // Close mobile menu drawer
    if (mobileMenuClose && mobileMenu) {
        mobileMenuClose.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            document.body.style.overflow = ""; // Restore background scrolling
        });
    }

    // Mobile Menu Accordion Dropdowns
    const mobileDropdowns = document.querySelectorAll(".mobile-menu .nav-dropdown-toggle");
    mobileDropdowns.forEach((toggleBtn) => {
        toggleBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const parentDropdown = this.parentElement;

            // Toggle selected submenu
            parentDropdown.classList.toggle("active");

            // Close other submenus
            document.querySelectorAll(".mobile-menu .nav-dropdown").forEach((item) => {
                if (item !== parentDropdown) {
                    item.classList.remove("active");
                }
            });
        });
    });

    // -----------------------------------------------------
    // 2. Section Scroll Animations (IntersectionObserver)
    // -----------------------------------------------------
    const animatedSelectors = [
        ".property-search",
        ".properties-section",
        ".about-section",
        ".services-section",
        ".testimonial-section",
        ".why-section",
        ".investment-section",
        ".vision-section",
        ".values-section",
        ".team-section",
        ".location-section",
        ".contact-section"
    ];

    const sectionObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    animatedSelectors.forEach((selector) => {
        const section = document.querySelector(selector);
        if (section) {
            sectionObserver.observe(section);
        }
    });

    // -----------------------------------------------------
    // 3. Back To Top Button
    // -----------------------------------------------------
    const backToTop = document.getElementById("backToTop");
    const heroSection = document.getElementById("home");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            const scrollPosition = window.scrollY;
            const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercentage = (scrollPosition / pageHeight) * 100;

            if (scrollPercentage >= 20) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", () => {
            if (heroSection) {
                heroSection.scrollIntoView({ behavior: "smooth", block: "start" });
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    }

    // -----------------------------------------------------
    // 4. Promo Popup Modal
    // -----------------------------------------------------
    const promoPopup = document.getElementById("promoPopup");
    const promoClose = document.getElementById("promoClose");
    let promoShown = false;

    if (promoPopup && promoClose) {
        window.addEventListener("scroll", () => {
            if (promoShown) return;

            const scrollTop = window.scrollY;
            const pageHeight = document.documentElement.scrollHeight;
            const screenHeight = window.innerHeight;
            const scrollPercent = (scrollTop / (pageHeight - screenHeight)) * 100;

            if (scrollPercent >= 25) {
                promoShown = true;
                promoPopup.classList.add("active");
                document.body.style.overflow = "hidden";
            }
        });

        promoClose.addEventListener("click", () => {
            promoPopup.classList.remove("active");
            document.body.style.overflow = "";
        });
    }
});


/* =====================================================
   POPUP MODAL ENGINE
====================================================== */

// Function to trigger the popup modal
function showIfitePopup() {
    const overlay = document.getElementById("ifitePopupOverlay");
    if (overlay) {
        overlay.classList.add("show");
    }
}

// Function to close the popup modal
function closeIfitePopup(event) {
    if (!event || event.target.id === 'ifitePopupOverlay' || event.target.classList.contains('popup-close-btn')) {
        const overlay = document.getElementById('ifitePopupOverlay');
        if (overlay) {
            overlay.classList.remove('show');
        }
    }
}

/* =====================================================
   INTEGRATING WITH YOUR LOADER
====================================================== */
// OPTION A: If your loader has a set duration/timeout (e.g., 2 seconds loader), trigger popup right after:
window.addEventListener("load", function () {
    // Replace 2000 with your exact loader duration in milliseconds
    setTimeout(() => {
        showIfitePopup();
    }, 2000); 
});

/* 
OPTION B: If you have a custom loader hide function, call `showIfitePopup()` directly inside it:

function hideLoader() {
    loaderElement.style.display = 'none';
    showIfitePopup(); // <--- CALL IT HERE DIRECTLY WHEN LOADER FINISHES
}
*/

/* ==========================================
   UrbanEdge Real Estate PRELOADER CONTROLLER
========================================== */
(() => {
  const loader = document.getElementById("graciousLoader");
  if (!loader) return;

  const startTime = Date.now();
  const minimumDisplayTime = 1000;
  const maximumDisplayTime = 10000;
  let finished = false;

  function hideLoader() {
    if (finished) return;
    finished = true;

    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minimumDisplayTime - elapsed);

    setTimeout(() => {
      loader.classList.add("loader-hidden");
      loader.setAttribute("aria-hidden", "true");
      setTimeout(() => loader.remove(), 900);
    }, remaining);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }

  setTimeout(hideLoader, maximumDisplayTime);
})();

document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("goSpinOverlay");
  const closeBtn = document.getElementById("goSpinClose");
  const spinBtn = document.getElementById("goSpinBtn");
  const winBox = document.getElementById("goWinBox");
  const winPrizeText = document.getElementById("goWinPrizeText");
  const claimWaBtn = document.getElementById("goClaimWaBtn");
  const canvas = document.getElementById("goWheelCanvas");
  const wheelRotator = document.getElementById("goWheelRotator");
  const wheelIcons = document.getElementById("goWheelIcons");
  const wheelWrap = overlay.querySelector(".go-wheel-wrap");
  const balloonLayer = document.getElementById("goBalloonLayer");
  const ctx = canvas.getContext("2d");

  const CLAIM_WHATSAPP_NUMBER = "2349011157594";
  const VERIFY_WHATSAPP_NUMBER = "2348113232008";

  // Solar prizes remain visible as dummy slices but are not eligible to win.
  const slices = [
    {
      label: "Year Fiesta\nInvite Card",
      fullName: "End-of-Year Fiesta VIP Invitation Card",
      icon: "🎟️",
      weight: 0.625,
      color: "#b91c1c",
      text: "#ffffff"
    },
    {
      label: "Food\nItems",
      fullName: "Festive Food Items Package",
      icon: "🎁",
      weight: 0.125,
      color: "#047857",
      text: "#ffffff"
    },
    {
      label: "Recharge\nCard",
      fullName: "Instant Airtime Recharge Card",
      icon: "📱",
      weight: 0.125,
      color: "#d97706",
      text: "#ffffff"
    },
    {
      label: "Cash\nPrize",
      fullName: "Instant Cash Prize",
      icon: "💵",
      weight: 0.125,
      color: "#1e3a8a",
      text: "#ffffff"
    },
    {
      label: "Solar\nRefrigerator",
      fullName: "Brand New Solar Refrigerator",
      icon: "❄️",
      weight: 0,
      isDummy: true,
      color: "#0f766e",
      text: "#ffffff"
    },
    {
      label: "Solar\nFan",
      fullName: "Rechargeable Solar Fan",
      icon: "🌀",
      weight: 0,
      isDummy: true,
      color: "#7c2d12",
      text: "#ffffff"
    }
  ];

  const sliceCount = slices.length;
  const arc = (2 * Math.PI) / sliceCount;
  const degPerSlice = 360 / sliceCount;
  const totalWeight = slices.reduce((total, slice) => total + (slice.isDummy ? 0 : slice.weight), 0);
  const radius = canvas.width / 2;

  function getSliceCenterDegrees(index) {
    return index * degPerSlice + degPerSlice / 2;
  }

  // Draw the wheel & place CSS-animated gift icons on each slice
  function drawWheel() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    wheelIcons.innerHTML = "";

    for (let i = 0; i < sliceCount; i++) {
      const angle = i * arc;
      const sliceArc = arc;
      ctx.beginPath();
      ctx.fillStyle = slices[i].color;
      ctx.moveTo(radius, radius);
      ctx.arc(radius, radius, radius, angle, angle + sliceArc);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(radius, radius);
      ctx.rotate(angle + sliceArc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = slices[i].text;
      ctx.font = "bold 10.5px system-ui, sans-serif";

      const lines = slices[i].label.split("\n");
      lines.forEach((line, idx) => {
        const yOffset = (idx - (lines.length - 1) / 2) * 13;
        ctx.fillText(line, radius - 42, yOffset + 4);
      });
      ctx.restore();

      const iconBadge = document.createElement("div");
      iconBadge.className = "go-slice-icon";
      iconBadge.style.setProperty("--angle", `${getSliceCenterDegrees(i)}deg`);
      iconBadge.style.setProperty("--delay", `${(i * 0.25).toFixed(2)}s`);
      iconBadge.innerHTML = `<span>${slices[i].icon}</span>`;
      wheelIcons.appendChild(iconBadge);
    }
  }

  drawWheel();

  // Weighted random picker; solar prizes are not eligible.
  function pickWeightedSliceIndex() {
    const rand = Math.random() * totalWeight;
    let cumulative = 0;
    for (let i = 0; i < slices.length; i++) {
      if (slices[i].isDummy) continue;
      cumulative += slices[i].weight;
      if (rand < cumulative) {
        return i;
      }
    }
    return 0;
  }

  // Show once per session
  if (!sessionStorage.getItem("ueSpinSeen_20261209")) {
    setTimeout(() => {
      overlay.hidden = false;
      requestAnimationFrame(() => overlay.classList.add("active"));
      sessionStorage.setItem("ueSpinSeen_20261209", "1");
    }, 6500);
  }

  function closeSpinPopup() {
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.hidden = true;
    }, 350);
  }

  closeBtn.addEventListener("click", closeSpinPopup);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeSpinPopup();
  });

  // Balloon celebration generator
  function launchBalloons() {
    const colors = ["#ef4444", "#10b981", "#f59e0b", "#3b82f6", "#ec4899", "#eab308"];
    for (let i = 0; i < 28; i++) {
      const balloon = document.createElement("div");
      balloon.className = "go-balloon";
      balloon.style.left = Math.random() * 94 + "vw";
      balloon.style.backgroundColor = colors[i % colors.length];
      balloon.style.setProperty("--dur", (3.6 + Math.random() * 2.2).toFixed(2) + "s");
      balloon.style.setProperty("--sway", (Math.random() * 44 - 22).toFixed(0) + "px");
      balloon.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
      balloonLayer.appendChild(balloon);

      setTimeout(() => balloon.remove(), 6500);
    }
  }

  // Spin logic — lands cleanly on the randomly selected weighted slice
  let hasSpun = false;
  let wonPrizeName = slices[0].fullName;

  spinBtn.addEventListener("click", function () {
    if (hasSpun) return;
    hasSpun = true;
    spinBtn.disabled = true;
    spinBtn.textContent = "Spinning...";

    const winningIndex = pickWeightedSliceIndex();
    const wonSlice = slices[winningIndex];
    wonPrizeName = wonSlice.fullName;

    const sliceCenterDeg = getSliceCenterDegrees(winningIndex);
    const randomOffsetWithinSlice = (Math.random() - 0.5) * degPerSlice * 0.8;
    const landingAngle = (270 - sliceCenterDeg + randomOffsetWithinSlice + 360) % 360;
    const fullSpins = 6 * 360;
    const targetAngle = fullSpins + landingAngle;

    wheelRotator.style.transform = `rotate(${targetAngle}deg)`;

    setTimeout(() => {
      winPrizeText.textContent = `${wonSlice.icon} ${wonSlice.fullName}`;
      const waText = encodeURIComponent(
        `Merry Christmas UrbanEdge Real Estate! I just spun your website wheel and won: ${wonSlice.fullName}! How can I claim it?`
      );
      claimWaBtn.href = `https://wa.me/${CLAIM_WHATSAPP_NUMBER}?text=${waText}`;

      spinBtn.style.display = "none";
      wheelWrap.hidden = true;
      winBox.classList.add("show");
      launchBalloons();
    }, 4700);
  });

  // Send the visitor's phone number to the single verification contact
  const smsForm = document.getElementById("goSmsLeadForm");
  const phoneInput = document.getElementById("goVisitorPhone");
  const statusText = document.getElementById("goSmsStatus");

  if (smsForm) {
    smsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let raw = phoneInput.value.trim().replace(/\s+/g, "");

      if (raw.startsWith("0") && raw.length === 11) {
        raw = "+234" + raw.slice(1);
      } else if (raw.startsWith("234") && raw.length === 13) {
        raw = "+" + raw;
      }

      if (!/^\+234\d{10}$/.test(raw)) {
        statusText.style.color = "#b91c1c";
        statusText.textContent = "Please enter a valid 11-digit Nigerian phone number.";
        return;
      }

      const verificationMessage = encodeURIComponent(
        `UrbanEdge Real Estate — Prize SMS Verification (08113232008)\n` +
        `Winner Phone: ${raw}\n` +
        `Won Reward: ${wonPrizeName}\n` +
        `Message: Congratulations from UrbanEdge Real Estate! Please verify my phone number and send SMS confirmation for my won "${wonPrizeName}".`
      );
      const verificationUrl =
        `https://wa.me/${VERIFY_WHATSAPP_NUMBER}?text=${verificationMessage}`;

      window.open(verificationUrl, "_blank", "noopener");

      statusText.style.color = "#047857";
      statusText.textContent = "✅ Opening WhatsApp for 08113232008. ";
      const fallbackLink = document.createElement("a");
      fallbackLink.href = verificationUrl;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener";
      fallbackLink.style.cssText =
        "color:#0f172a;font-weight:700;text-decoration:underline;";
      fallbackLink.textContent = "Tap here if it doesn't open.";
      statusText.appendChild(fallbackLink);

      phoneInput.value = "";
    });
  }
});