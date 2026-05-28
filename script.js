/* =============================================
   JUTAN SIR COMPUTER HOME TUITION — SCRIPT.JS
   ============================================= */

// ---- TRANSLATIONS ----
const translations = {
  en: {
    logoSub: "Computer Home Tuition",
    navHome: "Home", navCourses: "Courses", navICT: "ICT Syllabus",
    navSchools: "Schools", navBenefits: "Benefits", navAbout: "About",
    navFAQ: "FAQ", navContact: "Contact",
    contactNow: "Contact Now",
    heroBadgeLocation: "Teliamura & Agartala",
    heroBadgeAvailable: "🏠 Home Tuition Available",
    heroTitle: "Learn Computer From Your Home",
    heroSubtitle: "ICT / School Computer Syllabus, MS Office, Typing, Python Basics and AI Digital Skills for School Students and Beginners.",
    trust1: "Personal Attention", trust2: "Practical Learning", trust3: "Flexible Timing",
    msgWhatsApp: "Message on WhatsApp",
    callNow: "Call Now",
    fcICT: "ICT Syllabus Covered",
    fcPersonal: "Personal Attention",
    fcHome: "Home Tuition",
    coursesTag: "Our Programs",
    coursesTitle: "Courses We Offer",
    coursesSubtitle: "Practical, student-friendly curriculum designed for school students and beginners.",
    c1Title: "Computer Basics", c1Desc: "Build a strong foundation from the beginning.", c1Benefit: "✦ Perfect for absolute beginners",
    c2Title: "MS Office", c2Desc: "Learn Word, Excel and PowerPoint for school and practical use.", c2Benefit: "✦ Word, Excel, PowerPoint",
    c3Title: "Typing Practice", c3Desc: "Improve speed, accuracy and confidence.", c3Benefit: "✦ Bengali & English typing",
    c4Title: "Python Basics & Coding", c4Desc: "Start coding with simple beginner-friendly lessons.", c4Benefit: "✦ Beginner-friendly approach",
    c5Title: "AI Tools & Digital Skills", c5Desc: "Use modern AI tools for study and productivity.", c5Benefit: "✦ Future-ready digital skills",
    c6Title: "ICT / School Syllabus", c6Desc: "Complete school computer syllabus support.", c6Benefit: "✦ Class 6 to 12 support",
    c7Title: "School Projects & Assignments", c7Desc: "Help with projects, assignments and practical work.", c7Benefit: "✦ Exam & project support",
    c8Title: "Internet & Email", c8Desc: "Learn safe browsing, email communication and online tools.", c8Benefit: "✦ Essential digital literacy",
    ictBadge: "For Class 6 to 12 Students",
    ictTitle: "ICT / School Computer Syllabus Completely Covered",
    ictSubtitle: "Full theory and practical support aligned with your school curriculum.",
    ict1: "✅ Class 6 to 12 ICT support", ict2: "✅ Theory concepts explained simply",
    ict3: "✅ Practical exercises", ict4: "✅ Windows basics",
    ict5: "✅ MS Office practical", ict6: "✅ Internet & Email",
    ict7: "✅ School projects", ict8: "✅ Assignments",
    ict9: "✅ Exam preparation support",
    ictm1: "Theory", ictm2: "Practical", ictm3: "Projects",
    ictm4: "Exam Prep", ictm5: "Class 6–12", ictm6: "Internet",
    schoolsTag: "Local Coverage",
    schoolsTitle: "Computer Tuition Support for Students Around Teliamura",
    schoolsDesc: "Computer home tuition support is available for school students from Teliamura and nearby areas, including students studying in and around major schools of the subdivision. This is an independent tuition service and is not officially affiliated with any school.",
    viewMore: "View More Schools",
    schoolCat1: "Higher Secondary & High Schools",
    schoolCat2: "Senior Basic & Middle Schools",
    schoolCat3: "Primary & Junior Basic Schools",
    schoolDisclaimer: "This is an independent tuition service for students. School names are mentioned only to indicate nearby local areas and student support coverage.",
    schoolCTAText: "Is your child studying in or around Teliamura? Contact on WhatsApp for computer home tuition support.",
    benefitsTag: "Why Us",
    benefitsTitle: "Why Choose Home Tuition?",
    benefitsSubtitle: "Learning at home makes all the difference — comfortable, focused, and personal.",
    b1: "One-to-one personal attention", b2: "Learn at your own pace",
    b3: "Easy explanation", b4: "Practical examples",
    b5: "Flexible timing", b6: "Comfortable learning at home",
    b7: "Regular practice support", b8: "Parent-friendly communication",
    whoTag: "Eligibility", whoTitle: "Who Can Join?",
    whoSubtitle: "This program is open to everyone who wants to learn computer practically.",
    w1: "School students", w2: "Beginners",
    w3: "Students weak in computer", w4: "Students who want practical skills",
    w5: "Students preparing for school exams", w6: "Students interested in coding and AI tools",
    aboutTag: "About",
    aboutTitle: "About Jutan Sir Computer Home Tuition",
    aboutRole: "Computer Tutor",
    aboutP1: "Jutan Sir Computer Home Tuition helps school students and beginners learn computer skills in a simple, practical and confidence-building way. The focus is not only on syllabus completion, but also on real computer use, practical learning, and future-ready digital skills.",
    aboutP2: "Every student learns differently — that's why classes are personalised, flexible, and designed to build genuine understanding. From computer basics to Python coding and AI tools, students get step-by-step guidance in a supportive environment.",
    statCourses: "Courses", statClass: "Class Support", statPractical: "Practical",
    tr1: "Practical Learning", tr2: "Clear Concepts", tr3: "Regular Practice",
    tr4: "School Support", tr5: "Digital Future Skills", tr6: "Personal Guidance",
    faqTag: "FAQ", faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Answers to common questions from parents and students.",
    faq1q: "Is this suitable for beginners?",
    faq1a: "Yes, classes are suitable for school students and complete beginners.",
    faq2q: "Is school ICT syllabus covered?",
    faq2a: "Yes, ICT / School Computer Syllabus will be covered with theory and practical support.",
    faq3q: "Do you teach MS Office?",
    faq3a: "Yes, MS Word, Excel and PowerPoint are taught with practical exercises.",
    faq4q: "Do you teach Python?",
    faq4a: "Yes, Python basics and beginner-friendly coding concepts are taught.",
    faq5q: "Is home tuition available in Teliamura?",
    faq5a: "Yes, home tuition is available in Teliamura and nearby areas.",
    faq6q: "Is Agartala available?",
    faq6a: "Agartala is available in selected areas depending on timing and location.",
    faq7q: "How can I contact for classes?",
    faq7a: "You can contact through WhatsApp at 9089500240.",
    contactTag: "Get In Touch",
    contactTitle: "Contact for Computer Home Tuition",
    contactText: "For computer home tuition in Teliamura and nearby areas, contact on WhatsApp. Classes available for all school students and beginners.",
    contactPhone: "Phone",
    contactLocation: "Location",
    contactLocationVal: "Teliamura & Nearby Areas, Agartala Selected Areas",
    footerTagline: "Practical computer education for school students and beginners in Teliamura and nearby areas.",
    footerLocation: "Teliamura, Tripura",
    footerServices: "Services",
    fs1: "Computer Home Tuition", fs2: "ICT Syllabus Support",
    fs3: "MS Office Training", fs4: "Typing Practice",
    fs5: "Python Basics", fs6: "AI Tools & Digital Skills",
    footerQuickLinks: "Quick Links",
    footerCopyright: "© 2025 Jutan Sir Computer Home Tuition. Teliamura, Tripura, India."
  },
  bn: {
    logoSub: "কম্পিউটার হোম টিউশন",
    navHome: "হোম", navCourses: "কোর্স", navICT: "ICT Syllabus",
    navSchools: "স্কুলসমূহ", navBenefits: "সুবিধা", navAbout: "আমাদের সম্পর্কে",
    navFAQ: "প্রশ্নোত্তর", navContact: "যোগাযোগ",
    contactNow: "এখনই যোগাযোগ করুন",
    heroBadgeLocation: "Teliamura & Agartala",
    heroBadgeAvailable: "🏠 Home Tuition Available",
    heroTitle: "এখন নিজের বাড়িতে বসেই কম্পিউটার শিক্ষা",
    heroSubtitle: "স্কুলের ICT / Computer Syllabus, MS Office, Typing, Python Basics এবং AI Digital Skills সহজভাবে শেখানো হয়।",
    trust1: "Personal Attention", trust2: "Practical Learning", trust3: "Flexible Timing",
    msgWhatsApp: "WhatsApp-এ Message করুন",
    callNow: "এখনই Call করুন",
    fcICT: "ICT Syllabus Covered",
    fcPersonal: "Personal Attention",
    fcHome: "Home Tuition Available",
    coursesTag: "আমাদের Program",
    coursesTitle: "আমাদের কোর্সসমূহ",
    coursesSubtitle: "স্কুল শিক্ষার্থী ও beginners-দের জন্য practical ও সহজবোধ্য curriculum।",
    c1Title: "Computer Basics", c1Desc: "কম্পিউটারের বেসিক ধারণা থেকে প্রয়োজনীয় কাজ শেখানো হয়।", c1Benefit: "✦ Absolute beginners-দের জন্য আদর্শ",
    c2Title: "MS Office", c2Desc: "Word, Excel ও PowerPoint ব্যবহার করে practical কাজ শেখানো হয়।", c2Benefit: "✦ Word, Excel, PowerPoint",
    c3Title: "Typing Practice", c3Desc: "বাংলা ও ইংরেজি টাইপিং speed ও accuracy বাড়ানোর practice করানো হয়।", c3Benefit: "✦ বাংলা ও ইংরেজি Typing",
    c4Title: "Python Basics & Coding", c4Desc: "সহজভাবে coding-এর basic concept এবং Python শেখানো হয়।", c4Benefit: "✦ Beginner-friendly পদ্ধতি",
    c5Title: "AI Tools & Digital Skills", c5Desc: "পড়াশোনা ও practical কাজে AI tools কীভাবে ব্যবহার করতে হয় শেখানো হয়।", c5Benefit: "✦ Future-ready digital skills",
    c6Title: "ICT / School Syllabus", c6Desc: "স্কুলের ICT / Computer syllabus সম্পূর্ণভাবে কভার করা হবে।", c6Benefit: "✦ Class 6 থেকে 12 support",
    c7Title: "School Projects & Assignments", c7Desc: "স্কুল projects, assignments এবং practical কাজের support দেওয়া হবে।", c7Benefit: "✦ Exam ও project support",
    c8Title: "Internet & Email", c8Desc: "Safe browsing, email এবং online tools ব্যবহার শেখানো হয়।", c8Benefit: "✦ Essential digital literacy",
    ictBadge: "Class 6 থেকে 12 Students-এর জন্য",
    ictTitle: "ICT / School Computer Syllabus সম্পূর্ণ কভার করা হবে",
    ictSubtitle: "স্কুলের syllabus অনুযায়ী theory ও practical সম্পূর্ণ support।",
    ict1: "✅ Class 6 থেকে 12 পর্যন্ত ICT support", ict2: "✅ Theory concepts সহজভাবে বোঝানো",
    ict3: "✅ Practical exercises", ict4: "✅ Windows basics",
    ict5: "✅ MS Office practical", ict6: "✅ Internet & Email",
    ict7: "✅ School projects", ict8: "✅ Assignments",
    ict9: "✅ Exam preparation support",
    ictm1: "Theory", ictm2: "Practical", ictm3: "Projects",
    ictm4: "Exam Prep", ictm5: "Class 6–12", ictm6: "Internet",
    schoolsTag: "Local Coverage",
    schoolsTitle: "Teliamura এলাকার স্কুল শিক্ষার্থীদের জন্য Computer Tuition Support",
    schoolsDesc: "Teliamura ও nearby areas-এর school students-দের জন্য computer home tuition support available। এই tuition service সম্পূর্ণ independent এবং কোনো school-এর official affiliation নয়।",
    viewMore: "আরও স্কুল দেখুন",
    schoolCat1: "Higher Secondary ও High School",
    schoolCat2: "Senior Basic ও Middle School",
    schoolCat3: "Primary ও Junior Basic School",
    schoolDisclaimer: "এটি students-দের জন্য একটি independent tuition service। School names শুধুমাত্র nearby local areas এবং student support coverage বোঝানোর জন্য উল্লেখ করা হয়েছে।",
    schoolCTAText: "আপনার সন্তান কি Teliamura বা nearby area-র school-এ পড়ে? Computer home tuition support-এর জন্য WhatsApp করুন।",
    benefitsTag: "কেন আমরা",
    benefitsTitle: "কেন Home Tuition বেছে নেবেন?",
    benefitsSubtitle: "বাড়িতে শেখানো মানে আরামদায়ক, মনোযোগী এবং ব্যক্তিগত শিক্ষা।",
    b1: "One-to-one personal attention", b2: "নিজের pace অনুযায়ী শেখা",
    b3: "সহজ ভাষায় explanation", b4: "Practical examples দিয়ে শেখানো",
    b5: "Flexible timing", b6: "নিজের বাড়িতে comfortable learning",
    b7: "Regular practice support", b8: "Parents-এর সাথে proper communication",
    whoTag: "যোগ্যতা", whoTitle: "কারা শিখতে পারবেন?",
    whoSubtitle: "যে কেউ যারা practically computer শিখতে চায় তারা যোগ দিতে পারবে।",
    w1: "স্কুলের ছাত্র-ছাত্রী", w2: "Beginners",
    w3: "যারা computer-এ দুর্বল", w4: "যারা practical computer skills শিখতে চায়",
    w5: "যারা school exam-এর জন্য প্রস্তুতি নিচ্ছে", w6: "যারা coding ও AI tools শিখতে আগ্রহী",
    aboutTag: "আমাদের সম্পর্কে",
    aboutTitle: "Jutan Sir Computer Home Tuition সম্পর্কে",
    aboutRole: "কম্পিউটার শিক্ষক",
    aboutP1: "Jutan Sir Computer Home Tuition-এ school students এবং beginners-দের সহজ ভাষায় computer শেখানো হয়। শুধু syllabus নয়, practical computer use, confidence building এবং future-ready digital skills-এর ওপর focus করা হয়।",
    aboutP2: "প্রতিটি শিক্ষার্থী আলাদাভাবে শেখে — তাই class সম্পূর্ণ personalised, flexible এবং genuine বোঝার জন্য design করা। Computer basics থেকে Python coding ও AI tools পর্যন্ত শিক্ষার্থীরা সহজ পদক্ষেপে guidance পায়।",
    statCourses: "কোর্স", statClass: "Class Support", statPractical: "Practical",
    tr1: "Practical Learning", tr2: "Clear Concepts", tr3: "Regular Practice",
    tr4: "School Support", tr5: "Digital Future Skills", tr6: "Personal Guidance",
    faqTag: "FAQ", faqTitle: "সাধারণ প্রশ্ন ও উত্তর",
    faqSubtitle: "অভিভাবক ও শিক্ষার্থীদের সাধারণ প্রশ্নের উত্তর।",
    faq1q: "Beginners-দের জন্য কি suitable?",
    faq1a: "হ্যাঁ, school students এবং complete beginners-দের জন্য class suitable।",
    faq2q: "School ICT syllabus কি cover করা হবে?",
    faq2a: "হ্যাঁ, ICT / School Computer Syllabus theory এবং practical support সহ cover করা হবে।",
    faq3q: "MS Office শেখানো হয়?",
    faq3a: "হ্যাঁ, MS Word, Excel এবং PowerPoint practical exercises সহ শেখানো হয়।",
    faq4q: "Python শেখানো হয়?",
    faq4a: "হ্যাঁ, Python basics এবং beginner-friendly coding concepts শেখানো হয়।",
    faq5q: "Teliamura-তে home tuition available?",
    faq5a: "হ্যাঁ, Teliamura এবং nearby areas-এ home tuition available।",
    faq6q: "Agartala available?",
    faq6a: "Timing এবং location অনুযায়ী Agartala selected areas-এ available।",
    faq7q: "কীভাবে contact করব?",
    faq7a: "WhatsApp করুন: 9089500240।",
    contactTag: "যোগাযোগ করুন",
    contactTitle: "Computer Home Tuition-এর জন্য যোগাযোগ করুন",
    contactText: "Teliamura ও nearby areas-এ computer home tuition-এর জন্য WhatsApp করুন। সকল school students ও beginners-দের জন্য class available।",
    contactPhone: "ফোন",
    contactLocation: "অবস্থান",
    contactLocationVal: "Teliamura ও Nearby Areas, Agartala Selected Areas",
    footerTagline: "Teliamura ও nearby areas-এর স্কুল শিক্ষার্থী ও beginners-দের জন্য practical কম্পিউটার শিক্ষা।",
    footerLocation: "Teliamura, ত্রিপুরা",
    footerServices: "সেবাসমূহ",
    fs1: "Computer Home Tuition", fs2: "ICT Syllabus Support",
    fs3: "MS Office Training", fs4: "Typing Practice",
    fs5: "Python Basics", fs6: "AI Tools & Digital Skills",
    footerQuickLinks: "Quick Links",
    footerCopyright: "© ২০২৫ Jutan Sir Computer Home Tuition। Teliamura, ত্রিপুরা, ভারত।"
  }
};

