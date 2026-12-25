/* =========================================================
   New Brand Digital Marketing — Analytics & Pixel Tracking
   Paste your real IDs below to activate immediately:
   - GA4_ID:   e.g. "G-XXXXXXXXXX" (from Google Analytics)
   - PIXEL_ID: e.g. "123456789012345" (from Meta Events Manager)
   ========================================================= */

window.TRACKING_CONFIG = {
  GA4_ID: "",
  PIXEL_ID: ""
};

(function () {
  const { GA4_ID, PIXEL_ID } = window.TRACKING_CONFIG;

  // --- Load Google Analytics 4 (only when a valid ID is set) ---
  if (GA4_ID && /^G-[A-Z0-9]+$/i.test(GA4_ID)) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }

  // --- Load Meta Pixel (only when a valid numeric ID is set) ---
  if (PIXEL_ID && /^\d{10,20}$/.test(PIXEL_ID)) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  // Unified event helper (safe no-op if IDs aren't added yet)
  window.nbTrack = function (gaEvent, params, metaEvent) {
    if (typeof window.gtag === "function") {
      window.gtag("event", gaEvent, params || {});
    }
    if (typeof window.fbq === "function") {
      if (metaEvent) window.fbq("track", metaEvent, params || {});
      else window.fbq("trackCustom", gaEvent, params || {});
    }
  };

  // --- Automatic Event Tracking ---
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || !a.href) return;
    if (a.href.includes("wa.me/")) {
      window.nbTrack("whatsapp_click", { link_location: a.closest("section")?.id || "floating" }, "Contact");
    } else if (a.href.includes("facebook.com")) {
      window.nbTrack("facebook_click", { url: a.href });
    } else if (a.href.includes("instagram.com")) {
      window.nbTrack("instagram_click", { url: a.href });
    } else if (a.href.startsWith("mailto:")) {
      window.nbTrack("email_click", { url: a.href }, "Contact");
    }
  });

  // Track Quick Quote Form lead
  const qForm = document.getElementById("quote-form");
  if (qForm) {
    qForm.addEventListener("submit", () => {
      const service = document.getElementById("q-service")?.value || "";
      window.nbTrack("quote_form_submit", { service }, "Lead");
    });
  }

  // Track Voice Intro play
  const voiceAudio = document.getElementById("voice-audio");
  if (voiceAudio) {
    voiceAudio.addEventListener("play", () => {
      window.nbTrack("voice_intro_play");
    }, { once: true });
  }

  // Track Reel plays
  document.querySelectorAll(".reel-card video").forEach((vid, i) => {
    vid.addEventListener("play", () => {
      const title = vid.closest(".reel-card")?.querySelector("h3")?.textContent || `Reel ${i + 1}`;
      window.nbTrack("reel_play", { reel_title: title });
    }, { once: true });
  });

  // Track Section Views (which section gets read most!)
  const seen = new Set();
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id;
      if (entry.isIntersecting && id && !seen.has(id)) {
        seen.add(id);
        window.nbTrack("section_view", { section_id: id });
      }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll("section[id]").forEach((sec) => secIO.observe(sec));
})();
