const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const langToggle = document.getElementById("langToggle");
const bookingForm = document.getElementById("bookingForm");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const header = document.querySelector(".header");

function closeMobileMenu() {
  if (!navMenu || !navToggle) return;
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");

  if (header) {
    header.classList.remove("header--hide");
    header.classList.add("header--show");
    if (window.scrollY < 80) {
      header.classList.remove("show-cta");
    } else {
      header.classList.add("show-cta");
    }
  }
}

function isMenuOpen() {
  return !!(navMenu && navMenu.classList.contains("open"));
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (header) {
      if (isOpen) {
        header.classList.remove("show-cta");
      } else if (window.scrollY >= 80) {
        header.classList.add("show-cta");
      }
    }
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });
}

document.addEventListener("click", (e) => {
  if (!navMenu || !navToggle) return;
  if (!isMenuOpen()) return;

  const clickedInsideMenu = navMenu.contains(e.target);
  const clickedToggle = navToggle.contains(e.target);
  if (!clickedInsideMenu && !clickedToggle) {
    closeMobileMenu();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) {
    closeMobileMenu();
  }
});

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.programs": "Programs",
    "nav.coaches": "Coaches",
    "nav.trust": "Trust & Achievements",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "header.cta": "Book now",

    "hero.eyebrow": "Qatar | Al Sadd",
    "hero.title": "Train Smarter. Play Stronger.",
    "hero.subtitle":
      "Elite football and basketball training for ages 4-18 in Al Sadd, Qatar.",
    "hero.cta1": "Book Your Spot",
    "hero.cta2": "Chat on WhatsApp",
    "hero.stat1": "Age Groups",
    "hero.stat2": "Sports Programs",
    "hero.stat3": "Skill Levels",

    "about.eyebrow": "About Us",
    "about.title": "A Premium Youth Sports Experience In The Heart Of Al Sadd",
    "about.p1":
      "We combine technical coaching, fitness development, and character building to help each player perform confidently on and off the field.",
    "about.p2":
      "Our academy provides a safe, motivating environment with dedicated pathways for beginners, developing athletes, and advanced players.",
    "about.li1": "Professional football and basketball programs",
    "about.li2": "Dedicated training option for girls",
    "about.li3": "Small group focus and skill progression",

    "programs.eyebrow": "Programs",
    "programs.title": "Football & Basketball Development Tracks",
    "programs.football": "Football Program",
    "programs.footballDesc":
      "Ball control, passing, tactical awareness, speed, and match situations for all levels.",
    "programs.basketball": "Basketball Program",
    "programs.basketballDesc":
      "Dribbling, shooting, game IQ, defensive discipline, and physical conditioning.",
    "programs.girls": "Girls Training Track",
    "programs.girlsDesc":
      "Private and focused sessions for girls who prefer dedicated training groups.",
    "programs.cta": "Book This Program",
    "programs.contactForPlan": "Contact us for suitable schedule",

    "level.beginner": "Beginner",
    "level.intermediate": "Intermediate",
    "level.advanced": "Advanced",

    "coaches.eyebrow": "Coaching Team",
    "coaches.title": "Experienced Coaches Focused On Growth",
    "coaches.c1n": "Coach Khalid Al-Marri",
    "coaches.c1r": "Head Football Coach",
    "coaches.c1m1": "8+ Years",
    "coaches.c1m2": "Youth Football",
    "coaches.c1m3": "AFC Grassroots",
    "coaches.c2n": "Coach Saad Al-Kuwari",
    "coaches.c2r": "Basketball Development Coach",
    "coaches.c2m1": "7+ Years",
    "coaches.c2m2": "Skill Development",
    "coaches.c2m3": "FIBA Level 1",
    "coaches.c3n": "Coach Nasser Al-Hajri",
    "coaches.c3r": "Athletic Performance Coach",
    "coaches.c3m1": "6+ Years",
    "coaches.c3m2": "Speed & Conditioning",
    "coaches.c3m3": "CPT Certified",
    "coaches.c4n": "Coach Mariam Al-Subaie",
    "coaches.c4r": "Girls Program Specialist",
    "coaches.c4m1": "5+ Years",
    "coaches.c4m2": "Girls Training",
    "coaches.c4m3": "Youth Safety Cert.",

    "trust.eyebrow": "Trust & Achievements",
    "trust.title": "A Trusted Academy Culture Built On Discipline And Results",
    "trust.a1": "Clear Player Development Framework",
    "trust.a1d": "Athletes move through defined milestones with consistent technical evaluation.",
    "trust.a2": "Professional Coaching Standards",
    "trust.a2d": "Sessions are delivered with strong methodology, safety, and performance focus.",
    "trust.a3": "Reliable Parent Communication",
    "trust.a3d":
      "Families receive organized updates and transparent follow-up on player progress.",
    "trust.a4": "Visible Growth In Every Stage",
    "trust.a4d": "Confidence, game intelligence, and core skill quality improve throughout the season.",

    "reviews.title": "Parent Reviews",
    "reviews.r1n": "Fatima Al-Mohannadi",
    "reviews.r1c": "\"Excellent environment and real progress in my son's confidence.\"",
    "reviews.r2n": "Noura Al-Kuwari",
    "reviews.r2c": "\"Professional staff and very organized communication.\"",
    "reviews.r3n": "Abdullah Al-Ansari",
    "reviews.r3c": "\"My daughter enjoys the girls sessions and improved quickly.\"",
    "reviews.r4n": "Hessa Al-Thani",
    "reviews.r4c": "\"Great academy spirit, strong training, and respectful coaches.\"",

    "gallery.eyebrow": "Gallery",
    "gallery.title": "Inside Creativity Sports Academy",

    "media.eyebrow": "Featured Video",
    "media.title": "Latest Academy Highlight",
    "media.mapEyebrow": "Location",
    "media.mapTitle": "Find Us In Al Sadd, Qatar",
    "media.openMap": "Open on Google Maps",

    "contact.eyebrow": "Contact",
    "contact.title": "Start Your Registration Journey",
    "contact.subtitle":
      "Pricing and subscription plans are shared directly after reviewing your request.",
    "contact.form1Title": "Online Booking Form",
    "contact.formHint": "Book a free trial or contact us for schedule details.",
    "contact.reassure": "Your child's safety, growth, and confidence are our first priority.",
    "contact.form2Title": "Direct Contact",
    "contact.form2Desc":
      "Use quick channels to receive pricing and schedule details.",
    "contact.call": "Call: +974 5014 9045",
    "contact.whatsapp": "WhatsApp Chat",
    "contact.instagram": "Instagram",
    "contact.facebook": "Facebook",
    "contact.taglineTitle": "Academy Tagline",
    "contact.tagline":
      "Where passion meets discipline, and young athletes become confident champions.",

    "form.name": "Full Name",
    "form.phone": "Phone Number",
    "form.age": "Age",
    "form.sport": "Sport",
    "form.level": "Level",
    "form.notes": "Notes",
    "form.choose": "Choose one",
    "form.football": "Football",
    "form.basketball": "Basketball",
    "form.send": "Send Registration Request",

    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top"
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.programs": "البرامج",
    "nav.coaches": "المدربين",
    "nav.trust": "الثقة والإنجازات",
    "nav.gallery": "معرض الصور",
    "nav.contact": "اتصل بنا",
    "header.cta": "احجز الآن",

    "hero.eyebrow": "قطر | السد",
    "hero.title": "تدرب بذكاء. العب بقوة.",
    "hero.subtitle":
      "تدريب احترافي لكرة القدم وكرة السلة للأعمار 4-18 في السد، قطر.",
    "hero.cta1": "احجز مكانك الآن",
    "hero.cta2": "تواصل واتساب",
    "hero.stat1": "فئات عمرية",
    "hero.stat2": "برامج رياضية",
    "hero.stat3": "مستويات تدريب",

    "about.eyebrow": "من نحن",
    "about.title": "تجربة رياضية شبابية راقية في قلب السد",
    "about.p1":
      "نجمع بين التأهيل المهاري والبدني وصناعة الشخصية لمساعدة كل لاعب على الأداء بثقة داخل الملعب وخارجه.",
    "about.p2":
      "نوفر بيئة آمنة ومحفزة بمسارات تدريب مخصصة للمبتدئين واللاعبين قيد التطوير والمستويات المتقدمة.",
    "about.li1": "برامج احترافية لكرة القدم وكرة السلة",
    "about.li2": "خيار تدريب مخصص للفتيات",
    "about.li3": "تركيز على المجموعات الصغيرة وتدرج المهارة",

    "programs.eyebrow": "البرامج",
    "programs.title": "مسارات تطوير كرة القدم وكرة السلة",
    "programs.football": "برنامج كرة القدم",
    "programs.footballDesc":
      "تحكم بالكرة، تمرير، وعي تكتيكي، سرعة، وتطبيقات لعب حقيقية لكل المستويات.",
    "programs.basketball": "برنامج كرة السلة",
    "programs.basketballDesc":
      "مراوغة، تصويب، ذكاء لعب، انضباط دفاعي، وتأهيل بدني متكامل.",
    "programs.girls": "مسار تدريب الفتيات",
    "programs.girlsDesc":
      "حصص خاصة ومركزة للفتيات اللواتي يفضلن مجموعات تدريب مخصصة.",
    "programs.cta": "احجز هذا البرنامج",
    "programs.contactForPlan": "تواصل معنا للجدول المناسب",

    "level.beginner": "مبتدئ",
    "level.intermediate": "متوسط",
    "level.advanced": "متقدم",

    "coaches.eyebrow": "فريق التدريب",
    "coaches.title": "مدربون بخبرة عالية يركزون على التطور",
    "coaches.c1n": "الكابتن خالد المري",
    "coaches.c1r": "المدرب الرئيسي لكرة القدم",
    "coaches.c1m1": "خبرة +8 سنوات",
    "coaches.c1m2": "كرة قدم للفئات السنية",
    "coaches.c1m3": "شهادة AFC Grassroots",
    "coaches.c2n": "الكابتن سعد الكواري",
    "coaches.c2r": "مدرب تطوير كرة السلة",
    "coaches.c2m1": "خبرة +7 سنوات",
    "coaches.c2m2": "تطوير المهارات",
    "coaches.c2m3": "شهادة FIBA Level 1",
    "coaches.c3n": "الكابتن ناصر الهاجري",
    "coaches.c3r": "مدرب الأداء البدني",
    "coaches.c3m1": "خبرة +6 سنوات",
    "coaches.c3m2": "السرعة واللياقة",
    "coaches.c3m3": "اعتماد CPT",
    "coaches.c4n": "الكابتن مريم السبيعي",
    "coaches.c4r": "مشرفة برنامج الفتيات",
    "coaches.c4m1": "خبرة +5 سنوات",
    "coaches.c4m2": "تدريب الفتيات",
    "coaches.c4m3": "شهادة سلامة الفئات السنية",

    "trust.eyebrow": "الثقة والإنجازات",
    "trust.title": "ثقافة أكاديمية موثوقة مبنية على الانضباط والنتائج",
    "trust.a1": "إطار واضح لتطوير اللاعبين",
    "trust.a1d": "يتدرج اللاعب عبر مراحل دقيقة مع تقييم فني مستمر وواضح.",
    "trust.a2": "معايير تدريب احترافية",
    "trust.a2d": "الحصص تُقدم بمنهجية عالية مع تركيز على الجودة والسلامة والأداء.",
    "trust.a3": "تواصل موثوق مع أولياء الأمور",
    "trust.a3d": "متابعة منظمة وتحديثات واضحة حول مستوى اللاعب وتقدمه.",
    "trust.a4": "تطور ملموس في كل مرحلة",
    "trust.a4d": "نمو مستمر في الثقة والذكاء الخططي وجودة المهارات طوال الموسم.",

    "reviews.title": "آراء أولياء الأمور",
    "reviews.r1n": "فاطمة المهندي",
    "reviews.r1c": "\"بيئة ممتازة وتطور واضح في ثقة ابني بنفسه.\"",
    "reviews.r2n": "نورة الكواري",
    "reviews.r2c": "\"طاقم احترافي وتواصل منظم جدًا.\"",
    "reviews.r3n": "عبدالله الأنصاري",
    "reviews.r3c": "\"ابنتي تحب حصص الفتيات ومستواها تحسن بسرعة.\"",
    "reviews.r4n": "حصة آل ثاني",
    "reviews.r4c": "\"روح أكاديمية رائعة وتدريب قوي ومدربون محترمون.\"",

    "gallery.eyebrow": "معرض الصور",
    "gallery.title": "داخل أكاديمية الإبداع الرياضي",

    "media.eyebrow": "فيديو مميز",
    "media.title": "أحدث لقطة من الأكاديمية",
    "media.mapEyebrow": "الموقع",
    "media.mapTitle": "موقعنا في السد - قطر",
    "media.openMap": "افتح على خرائط جوجل",

    "contact.eyebrow": "اتصل بنا",
    "contact.title": "ابدأ رحلة التسجيل الآن",
    "contact.subtitle":
      "الأسعار وخطط الاشتراك يتم مشاركتها مباشرة بعد مراجعة طلبك.",
    "contact.form1Title": "نموذج الحجز أونلاين",
    "contact.formHint": "احجز تجربة مجانية أو تواصل معنا لمعرفة الجدول.",
    "contact.reassure": "سلامة طفلك وتطوره وثقته بنفسه هي أولويتنا الأولى.",
    "contact.form2Title": "تواصل مباشر",
    "contact.form2Desc":
      "استخدم قنوات التواصل السريعة للحصول على تفاصيل الأسعار والمواعيد.",
    "contact.call": "اتصال: +974 5014 9045",
    "contact.whatsapp": "محادثة واتساب",
    "contact.instagram": "إنستغرام",
    "contact.facebook": "فيسبوك",
    "contact.taglineTitle": "شعار الأكاديمية",
    "contact.tagline":
      "حيث يلتقي الشغف بالانضباط، ويتحول اللاعبون الصغار إلى أبطال واثقين.",

    "form.name": "الاسم الكامل",
    "form.phone": "رقم الهاتف",
    "form.age": "العمر",
    "form.sport": "الرياضة",
    "form.level": "المستوى",
    "form.notes": "ملاحظات",
    "form.choose": "اختر",
    "form.football": "كرة قدم",
    "form.basketball": "كرة سلة",
    "form.send": "إرسال طلب التسجيل",

    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.top": "العودة للأعلى"
  }
};