// ---- LANGUAGE SYSTEM ----
let currentLang = localStorage.getItem('lang') || 'en';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();
  updateLangButtons();
  // Update html lang attribute
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
}

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });
}

function updateLangButtons() {
  document.getElementById('langEN').classList.toggle('active', currentLang === 'en');
  document.getElementById('langBN').classList.toggle('active', currentLang === 'bn');
}

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});

// Close nav when link is clicked
nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});

// ---- STICKY HEADER ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  // Back to top
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 300);
});

// ---- BACK TO TOP ----
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- FAQ ACCORDION ----
function toggleFAQ(btn) {
  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  // Close all
  document.querySelectorAll('.faq-q').forEach(q => {
    q.setAttribute('aria-expanded', 'false');
    q.nextElementSibling.classList.remove('open');
  });
  // Open this one if it wasn't open
  if (!isOpen) {
    btn.setAttribute('aria-expanded', 'true');
    btn.nextElementSibling.classList.add('open');
  }
}

// ---- VIEW MORE SCHOOLS ----
function toggleSchools() {
  const btn = document.getElementById('viewMoreBtn');
  const expanded = document.getElementById('schoolsExpanded');
  const isExpanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!isExpanded));
  if (!isExpanded) {
    expanded.hidden = false;
    expanded.style.animation = 'none';
  } else {
    expanded.hidden = true;
  }
  // Update button text
  const spanEl = btn.querySelector('span');
  const t = translations[currentLang];
  spanEl.textContent = !isExpanded
    ? (currentLang === 'bn' ? 'কম দেখুন' : 'View Less')
    : t.viewMore;
}

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger children if parent is a grid
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  // Add stagger delay for grid children
  const parent = el.parentElement;
  if (parent && (parent.classList.contains('courses-grid') || parent.classList.contains('benefits-grid'))) {
    const siblings = Array.from(parent.querySelectorAll('.reveal'));
    const idx = siblings.indexOf(el);
    el.dataset.delay = idx * 80;
  }
  revealObserver.observe(el);
});

// ---- SMOOTH SCROLL FOR NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  updateLangButtons();
});

// Also run immediately for elements already in DOM
applyTranslations();
updateLangButtons();
