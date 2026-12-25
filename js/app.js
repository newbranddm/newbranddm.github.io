(function () {
  const I18N = {
    en: {
      nav_work: "Work", nav_reels: "Reels", nav_services: "Services", nav_process: "Process", nav_about: "About",
      cta_start: "Start a project", cta_talk: "Let's talk", cta_work: "See our work", cta_install: "Download App (APK)",
      install_ios: "On iPhone: tap Share then 'Add to Home Screen' to install New Brand App.",
      install_fallback: "Open browser menu and choose 'Install app' / 'Add to Home Screen'.",
      hero_badge: "DIGITAL MARKETING AGENCY · EGYPT & GCC",
      hero_l1: "A digital marketing agency", hero_l2: "that truly adds", hero_l3: "real value!",
      hero_desc: "We combine AI Creative Direction, High-ROAS paid campaigns, distinctive Brand Identity, and scroll-stopping Social Media Ads to turn attention into measurable growth across Egypt and the GCC.",
      voice_play: "Hear the New Brand intro", voice_stop: "Pause intro audio",
      hero_mkts: "WORKING ACROSS:",
      st1: "Years Creative Experience", st2: "Egypt & GCC Markets", st3: "Modern Production Stack", st4: "Performance-First Focus",
      work_eye: "SELECTED WORK", work_title: "Campaigns & Visual Systems",
      reels_eye: "MADE FOR THE SCROLL", reels_title: "New Brand Reels",
      r1_t: "New Brand — Official Reel", r_nb1: "New Brand — Reel 02", r_nb2: "New Brand — Reel 03", r_nb3: "New Brand — Reel 04", r_nb4: "New Brand — Reel 05",
      services_eye: "WHAT WE DO", services_title: "Four Pillars of Modern Growth",
      s1_t: "AI Creative Direction", s1_d: "Next-generation visual concepts, AI product scenes, and rapid creative production built to keep your brand ahead.",
      s2_t: "High-ROAS Campaigns", s2_d: "Performance-driven Meta & Google advertising creatives engineered to lower acquisition cost and maximize sales return.",
      s3_t: "Brand Identity", s3_d: "Memorable logos, Arabic & English typography, packaging, and scalable visual systems crafted for lasting authority.",
      s4_t: "Social Media Ads", s4_d: "Scroll-stopping posts, carousels, and vertical reels tailored to turn audiences into paying clients.",
      proc_eye: "HOW WE SCALE", proc_title: "From Idea to Measurable Revenue",
      p1: "Strategy", p1_d: "Audit, audience insight, and clear campaign angle.",
      p2: "Create", p2_d: "AI visuals, identity systems, and scroll-stopping reels.",
      p3: "Launch", p3_d: "Multi-angle Meta & Google ad testing at speed.",
      p4: "Scale ROAS", p4_d: "Double down on winning creatives for real revenue growth.",
      about_eye: "ABOUT NEW BRAND", about_title: "Strategy Meets Creative Speed.",
      about_p: "Founded by Abdelrahman Mohamed, New Brand Digital Marketing partners with ambitious businesses across Egypt, Saudi Arabia, UAE, Qatar, Kuwait, and Oman to build high-converting identities, social content, and AI-powered ad campaigns.",
      founder_link: "Founder Portfolio",
      contact_eye: "LET'S TALK", contact_title: "Ready to launch your next campaign?",
      faq_eye: "FAQ", faq_title: "Common Questions",
      f1_q: "How quickly can we launch a campaign?", f1_a: "Once we align on your offer and brand guidelines, initial creative concepts and ad sets are ready within 3 to 5 business days.",
      f2_q: "Do you work with clients outside Egypt?", f2_a: "Yes — we actively serve brands across Egypt, Saudi Arabia, UAE, Qatar, Kuwait, and Oman remotely with dedicated creative workflows.",
      f3_q: "What is included in AI Creative Direction?", f3_a: "AI-generated product scenes, high-impact visual campaigns, retouching, and vertical reels produced faster and at studio quality.",
      back_top: "Back to Top ↑"
    },
    ar: {
      nav_work: "أعمالنا", nav_reels: "الريلز", nav_services: "خدماتنا", nav_process: "آلية العمل", nav_about: "عن الشركة",
      cta_start: "ابدأ مشروعك", cta_talk: "تواصل معنا", cta_work: "استعرض أعمالنا", cta_install: "تحميل التطبيق (APK)",
      install_ios: "على الآيفون: اضغط زر المشاركة (Share) ثم اختر «إضافة إلى الشاشة الرئيسية» لتثبيت تطبيق نيو براند.",
      install_fallback: "افتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
      hero_badge: "وكالة تسويق رقمي · مصر والخليج",
      hero_l1: "وكالة تسويق رقمي", hero_l2: "تضيف لك", hero_l3: "قيمة حقيقية!",
      hero_desc: "بنجمع بين الإخراج الإبداعي بالذكاء الاصطناعي، والحملات الإعلانية عالية العائد (High-ROAS)، وتصميم الهوية البصرية، وإعلانات السوشيال ميديا لتحويل الانتباه لمبيعات حقيقية في مصر والخليج.",
      voice_play: "اسمع نبذة نيو براند الصوتية", voice_stop: "إيقاف الصوت",
      hero_mkts: "نخدم عملاءنا في:",
      st1: "سنوات خبرة إبداعية", st2: "أسواق مصر والخليج", st3: "أدوات إنتاج حديثة", st4: "تركيز كامل على العائد",
      work_eye: "مختارات من أعمالنا", work_title: "حملات وتصميمات بصرية",
      reels_eye: "فيديو وموشن", reels_title: "ريلز نيو براند",
      r1_t: "نيو براند — الريل الرسمي", r_nb1: "نيو براند — ريل 02", r_nb2: "نيو براند — ريل 03", r_nb3: "نيو براند — ريل 04", r_nb4: "نيو براند — ريل 05",
      services_eye: "ماذا نقدم", services_title: "أربع ركائز للنمو الحديث",
      s1_t: "الإخراج الإبداعي بالذكاء الاصطناعي", s1_d: "تصورات بصرية متطورة، مشاهد منتجات بالـ AI، وإنتاج إبداعي سريع يضع علامتك في المقدمة.",
      s2_t: "حملات عالية العائد (ROAS)", s2_d: "إعلانات Meta وGoogle مصممة لخفض تكلفة العميل وزيادة المبيعات الفعلية والعائد.",
      s3_t: "الهوية البصرية (Branding)", s3_d: "شعارات مميزة، خطوط عربية وإنجليزية، وتغليف وأنظمة بصرية متكاملة تبني ثقة دائمة.",
      s4_t: "إعلانات السوشيال ميديا", s4_d: "بوستات، كاروسيل، وريلز جذابة تحوّل المتابعين إلى عملاء فعليين.",
      proc_eye: "كيف نضاعف نتائجك", proc_title: "من الفكرة إلى مبيعات ملموسة",
      p1: "الاستراتيجية", p1_d: "تحليل السوق والجمهور وتحديد زاوية الحملة.",
      p2: "الإبداع", p2_d: "تصميمات AI وهويات بصرية وريلز خاطفة للانتباه.",
      p3: "الإطلاق", p3_d: "اختبار زوايا إعلانية متعددة على Meta وGoogle بسرعة.",
      p4: "مضاعفة العائد", p4_d: "التركيز على الإعلانات الرابحة لتحقيق نمو حقيقي.",
      about_eye: "عن نيو براند", about_title: "الاستراتيجية تلتقي بالسرعة الإبداعية.",
      about_p: "بقيادة عبدالرحمن محمد، تتعاون وكالة New Brand Digital Marketing مع الشركات الطموحة في مصر والسعودية والإمارات وقطر والكويت وعمان لبناء هويات بصرية وحملات إعلانية مدعومة بالذكاء الاصطناعي.",
      founder_link: "بورتفوليو المؤسس",
      contact_eye: "خلينا نتكلم", contact_title: "جاهز نطلق حملتك الجاية مع بعض؟",
      faq_eye: "أسئلة شائعة", faq_title: "إجابات سريعة",
      f1_q: "إمتى نقدر نبدأ إطلاق الحملة؟", f1_a: "بمجرد الاتفاق على العرض والهوية البصرية، بتكون التصورات المبدئية ومجموعات الإعلانات جاهزة خلال 3 إلى 5 أيام عمل.",
      f2_q: "هل بتشتغلوا مع عملاء خارج مصر؟", f2_a: "أيوه — بنشتغل مع براندات في مصر والسعودية والإمارات وقطر والكويت وعمان عن بُعد بمتابعة منظمة وسريعة.",
      f3_q: "إيه اللي بيشمله الإخراج الإبداعي بالـ AI؟", f3_a: "مشاهد منتجات احترافية بالذكاء الاصطناعي، حملات بصرية، ريتاتشينج، وريلز سريعة بجودة استوديو.",
      back_top: "الرجوع للأعلى ↑"
    }
  };

  let lang = localStorage.getItem("nb-lang") || "en";
  const langBtn = document.getElementById("lang-toggle");
  const voiceAudio = document.getElementById("voice-audio");
  const voiceBtn = document.getElementById("voice-btn");
  const voiceLabel = document.getElementById("voice-label");

  function applyLang(next) {
    lang = next;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langBtn.textContent = lang === "ar" ? "EN" : "العربية";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    if (voiceAudio && !voiceAudio.paused) {
      voiceLabel.textContent = dict.voice_stop;
    }
    localStorage.setItem("nb-lang", lang);
  }
  langBtn.addEventListener("click", () => applyLang(lang === "en" ? "ar" : "en"));
  applyLang(lang);

  // Unlock overflow after hero headline rise so drawn SVG ring shines outside bounds
  setTimeout(() => {
    document.querySelectorAll(".line-overflow").forEach((el) => el.classList.add("is-open"));
  }, 1050);

  // Sticky Hide/Show Header on scroll
  const navbar = document.getElementById("navbar");
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > 140 && y > lastY) navbar.classList.add("is-hidden");
    else navbar.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });

  // Sound Equalizer Pill (Voice Intro)
  voiceBtn.addEventListener("click", () => {
    if (voiceAudio.paused) {
      voiceAudio.play().catch(() => {});
    } else {
      voiceAudio.pause();
    }
  });
  voiceAudio.addEventListener("play", () => {
    voiceBtn.classList.add("is-playing");
    voiceBtn.setAttribute("aria-pressed", "true");
    voiceLabel.textContent = I18N[lang].voice_stop;
  });
  voiceAudio.addEventListener("pause", () => {
    voiceBtn.classList.remove("is-playing");
    voiceBtn.setAttribute("aria-pressed", "false");
    voiceLabel.textContent = I18N[lang].voice_play;
  });
  voiceAudio.addEventListener("ended", () => {
    voiceBtn.classList.remove("is-playing");
    voiceBtn.setAttribute("aria-pressed", "false");
    voiceLabel.textContent = I18N[lang].voice_play;
  });

  // Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("nb-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("nb-theme", next);
  });

  // Scroll & Clip-Path Reveals
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  // Safety fallback: never leave content hidden
  setTimeout(() => {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
  }, 2500);

  // Lightbox
  const dlg = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      img.src = btn.dataset.lightbox;
      dlg.showModal();
    });
  });
  document.getElementById("lightbox-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // PWA Service Worker & Install App Prompt
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const installBtn = document.getElementById("install-app-btn");
  let deferredPrompt = null;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (isStandalone && installBtn) installBtn.classList.add("is-hidden");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener("appinstalled", () => {
    if (installBtn) installBtn.classList.add("is-hidden");
    deferredPrompt = null;
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice.catch(() => {});
        deferredPrompt = null;
        return;
      }
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
      alert(isIOS ? I18N[lang].install_ios : I18N[lang].install_fallback);
    });
  }
})();