const i18nNodes = document.querySelectorAll("[data-i18n]");
const html = document.documentElement;

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.en;
  i18nNodes.forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dictionary[key]) {
      if (node.tagName === "OPTION") {
        node.textContent = dictionary[key];
      } else {
        node.textContent = dictionary[key];
      }
    }
  });

  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  if (langToggle) {
    langToggle.textContent = lang === "en" ? "AR" : "EN";
  }
  localStorage.setItem("academy_lang", lang);
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const current = html.lang === "ar" ? "ar" : "en";
    setLanguage(current === "en" ? "ar" : "en");
  });
}

const savedLang = localStorage.getItem("academy_lang");
setLanguage(savedLang === "ar" ? "ar" : "en");

document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const age = (formData.get("age") || "").toString().trim();
    const sport = (formData.get("sport") || "").toString().trim();
    const level = (formData.get("level") || "").toString().trim();
    const notes = (formData.get("notes") || "").toString().trim();

    const isArabic = html.lang === "ar";
    const rawMessage = isArabic
      ? `طلب تسجيل جديد\nالاسم: ${name}\nالهاتف: ${phone}\nالعمر: ${age}\nالرياضة: ${sport}\nالمستوى: ${level}\nملاحظات: ${notes}`
      : `New registration request\nName: ${name}\nPhone: ${phone}\nAge: ${age}\nSport: ${sport}\nLevel: ${level}\nNotes: ${notes}`;

    const whatsappURL = `https://wa.me/97450149045?text=${encodeURIComponent(rawMessage)}`;
    window.open(whatsappURL, "_blank", "noopener");
    bookingForm.reset();
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
if ("IntersectionObserver" in window && sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    },
    { threshold: 0.45 }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

