(function () {
  const I18N = {
    en: {
      nav_work: "Work", nav_social: "Social Media", nav_logos: "Logos", nav_digital: "Web & Apps", nav_reels: "Reels", nav_services: "Services", nav_process: "Process", nav_about: "About",
      social_eye: "SOCIAL MEDIA", social_title: "Social Media Designs",
      logos_eye: "BRAND MARKS", logos_title: "Logos & Identity",
      digital_eye: "UI / UX", digital_title: "Websites & Mobile Apps",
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
      r1_t: "New Brand — Official Reel", r_nb1: "New Brand — Reel 02", r_nb2: "New Brand — Reel 03", r_nb3: "New Brand — Reel 04", r_nb4: "New Brand — Reel 05", r_nb5: "New Brand — Reel 06", r_nb6: "New Brand — Reel 07", r_nb7: "New Brand — Reel 08",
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
      clients_eye: "TRUSTED BY BRANDS ACROSS EGYPT & GCC",
      quote_sub: "Send a quick brief and it opens directly on WhatsApp ready to chat.",
      q_name: "Your Name", q_brief: "Tell us briefly about your project...", q_send: "Send via WhatsApp",
      faq_eye: "FAQ", faq_title: "Common Questions",
      f1_q: "How quickly can we launch a campaign?", f1_a: "Once we align on your offer and brand guidelines, initial creative concepts and ad sets are ready within 3 to 5 business days.",
      f2_q: "Do you work with clients outside Egypt?", f2_a: "Yes — we actively serve brands across Egypt, Saudi Arabia, UAE, Qatar, Kuwait, and Oman remotely with dedicated creative workflows.",
      f3_q: "What is included in AI Creative Direction?", f3_a: "AI-generated product scenes, high-impact visual campaigns, retouching, and vertical reels produced faster and at studio quality.",
      back_top: "Back to Top ↑"
    },
    ar: {
      nav_work: "أعمالنا", nav_social: "السوشيال ميديا", nav_logos: "اللوجوهات", nav_digital: "المواقع والتطبيقات", nav_reels: "الريلز", nav_services: "خدماتنا", nav_process: "آلية العمل", nav_about: "عن الشركة",
      social_eye: "السوشيال ميديا", social_title: "تصاميم السوشيال ميديا",
      logos_eye: "الهوية البصرية", logos_title: "اللوجوهات",
      digital_eye: "تصميم الواجهات UI / UX", digital_title: "المواقع والتطبيقات",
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
      r1_t: "نيو براند — الريل الرسمي", r_nb1: "نيو براند — ريل 02", r_nb2: "نيو براند — ريل 03", r_nb3: "نيو براند — ريل 04", r_nb4: "نيو براند — ريل 05", r_nb5: "نيو براند — ريل 06", r_nb6: "نيو براند — ريل 07", r_nb7: "نيو براند — ريل 08",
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
      clients_eye: "عملاء يثقون بنا في مصر والخليج",
      quote_sub: "اكتب تفاصيل مشروعك باختصار وهتتبعت مباشرة ومرتبة على واتساب.",
      q_name: "الاسم", q_brief: "احكي لنا باختصار عن مشروعك...", q_send: "إرسال عبر واتساب",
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
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.dataset.i18nPh;
      if (dict[k]) el.placeholder = dict[k];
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

  // Upgraded Lightbox with Next / Prev arrows, keyboard & swipe
  const dlg = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbCounter = document.getElementById("lb-counter");
  let lbList = [];
  let lbIdx = 0;

  function renderLb() {
    img.src = lbList[lbIdx];
    const multi = lbList.length > 1;
    lbPrev.classList.toggle("is-hidden", !multi);
    lbNext.classList.toggle("is-hidden", !multi);
    lbCounter.textContent = multi ? `${lbIdx + 1} / ${lbList.length}` : "";
  }
  function openLightbox(src, list) {
    lbList = Array.isArray(list) && list.length ? list : [src];
    lbIdx = Math.max(0, lbList.indexOf(src));
    renderLb();
    dlg.showModal();
  }
  function stepLb(dir) {
    if (lbList.length < 2) return;
    lbIdx = (lbIdx + dir + lbList.length) % lbList.length;
    renderLb();
  }
  lbPrev.addEventListener("click", (e) => { e.stopPropagation(); stepLb(-1); });
  lbNext.addEventListener("click", (e) => { e.stopPropagation(); stepLb(1); });
  window.addEventListener("keydown", (e) => {
    if (!dlg.open) return;
    if (e.key === "ArrowRight") stepLb(1);
    if (e.key === "ArrowLeft") stepLb(-1);
  });
  let lbTouchX = null;
  dlg.addEventListener("touchstart", (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (lbTouchX === null) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 45) stepLb(dx < 0 ? 1 : -1);
    lbTouchX = null;
  }, { passive: true });

  const workList = Array.from(document.querySelectorAll("[data-lightbox]")).map((b) => b.dataset.lightbox);
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.lightbox, workList));
  });

  // Social Media Designs & Logos with REAL inner galleries (from drboda3.github.io)
  const DRB = "https://drboda3.github.io/assets/projects";
  const seq = (slug, n) => Array.from({ length: n }, (_, i) => `${DRB}/${slug}/${String(i + 1).padStart(2, "0")}.jpg`);

  const SOCIAL_PROJECTS = [
    { title: "Real Estate — Identity & Social", tag: "Real Estate", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/af2366259628159.Y3JvcCwyODc2LDIyNTAsNjQsMA.jpg", mode: "grid", gallery: seq("real-estate-brand-identity", 8) },
    { title: "الجمعية الشرعية بالمحلة الكبرى", tag: "Social Media", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/1d9881259627877.Y3JvcCwyODc2LDIyNTAsNjQsMA.jpg", mode: "strip", gallery: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/adbf39259627877.6b17ae984dc01.jpg"] },
    { title: "Dental Clinic — Identity & Social", tag: "Medical", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/2ba214259627525.Y3JvcCwyODc2LDIyNTAsNjQsMA.jpg", mode: "strip", gallery: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/799ebc259627525.6b17ace79ce94.jpg"] },
    { title: "Dr. Alaa Makram Clinic", tag: "Medical", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/32819d259625545.Y3JvcCwyODc2LDIyNTAsNjQsMA.jpg", mode: "grid", gallery: seq("dr-alaa-makram-clinic", 8) },
    { title: "NEW BRAND — Identity & Social", tag: "Brand Identity", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/6c68cf211817889.Y3JvcCwxNDk5LDExNzMsMCww.png", mode: "grid", gallery: seq("new-brand-identity-social", 8) },
    { title: "GROOVY", tag: "Social Media", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/c377bd211808943.Y3JvcCwxNDk5LDExNzMsMCww.png", mode: "grid", gallery: seq("groovy-social-media", 8) },
    {
      title: "Advance معمار", tag: "Real Estate",
      image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/70fc16211811023.Y3JvcCwxNDk5LDExNzMsMCww.png",
      mode: "grid",
      gallery: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/4165dd211811023.672a2fbc1fd90.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/e1a767211811023.672a2fbc1eb4e.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1cebe0211811023.672a2fbc1c3e2.jpeg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/58a359211811023.672a2fbc1ab90.jpeg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/4ab184211811023.672a2fbc1b45a.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/34bdff211811023.672a2fbc1e5e4.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/cfc901211811023.672a2fbc1f55b.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/796e56211811023.672a2fbc2083e.png"
      ]
    },
    { title: "ASOL TEC", tag: "Tech & B2B", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/cddc80211806319.Y3JvcCwxNDk5LDExNzMsMCww.png", mode: "grid", gallery: seq("asol-tec-social", 8) },
    { title: "Abo Amar", tag: "Social Media", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/9d88a6212874119.Y3JvcCwxNDk5LDExNzMsMCww.jpg", mode: "grid", gallery: seq("abo-amar-social", 8) },
    { title: "مفروشات", tag: "Retail", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/3f2913212876979.Y3JvcCwxNDk5LDExNzMsMCww.jpg", mode: "grid", gallery: seq("home-furnishings-social", 6) },
    { title: "Travel land", tag: "Tourism", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/f401a5212872781.Y3JvcCwxNDk5LDExNzMsMCww.jpg", mode: "grid", gallery: seq("travel-land-social", 8) },
    { title: "Dental Social Series", tag: "Medical", image: "https://mir-s3-cdn-cf.behance.net/projects/max_808/07bed2212866213.Y3JvcCwxNDk5LDExNzMsMCww.jpg", mode: "grid", gallery: seq("dental-social-series", 8) },
    { title: "شركة مكه للتكييفات وفلاتر المياه", tag: "Commercial", image: "https://mir-s3-cdn-cf.behance.net/projects/808/dc33ff210731955.Y3JvcCwxOTk5LDE1NjQsMCww.png", mode: "grid", gallery: seq("makkah-ac-filters", 8) },
    {
      title: "طب الأسنان — Identity & Social", tag: "Brand Identity",
      image: "https://mir-s3-cdn-cf.behance.net/projects/808/8d5dc7210731377.Y3JvcCwxOTk5LDE1NjQsMCww.jpg",
      mode: "grid",
      gallery: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/cf1cc5210731377.67169d430f180.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3125bf210731377.67169d430895c.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ed15bb210731377.67169d430ac7f.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/aa16eb210731377.67169d430970a.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/12fc85210731377.67169d430eb12.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8c48f2210731377.67169d4309031.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f97f9f210731377.67169d430baac.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/bc727d210731377.67169d430c19a.jpg"
      ]
    },
    { title: "الموسى لالحاق العمالة بالخارج", tag: "Recruitment", image: "https://mir-s3-cdn-cf.behance.net/projects/808/ee6314210716469.Y3JvcCwxOTk5LDE1NjQsMCww.jpg", mode: "grid", gallery: seq("al-mousa-recruitment", 8) },
    { title: "United المتحدة", tag: "Corporate", image: "https://mir-s3-cdn-cf.behance.net/projects/808/d34298210646733.Y3JvcCwxOTk5LDE1NjQsMCww.jpg", mode: "grid", gallery: seq("united-brand-identity", 8) }
  ];

  const LOGO_PROJECTS = [
    { title: "Ward Al Taif | هوية ورد الطائف", tag: "Logo & Identity", image: "https://mir-s3-cdn-cf.behance.net/projects/808/a67970221184937.Y3JvcCwxOTk5LDE1NjQsMCww.png", mode: "strip", gallery: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/91f72d221184937.67d03fa15d8bc.jpg"] },
    { title: "Green River Logo", tag: "Logo & Identity", image: "https://mir-s3-cdn-cf.behance.net/projects/808/4169f3221185189.Y3JvcCwxOTk5LDE1NjQsMCww.png", mode: "strip", gallery: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fecef1221185189.67d0407defc5a.jpg"] },
    { title: "sahwa Logo", tag: "Logo & Identity", image: "https://mir-s3-cdn-cf.behance.net/projects/808/1a4346221184737.Y3JvcCwxOTk5LDE1NjQsMCww.png", mode: "strip", gallery: ["https://drboda3.github.io/assets/projects/sahwa-logo-identity/strip.jpg"] },
    { title: "دار الصحابة Logo", tag: "Logo & Identity", image: "https://mir-s3-cdn-cf.behance.net/projects/808/9cbe44221184507.Y3JvcCwxOTk5LDE1NjQsMCww.png", mode: "strip", gallery: ["https://drboda3.github.io/assets/projects/dar-al-sahaba-identity/strip.jpg"] }
  ];

  // In-page Project Gallery Modal
  const pmDlg = document.getElementById("project-modal");
  const pmTitle = document.getElementById("pm-title");
  const pmTag = document.getElementById("pm-tag");
  const pmBody = document.getElementById("pm-body");
  document.getElementById("pm-close").addEventListener("click", () => pmDlg.close());
  pmDlg.addEventListener("click", (e) => { if (e.target === pmDlg) pmDlg.close(); });

  function openProjectModal(p) {
    pmTag.textContent = p.tag;
    pmTitle.textContent = p.title;
    if (p.gallery && p.gallery.length) {
      const cls = p.mode === "strip" ? "pm-strips" : "pm-grid";
      pmBody.innerHTML = `<div class="${cls}">${p.gallery.map((u, i) => `<img src="${u}" alt="${p.title} ${i + 1}" loading="lazy" />`).join("")}</div>`;
      pmBody.querySelectorAll("img").forEach((el) => {
        el.addEventListener("click", () => openLightbox(el.src, p.gallery));
      });
    } else {
      pmBody.innerHTML = `<div class="pm-strips"><img src="${p.image}" alt="${p.title}" /></div>`;
      pmBody.querySelector("img").addEventListener("click", () => openLightbox(p.image));
    }
    pmBody.scrollTop = 0;
    pmDlg.showModal();
  }

  // 3D Auto-Playing Coverflow Deck (matching drboda3.github.io motion!)
  function mountCoverflowDeck(targetId, items) {
    const wrap = document.getElementById(targetId);
    if (!wrap || !items.length) return;

    let active = 0;
    let timer = null;
    let resumeTimer = null;
    let interacting = false;
    let startX = null;
    let moved = false;
    const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

    wrap.innerHTML = `
      <div class="nb-deck-stage">
        <div class="nb-deck-track">
          ${items
            .map(
              (p, idx) => `
                <button type="button" class="nb-deck-card" data-idx="${idx}" aria-label="${p.title}">
                  <img src="${p.image}" alt="${p.title}" loading="${idx < 3 ? "eager" : "lazy"}" decoding="async" />
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="nb-deck-info">
        <div class="nb-deck-counter"></div>
        <div class="nb-deck-title"></div>
        <div class="nb-deck-tag"></div>
      </div>
      <div class="nb-deck-controls">
        <button type="button" class="nb-deck-btn nb-prev">← PREV</button>
        <button type="button" class="nb-deck-open">VIEW DESIGNS ↗</button>
        <button type="button" class="nb-deck-btn nb-next">NEXT →</button>
      </div>
    `;

    const stage = wrap.querySelector(".nb-deck-stage");
    const cards = wrap.querySelectorAll(".nb-deck-card");
    const counterEl = wrap.querySelector(".nb-deck-counter");
    const titleEl = wrap.querySelector(".nb-deck-title");
    const tagEl = wrap.querySelector(".nb-deck-tag");
    const prevBtn = wrap.querySelector(".nb-prev");
    const nextBtn = wrap.querySelector(".nb-next");
    const openBtn = wrap.querySelector(".nb-deck-open");

    function updateControlsText() {
      const isAr = document.documentElement.lang === "ar";
      prevBtn.textContent = isAr ? "السابق →" : "← PREV";
      nextBtn.textContent = isAr ? "← التالي" : "NEXT →";
      openBtn.textContent = isAr ? "عرض تصاميم المشروع ↗" : "VIEW DESIGNS ↗";
    }

    function position() {
      const total = cards.length;
      const mobile = isMobile();
      cards.forEach((card, idx) => {
        let delta = idx - active;
        if (delta > total / 2) delta -= total;
        if (delta < -total / 2) delta += total;
        const abs = Math.abs(delta);
        const sign = delta === 0 ? 0 : delta > 0 ? 1 : -1;
        const tx = delta === 0 ? 0 : sign * (mobile ? 88 + (abs - 1) * 58 : 145 + (abs - 1) * 100);
        const ty = abs === 0 ? -6 : abs * 12;
        const tz = abs === 0 ? 36 : -abs * 165;
        const rotY = -delta * 20;
        const rotZ = delta * 1.4;
        const scale = abs === 0 ? 1.03 : Math.max(0.64, 0.9 - (abs - 1) * 0.08);
        const opacity = abs > 3 ? 0 : abs === 0 ? 1 : Math.max(0.24, 0.8 - (abs - 1) * 0.24);
        const blur = mobile || abs === 0 ? 0 : Math.min(3.5, abs * 1.2);

        card.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;
        card.style.zIndex = String(100 - abs);
        card.style.opacity = String(opacity);
        card.style.filter =
          abs === 0 ? "none" : mobile ? `brightness(${Math.max(0.6, 0.88 - abs * 0.14)})` : `blur(${blur}px) brightness(${Math.max(0.5, 0.84 - abs * 0.14)})`;
        card.classList.toggle("is-active", delta === 0);
      });

      const p = items[active];
      counterEl.textContent = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      titleEl.textContent = p.title;
      tagEl.textContent = `${p.tag}${p.gallery ? ` · ${p.gallery.length} designs` : ""}`;
      updateControlsText();
    }

    function step(dir) {
      active = (active + dir + items.length) % items.length;
      position();
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    }

    function start() {
      stop();
      if (interacting || document.hidden || pmDlg.open || dlg.open) return;
      timer = setInterval(() => {
        if (interacting || document.hidden || pmDlg.open || dlg.open) return;
        step(1);
      }, 1200);
    }

    function pauseBriefly(ms = 2400) {
      stop();
      resumeTimer = setTimeout(() => {
        interacting = false;
        start();
      }, ms);
    }

    prevBtn.addEventListener("click", () => { step(-1); pauseBriefly(); });
    nextBtn.addEventListener("click", () => { step(1); pauseBriefly(); });
    openBtn.addEventListener("click", () => { stop(); openProjectModal(items[active]); });

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        if (moved) return;
        const idx = Number(card.dataset.idx);
        if (idx === active) {
          stop();
          openProjectModal(items[active]);
        } else {
          active = idx;
          position();
          pauseBriefly();
        }
      });
    });

    stage.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
      moved = false;
      interacting = true;
      stop();
      stage.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (startX === null) return;
      if (Math.abs(e.clientX - startX) > 42) {
        step(e.clientX < startX ? 1 : -1);
        startX = e.clientX;
        moved = true;
      }
    });
    window.addEventListener("pointerup", () => {
      if (startX !== null) {
        startX = null;
        stage.classList.remove("is-dragging");
        pauseBriefly(2200);
      }
    });

    if (!isMobile()) {
      stage.addEventListener("pointerenter", () => { interacting = true; stop(); });
      stage.addEventListener("pointerleave", () => {
        interacting = false;
        if (startX === null) start();
      });
    }

    pmDlg.addEventListener("close", () => start());
    dlg.addEventListener("close", () => start());
    langBtn.addEventListener("click", () => setTimeout(updateControlsText, 0));
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    position();
    start();
  }

  const DIGITAL_PROJECTS = [
    { title: "motalim education app", tag: "Mobile App · UI/UX", image: "https://mir-s3-cdn-cf.behance.net/projects/808/3a632d219923335.Y3JvcCwyOTk5LDIzNDYsMCww.jpg", mode: "strip", gallery: seq("motalim-education-app", 3) },
    { title: "sahwa delivery app", tag: "Mobile App · UI/UX", image: "https://mir-s3-cdn-cf.behance.net/projects/808/85fe8a219923407.Y3JvcCwyOTk5LDIzNDYsMCww.jpg", mode: "strip", gallery: seq("sahwa-delivery-app", 3) },
    { title: "Meamar Real Estate Website", tag: "Website · UI/UX", image: "https://mir-s3-cdn-cf.behance.net/projects/808/236a86219923055.Y3JvcCwyOTk5LDIzNDYsMCww.jpg", mode: "strip", gallery: seq("meamar-real-estate-website", 4) },
    { title: "Eventsphere website", tag: "Website · UI/UX", image: "https://mir-s3-cdn-cf.behance.net/projects/808/65bc51219922685.Y3JvcCwyOTk5LDIzNDYsMCww.jpg", mode: "strip", gallery: seq("eventsphere-website", 3) }
  ];

  mountCoverflowDeck("social-deck", SOCIAL_PROJECTS);
  mountCoverflowDeck("logos-deck", LOGO_PROJECTS);
  mountCoverflowDeck("digital-deck", DIGITAL_PROJECTS);
  document.getElementById("lightbox-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // Scroll Progress Bar
  const progressBar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && h > 0) progressBar.style.width = `${Math.min(100, (window.scrollY / h) * 100)}%`;
  }, { passive: true });

  // Mobile Hamburger Menu Drawer
  const menuBtn = document.getElementById("nb-menu-btn");
  const mobileDrawer = document.getElementById("nb-mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuBtn.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuBtn.classList.remove("is-open");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Animated Count-Up for Stats
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 18));
      const iv = setInterval(() => {
        cur = Math.min(target, cur + step);
        el.textContent = `${cur}${suffix}`;
        if (cur >= target) clearInterval(iv);
      }, 45);
      countIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

  // Stylized Circular Play Overlay on Reels
  document.querySelectorAll(".reel-box").forEach((box) => {
    const vid = box.querySelector("video");
    if (!vid) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "reel-play-overlay";
    btn.setAttribute("aria-label", "Play video");
    btn.innerHTML = "<span>▶</span>";
    box.appendChild(btn);
    btn.addEventListener("click", () => { vid.play().catch(() => {}); });
    vid.addEventListener("play", () => btn.classList.add("is-hidden"));
    vid.addEventListener("pause", () => btn.classList.remove("is-hidden"));
    vid.addEventListener("ended", () => btn.classList.remove("is-hidden"));
  });

  // Quick Quote WhatsApp Form
  const quoteForm = document.getElementById("quote-form");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("q-name").value.trim();
      const service = document.getElementById("q-service").value;
      const brief = document.getElementById("q-brief").value.trim();
      const msg = `Hello New Brand!%0AName: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}${brief ? `%0ABrief: ${encodeURIComponent(brief)}` : ""}`;
      window.open(`https://wa.me/201096648048?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  // Subtle Desktop Mouse Ambient Spotlight across entire site
  const cursorGlow = document.getElementById("cursor-glow");
  if (cursorGlow && window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
    window.addEventListener("pointermove", (e) => {
      cursorGlow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursorGlow.classList.add("is-on");
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-on"));
  }

  // Custom Desktop Cursor Pill ("VIEW" / "PLAY")
  const cursor = document.getElementById("custom-cursor");
  if (cursor && window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
    const cLabel = cursor.querySelector("span");
    window.addEventListener("pointermove", (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      const overReel = e.target.closest(".reel-box");
      const overView = e.target.closest(".work-card, .nb-deck-card.is-active");
      if (overReel) {
        cLabel.textContent = "PLAY";
        cursor.classList.add("is-active");
      } else if (overView) {
        cLabel.textContent = "VIEW";
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
      }
    });
  }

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
  // Continuous Curved 3D Arched Filmstrip Carousel for #work (matching drboda3.github.io)
  (function initWorkArc() {
    const viewport = document.getElementById("work-arc-viewport");
    const track = document.getElementById("work-arc-track");
    if (!viewport || !track) return;

    const baseImgs = [
      "assets/work/01.jpg",
      "assets/work/02.jpg",
      "assets/work/03.jpg",
      "assets/work/04.jpg",
      "assets/work/05.jpg",
      "assets/work/06.jpg"
    ];
    // Repeat once seamlessly so 5+ full cards + edge peeks fill wide screens smoothly
    const items = [...baseImgs, ...baseImgs];
    const total = items.length;

    track.innerHTML = items
      .map(
        (src, i) =>
          `<button type="button" class="work-arc-card" data-src="${src}" aria-label="New Brand Work ${(i % 6) + 1}"><img src="${src}" alt="New Brand Work ${(i % 6) + 1}" loading="eager" draggable="false" /></button>`
      )
      .join("");

    const cards = Array.from(track.querySelectorAll(".work-arc-card"));
    let arcPos = 0;
    let rafId = null;
    let lastTime = 0;
    let paused = false;
    let resumeTimer = null;
    let startX = null;
    let lastX = null;
    let moved = false;

    const isMobile = () => window.matchMedia("(max-width: 720px)").matches;

    function layout() {
      const mobile = isMobile();
      const cardW = track.getBoundingClientRect().width || (mobile ? 220 : 275);
      const gap = cardW * (mobile ? 0.06 : 0.05);
      const stride = cardW + gap;

      cards.forEach((card, idx) => {
        let d = ((idx - arcPos) % total + total) % total;
        if (d > total / 2) d -= total;

        const abs = Math.abs(d);
        const tx = d * stride;
        const ty = d * d * (mobile ? 10 : 12) - (mobile ? 10 : 20);
        const tz = -abs * (mobile ? 16 : 24) - d * d * (mobile ? 6 : 9);
        const rotZ = d * (mobile ? 2.4 : 3.0);
        const rotY = -d * (mobile ? 4.2 : 5.2);
        const scale = Math.max(0.88, 1 - abs * 0.024);
        const limit = mobile ? 2.6 : 3.8;
        const opacity = abs > limit + 0.6 ? 0 : abs > limit ? Math.max(0, 1 - (abs - limit) / 0.6) : 1;

        card.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;
        card.style.zIndex = String(Math.round(200 - abs * 10));
        card.style.opacity = String(opacity);
        card.style.pointerEvents = opacity > 0.2 ? "auto" : "none";
      });
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
    }

    function start() {
      stop();
      if (paused || document.hidden) return;
      lastTime = performance.now();
      const tick = (now) => {
        if (paused || document.hidden) {
          rafId = null;
          return;
        }
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        arcPos = (arcPos + dt * 0.34) % total;
        layout();
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    function pauseBriefly(ms = 1600) {
      paused = true;
      stop();
      resumeTimer = setTimeout(() => {
        paused = false;
        start();
      }, ms);
    }

    const DRAG_THRESHOLD = 14;
    let activePointerId = null;
    let startY = null;
    let downCard = null;
    let lastOpenAt = 0;

    function openCard(card) {
      if (!card || !card.dataset.src) return;
      const now = Date.now();
      if (now - lastOpenAt < 350) return;
      lastOpenAt = now;
      openLightbox(card.dataset.src, baseImgs);
    }

    function resetDrag() {
      activePointerId = null;
      startX = null;
      startY = null;
      lastX = null;
      downCard = null;
      viewport.classList.remove("is-dragging");
    }

    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      moved = false;
      downCard = e.target.closest(".work-arc-card");
      paused = true;
      stop();
      viewport.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (activePointerId === null || e.pointerId !== activePointerId) return;
      if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
        moved = true;
      }
      if (moved) {
        const dx = e.clientX - lastX;
        const cardW = track.getBoundingClientRect().width || 260;
        arcPos = ((arcPos - dx / cardW) % total + total) % total;
        layout();
      }
      lastX = e.clientX;
    });
    window.addEventListener("pointerup", (e) => {
      if (activePointerId === null || e.pointerId !== activePointerId) return;
      const tapCard = !moved ? downCard : null;
      resetDrag();
      if (tapCard) {
        openCard(tapCard);
      } else {
        pauseBriefly(1600);
      }
    });
    window.addEventListener("pointercancel", (e) => {
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      resetDrag();
      pauseBriefly(1600);
    });

    if (!isMobile()) {
      viewport.addEventListener("pointerenter", () => {
        paused = true;
        stop();
      });
      viewport.addEventListener("pointerleave", () => {
        if (activePointerId === null) {
          paused = false;
          start();
        }
      });
    }

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        if (moved) return;
        openCard(card);
      });
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (!paused) start();
    });
    window.addEventListener("resize", layout);

    layout();
    start();
  })();
})();
