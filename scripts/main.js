/* ============================================================
   PORTFOLIO — 60/120Hz Chrome 3D Scroll-Morph & Zero-Lag Engine
   Sleep-Capable rAF Loop, Zero Idle CPU, Single-Video Culling
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. Unified Sleep-Capable 3D Scroll Choreography Engine ── */
  const scrollProgress = document.getElementById("scrollProgress");
  const sigil3d = document.getElementById("sigil3d");
  const heroLine1 = document.getElementById("heroLine1");
  const heroLine2 = document.getElementById("heroLine2");
  const expTimeline = document.getElementById("experienceTimeline");
  const expSpineFill = document.getElementById("expSpineFill");
  const expNodes = [...document.querySelectorAll(".exp-node")];
  const stackCards = [...document.querySelectorAll(".stack-card")];
  const archiveRunway = document.getElementById("archiveRunway");
  const archiveRows = [...document.querySelectorAll(".archive-row")];
  const archiveStage = document.getElementById("archiveStage");
  const archiveVideo = document.getElementById("archiveVideo");
  const stageUrl = document.getElementById("stageUrl");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const stageLink = document.getElementById("stageLink");
  const stagePlayToggle = document.getElementById("stagePlayToggle");

  let userPaused = false;
  let stageInView = false;
  let activeArchiveIdx = 0;

  const i18nT = (key, fallback) => (window.PortfolioI18n ? window.PortfolioI18n.t(key) : fallback);

  const syncPlayButton = () => {
    if (!stagePlayToggle || !archiveVideo) return;
    const isPlaying = !archiveVideo.paused && !archiveVideo.ended;
    stagePlayToggle.innerHTML = isPlaying
      ? `<i class="fas fa-pause" aria-hidden="true"></i><span>${i18nT("videoPlaying", "Playing")}</span>`
      : `<i class="fas fa-play" aria-hidden="true"></i><span>${i18nT("videoPaused", "Paused")}</span>`;
  };

  const selectArchiveRow = (row, idx) => {
    if (!row) return;
    activeArchiveIdx = idx;

    archiveRows.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (!active) btn.style.setProperty("--row-progress", "0");
    });

    const videoSrc = row.getAttribute("data-video");
    const posterSrc = row.getAttribute("data-poster");
    const urlText = row.getAttribute("data-url");
    const titleText = row.getAttribute("data-title");
    const descKey = row.getAttribute("data-desc-key");
    const descText = descKey ? i18nT(descKey, row.getAttribute("data-desc")) : row.getAttribute("data-desc");
    const linkHref = row.getAttribute("data-link");
    const linkLabelKey = row.getAttribute("data-link-label-key");
    const linkLabel = linkLabelKey ? i18nT(linkLabelKey, row.getAttribute("data-link-label")) : row.getAttribute("data-link-label");

    if (stageUrl && urlText) stageUrl.textContent = urlText;
    if (stageTitle && titleText) stageTitle.textContent = titleText;
    if (stageDesc && descText) stageDesc.textContent = descText;
    if (stageLink && linkHref) {
      stageLink.href = linkHref;
      const span = stageLink.querySelector("span");
      if (span && linkLabel) span.textContent = linkLabel;
    }

    if (archiveVideo && videoSrc) {
      if (posterSrc) archiveVideo.poster = posterSrc;
      if (!archiveVideo.src.endsWith(videoSrc)) {
        archiveVideo.src = videoSrc;
        archiveVideo.load();
      }
      if (!userPaused && stageInView) {
        archiveVideo.play().then(syncPlayButton).catch(() => syncPlayButton());
      } else {
        syncPlayButton();
      }
    }
  };

  // Keyframes for persistent 3D Chrome Sigil across scroll progress [0..1]
  // [progress, xVW, yVH, scale, rotX, rotY, rotZ, opacity]
  const sigilKeyframes = [
    [0.00,  0,   0,  0.96,   6, -12,   0, 0.16],
    [0.18, 22,  -4,  0.76,  14,  28,  18, 0.14],
    [0.42, -24,  2,  0.88, -10, -24,  42, 0.11],
    [0.68, 20,   4,  0.80,  12,  32,  76, 0.13],
    [0.86, -16, -2,  0.72,  -8, -20, 108, 0.12],
    [1.00,  0,   0,  0.84,   4,  10, 135, 0.15]
  ];

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const sampleSigil = (p) => {
    for (let i = 0; i < sigilKeyframes.length - 1; i++) {
      const a = sigilKeyframes[i];
      const b = sigilKeyframes[i + 1];
      if (p >= a[0] && p <= b[0]) {
        const span = b[0] - a[0] || 1;
        const t = (p - a[0]) / span;
        return {
          x: lerp(a[1], b[1], t),
          y: lerp(a[2], b[2], t),
          scale: lerp(a[3], b[3], t),
          rx: lerp(a[4], b[4], t),
          ry: lerp(a[5], b[5], t),
          rz: lerp(a[6], b[6], t),
          op: lerp(a[7], b[7], t)
        };
      }
    }
    const last = sigilKeyframes[sigilKeyframes.length - 1];
    return { x: last[1], y: last[2], scale: last[3], rx: last[4], ry: last[5], rz: last[6], op: last[7] };
  };

  // Cache layout geometry on load & resize to avoid forced reflows inside rAF
  let maxScroll = 1;
  let winH = window.innerHeight || 900;
  let winW = window.innerWidth || 1440;
  let expTop = 0;
  let expHeight = 1;
  let expNodeOffsets = [];
  let stackCardTops = [];
  let stackCardHeights = [];
  let runwayTop = 0;
  let runwayScrollable = 1;

  const measureLayout = () => {
    winH = window.innerHeight || 900;
    winW = window.innerWidth || 1440;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - winH);

    if (expTimeline) {
      const rect = expTimeline.getBoundingClientRect();
      expTop = rect.top + window.scrollY;
      expHeight = Math.max(1, rect.height);
      expNodeOffsets = expNodes.map((n) => n.getBoundingClientRect().top + window.scrollY);
    }

    if (stackCards.length > 0 && winW > 960) {
      // Measure natural unstacked flow positions via offsetTop relative to document
      stackCardTops = stackCards.map((c) => {
        let top = 0;
        let el = c;
        while (el) {
          top += el.offsetTop || 0;
          el = el.offsetParent;
        }
        return top;
      });
      stackCardHeights = stackCards.map((c) => c.offsetHeight || 420);
    }

    if (archiveRunway && winW > 1024) {
      const rect = archiveRunway.getBoundingClientRect();
      runwayTop = rect.top + window.scrollY;
      runwayScrollable = Math.max(1, rect.height - winH * 0.85);
    }
  };

  let targetScrollY = window.scrollY;
  let currentScrollY = window.scrollY;
  let targetPtrX = 0;
  let targetPtrY = 0;
  let currentPtrX = 0;
  let currentPtrY = 0;
  let rafId = null;

  const applyFrame = () => {
    const progress = clamp(currentScrollY / maxScroll, 0, 1);

    // 1. Top Scroll Progress Bar
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }

    // 2. Persistent 3D Chrome Sigil Morphing
    if (sigil3d && !prefersReducedMotion) {
      const k = sampleSigil(progress);
      const tiltX = k.rx + currentPtrY * -10;
      const tiltY = k.ry + currentPtrX * 14;
      sigil3d.style.transform = `translate3d(${k.x.toFixed(2)}vw, ${k.y.toFixed(2)}vh, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${k.rz.toFixed(2)}deg) scale(${k.scale.toFixed(3)})`;
      sigil3d.style.opacity = k.op.toFixed(3);
    }

    // 3. Hero Kinetic Split-Type Drift
    if (heroLine1 && heroLine2 && !prefersReducedMotion) {
      const heroDrift = clamp(currentScrollY / (winH * 0.85), 0, 1);
      const dx = heroDrift * 38;
      heroLine1.style.transform = `translate3d(${-dx.toFixed(1)}px, 0, 0)`;
      heroLine2.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
    }

    // 4. Experience Vertical Spine Illumination
    if (expSpineFill && expHeight > 1) {
      const triggerY = currentScrollY + winH * 0.58;
      const expRatio = clamp((triggerY - expTop) / expHeight, 0.12, 1);
      expSpineFill.style.transform = `scaleY(${expRatio.toFixed(3)})`;

      expNodes.forEach((node, idx) => {
        const nodeY = expNodeOffsets[idx] || 0;
        node.classList.toggle("is-lit", idx === 0 || triggerY >= nodeY + 30);
      });
    }

    // 5. Personal Projects 3D Sticky-Stacking Recession (Desktop > 960px)
    if (stackCards.length > 1 && winW > 960 && !prefersReducedMotion) {
      const deckRectTop = stackCardTops[0] || 0;
      for (let i = 0; i < stackCards.length - 1; i++) {
        const card = stackCards[i];
        const stickyTop = 82 + i * 14;
        const nextStickyTop = 82 + (i + 1) * 14;
        const cardH = stackCardHeights[i] || 420;
        const gap = 36;

        // Calculate natural scroll distance when card i+1 approaches its sticky position over card i
        const startPinScroll = (deckRectTop + i * (cardH + gap)) - stickyTop;
        const endOverlapScroll = startPinScroll + cardH + gap - (nextStickyTop - stickyTop);
        const span = Math.max(120, endOverlapScroll - startPinScroll);
        const overlap = clamp((currentScrollY - startPinScroll) / span, 0, 1);

        if (overlap > 0.001) {
          const scale = 1 - overlap * 0.065;
          const rotX = overlap * -4.5;
          const liftY = overlap * 10;
          const opacity = 1 - overlap * 0.28;
          card.style.transform = `perspective(1200px) translate3d(0, ${-liftY.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          card.style.opacity = opacity.toFixed(3);
        } else {
          card.style.transform = "none";
          card.style.opacity = "1";
        }
      }
    }

    // 6. Featured Academic Projects Scroll-Driven Auto-Switching (Desktop > 1024px)
    if (archiveRunway && archiveRows.length > 0 && winW > 1024 && !prefersReducedMotion) {
      const inRunway = currentScrollY >= runwayTop - 160 && currentScrollY <= runwayTop + runwayScrollable + 140;
      if (inRunway) {
        const runwayProg = clamp((currentScrollY - (runwayTop - 88)) / runwayScrollable, 0, 0.9999);
        const scaled = runwayProg * archiveRows.length;
        const targetIdx = clamp(Math.floor(scaled), 0, archiveRows.length - 1);
        const localProg = clamp(scaled - targetIdx, 0, 1);

        if (targetIdx !== activeArchiveIdx) {
          selectArchiveRow(archiveRows[targetIdx], targetIdx);
        }
        archiveRows[activeArchiveIdx].style.setProperty("--row-progress", localProg.toFixed(3));
      }
    }
  };

  const tick = () => {
    currentScrollY += (targetScrollY - currentScrollY) * 0.16;
    currentPtrX += (targetPtrX - currentPtrX) * 0.09;
    currentPtrY += (targetPtrY - currentPtrY) * 0.09;

    applyFrame();

    const scrollSettled = Math.abs(targetScrollY - currentScrollY) < 0.35;
    const ptrSettled = Math.abs(targetPtrX - currentPtrX) < 0.002 && Math.abs(targetPtrY - currentPtrY) < 0.002;

    if (scrollSettled && ptrSettled) {
      currentScrollY = targetScrollY;
      currentPtrX = targetPtrX;
      currentPtrY = targetPtrY;
      applyFrame();
      rafId = null;
      return;
    }

    rafId = requestAnimationFrame(tick);
  };

  const scheduleTick = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  };

  measureLayout();
  applyFrame();

  window.addEventListener("scroll", () => {
    targetScrollY = window.scrollY;
    scheduleTick();
  }, { passive: true });

  window.addEventListener("resize", () => {
    measureLayout();
    scheduleTick();
  }, { passive: true });

  // Subtle Hero pointer tilt for Chrome Sigil (desktop pointer only)
  const heroSection = document.getElementById("home");
  if (heroSection && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    heroSection.addEventListener("pointermove", (e) => {
      targetPtrX = (e.clientX / (winW || 1)) - 0.5;
      targetPtrY = (e.clientY / (winH || 1)) - 0.5;
      scheduleTick();
    }, { passive: true });

    heroSection.addEventListener("pointerleave", () => {
      targetPtrX = 0;
      targetPtrY = 0;
      scheduleTick();
    }, { passive: true });
  }

  /* ── 2. Navbar Scrolled State (IntersectionObserver Sentinel) ── */
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const sentinel = document.createElement("div");
    sentinel.style.cssText = "position:absolute;top:24px;width:1px;height:1px;pointer-events:none;";
    document.body.prepend(sentinel);

    new IntersectionObserver(([entry]) => {
      navbar.classList.toggle("scrolled", !entry.isIntersecting);
    }, { threshold: 0 }).observe(sentinel);
  }

  /* ── 3. Mobile Navigation Drawer ── */
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobileNav");

  const closeDrawer = () => {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        closeDrawer();
        navToggle.focus();
      }
    });
  }

  /* ── 4. Active Section Scroll Spy ── */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (sections.length > 0 && navLinks.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ── 5. Scroll Reveal (Below-Fold Only, Zero Hidden Sections) ── */
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length > 0 && !prefersReducedMotion) {
    const viewBottom = window.innerHeight * 0.96;
    const belowFold = [];

    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewBottom) {
        el.classList.add("reveal-pending");
        belowFold.push(el);
      }
    });

    if (belowFold.length > 0) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });

      belowFold.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ── 6. Interactive Academic Archive & Single-Video Cinema Stage ── */
  if (archiveRows.length > 0) {
    archiveRows.forEach((row, idx) => {
      row.addEventListener("click", () => {
        userPaused = false;
        selectArchiveRow(row, idx);

        if (archiveRunway && winW > 1024 && !prefersReducedMotion) {
          const targetY = (runwayTop - 88) + ((idx + 0.2) / archiveRows.length) * runwayScrollable;
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
      });
    });
  }

  if (stagePlayToggle && archiveVideo) {
    stagePlayToggle.addEventListener("click", () => {
      if (archiveVideo.paused) {
        userPaused = false;
        archiveVideo.play().then(syncPlayButton).catch(() => {});
      } else {
        userPaused = true;
        archiveVideo.pause();
        syncPlayButton();
      }
    });
  }

  if (archiveStage && archiveVideo) {
    new IntersectionObserver(([entry]) => {
      stageInView = entry.isIntersecting;
      if (stageInView && !userPaused) {
        archiveVideo.play().then(syncPlayButton).catch(() => syncPlayButton());
      } else {
        archiveVideo.pause();
        syncPlayButton();
      }
    }, { threshold: 0.15 }).observe(archiveStage);
  }

  /* ── 7. Live Saigon Clock (Tabular Numerals) ── */
  const localClockEl = document.getElementById("localClock");
  if (localClockEl) {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const updateClock = () => {
      localClockEl.textContent = formatter.format(new Date());
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ── 8. One-Click Copy Email ── */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    const hintEl = copyEmailBtn.querySelector(".copy-hint");
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "777thanhphong@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (hintEl) {
          hintEl.textContent = i18nT("copiedHint", "Copied");
          hintEl.style.color = "var(--emerald)";
          setTimeout(() => {
            hintEl.textContent = i18nT("copyHint", "Copy");
            hintEl.style.color = "";
          }, 2200);
        }
      } catch (err) {
        console.error("Clipboard copy failed:", err);
      }
    });
  }

  /* ── 9. Contact Form AJAX (FormSubmit) ── */
  const contactForm = document.getElementById("contactForm");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");
  const contactFormStatus = document.getElementById("contactFormStatus");

  if (contactForm && contactSubmitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("contactName")?.value.trim() || "";
      const email = document.getElementById("contactEmail")?.value.trim() || "";
      const message = document.getElementById("contactMessage")?.value.trim() || "";

      if (!name || !email || !message) {
        if (contactFormStatus) {
          contactFormStatus.className = "form-status-msg error";
          contactFormStatus.innerHTML = `<i class="fas fa-exclamation-circle" aria-hidden="true"></i> <div>${i18nT("formErrEmpty", "Please fill in all fields before sending.")}</div>`;
          contactFormStatus.style.display = "flex";
        }
        return;
      }

      const originalBtnHtml = contactSubmitBtn.innerHTML;
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = `<i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i> <span>${i18nT("formSending", "Sending message...")}</span>`;
      if (contactFormStatus) contactFormStatus.style.display = "none";

      try {
        const response = await fetch("https://formsubmit.co/ajax/777thanhphong@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `[Portfolio Contact] New message from ${name}`,
            _template: "table",
            _captcha: "false"
          })
        });

        const data = await response.json();
        if (response.ok && (data.success === "true" || data.success === true)) {
          contactSubmitBtn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> <span>${i18nT("formSent", "Sent successfully")}</span>`;
          if (contactFormStatus) {
            contactFormStatus.className = "form-status-msg success";
            contactFormStatus.innerHTML = `<i class="fas fa-check-circle" aria-hidden="true"></i> <div>${i18nT("formSuccess", "Your message has been sent to Nguyen Thanh Phong. Thank you for reaching out.")}</div>`;
            contactFormStatus.style.display = "flex";
          }
          contactForm.reset();
          setTimeout(() => {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerHTML = `<span>${i18nT("formSubmit", "Send message")}</span><i class="fas fa-paper-plane" aria-hidden="true"></i>`;
          }, 2600);
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (err) {
        console.error("Form submission error:", err);
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = originalBtnHtml;
        if (contactFormStatus) {
          contactFormStatus.className = "form-status-msg error";
          const mailtoFallback = `mailto:777thanhphong@gmail.com?subject=${encodeURIComponent(`[Portfolio] Contact from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
          contactFormStatus.innerHTML = `<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> <div>${i18nT("formErrPrefix", "Could not send automatically. You can ")}<a href="${mailtoFallback}" style="text-decoration:underline;color:var(--ink);">${i18nT("formErrLink", "click here to send via Email directly")}</a>${i18nT("formErrSuffix", ".")}</div>`;
          contactFormStatus.style.display = "flex";
        }
      }
    });
  }

  /* ── 10. Smooth Anchor Scroll with Navbar Offset ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight + 12 : 76;
      const top = href === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });

      if (href !== "#top") {
        history.pushState(null, "", href);
      }
    });
  });

  /* ── 10b. Hero Portrait Dual-Layer Cursor Reveal ── */
  const portraitBox = document.getElementById("portraitRevealBox");
  if (portraitBox) {
    const revealLayer = portraitBox.querySelector(".plate-reveal-layer");
    const lensEl = portraitBox.querySelector(".plate-lens");
    if (revealLayer) {
      const TARGET_RADIUS = 115;
      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;
      let targetR = 0;
      let curR = 0;
      let rafId = 0;
      let hovering = false;

      const updatePointer = (e, snap) => {
        const rect = portraitBox.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        if (snap) {
          curX = targetX;
          curY = targetY;
        }
      };

      const renderReveal = () => {
        rafId = 0;
        const posEase = prefersReducedMotion ? 1 : 0.24;
        const radEase = prefersReducedMotion ? 1 : 0.18;

        curX += (targetX - curX) * posEase;
        curY += (targetY - curY) * posEase;
        curR += (targetR - curR) * radEase;

        if (Math.abs(targetX - curX) < 0.2) curX = targetX;
        if (Math.abs(targetY - curY) < 0.2) curY = targetY;
        if (Math.abs(targetR - curR) < 0.4) curR = targetR;

        revealLayer.style.setProperty("--mx", `${curX.toFixed(1)}px`);
        revealLayer.style.setProperty("--my", `${curY.toFixed(1)}px`);
        revealLayer.style.setProperty("--mr", `${curR.toFixed(1)}px`);

        if (lensEl) {
          const d = TARGET_RADIUS * 1.85;
          const scale = Math.max(0.2, curR / TARGET_RADIUS);
          lensEl.style.setProperty("--lens-size", `${d}px`);
          lensEl.style.transform = `translate3d(${(curX - d / 2).toFixed(1)}px, ${(curY - d / 2).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        }

        const active = curR > 0.5;
        portraitBox.classList.toggle("is-revealing", active);

        if (hovering || active || Math.abs(targetR - curR) >= 0.4) {
          rafId = requestAnimationFrame(renderReveal);
        }
      };

      const kick = () => {
        if (!rafId) rafId = requestAnimationFrame(renderReveal);
      };

      portraitBox.addEventListener("pointerenter", (e) => {
        hovering = true;
        targetR = TARGET_RADIUS;
        portraitBox.classList.add("is-hovering");
        updatePointer(e, curR < 1);
        kick();
      });

      portraitBox.addEventListener("pointermove", (e) => {
        if (!hovering) {
          hovering = true;
          targetR = TARGET_RADIUS;
          portraitBox.classList.add("is-hovering");
        }
        updatePointer(e, false);
        kick();
      });

      portraitBox.addEventListener("pointerleave", () => {
        hovering = false;
        targetR = 0;
        portraitBox.classList.remove("is-hovering");
        kick();
      });
    }
  }

  // Sync dynamic archive monitor & layout metrics when language changes
  document.addEventListener("portfolio:langchange", () => {
    if (archiveRows[activeArchiveIdx]) {
      selectArchiveRow(archiveRows[activeArchiveIdx], activeArchiveIdx);
    }
    syncPlayButton();
    measureLayout();
    scheduleTick();
  });

  // Re-measure after fonts/images settle so sticky-stack thresholds are exact
  window.addEventListener("load", () => {
    measureLayout();
    scheduleTick();
  });
});