const galleryImages = document.querySelectorAll('[data-lightbox="gallery"]');
if (lightbox && lightboxImage && galleryImages.length) {
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    lightboxImage.alt = "";
  };

  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImage.src = img.getAttribute("src") || "";
      lightboxImage.alt = img.getAttribute("alt") || "Gallery image";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}

let lastScrollY = window.scrollY;
let ticking = false;

function handleHeaderOnScroll() {
  if (!header) return;

  // Desktop-only header hide/show behavior.
  if (window.innerWidth <= 980) {
    header.classList.remove("header--hide");
    header.classList.add("header--show");
    header.classList.remove("show-cta");
    lastScrollY = window.scrollY;
    ticking = false;
    return;
  }

  if (navMenu && navMenu.classList.contains("open")) {
    header.classList.remove("header--hide");
    header.classList.remove("show-cta");
    header.classList.add("header--show");
    lastScrollY = window.scrollY;
    ticking = false;
    return;
  }

  const currentY = window.scrollY;
  const goingDown = currentY > lastScrollY;
  const nearTop = currentY < 80;

  if (nearTop) {
    header.classList.remove("header--hide");
    header.classList.remove("show-cta");
    header.classList.add("header--show");
  } else if (goingDown) {
    header.classList.add("header--hide");
    header.classList.remove("header--show");
    header.classList.add("show-cta");
  } else {
    header.classList.remove("header--hide");
    header.classList.add("header--show");
    header.classList.add("show-cta");
  }

  lastScrollY = currentY;
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(handleHeaderOnScroll);
});

if (header) {
  header.classList.add("header--show");
  header.classList.remove("show-cta");
}
