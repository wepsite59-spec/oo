/* ==========================================================================
   M-GHITH — Luxury Jewelry — script.js
   Vanilla JS only. No dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* Footer year                                                        */
  /* ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------ */
  /* Custom cursor                                                      */
  /* ------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  if (cursorDot && cursorRing && window.matchMedia('(pointer:fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .mas-item, .product-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('big'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('big'));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Loading screen — golden particles converging into the logo         */
  /* ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const loaderCanvas = document.getElementById('loaderCanvas');
  const loaderProgress = document.getElementById('loaderProgress');

  function runLoader() {
    const ctx = loaderCanvas.getContext('2d');
    let w, h, dpr;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = loaderCanvas.width = window.innerWidth * dpr;
      h = loaderCanvas.height = window.innerHeight * dpr;
      loaderCanvas.style.width = window.innerWidth + 'px';
      loaderCanvas.style.height = window.innerHeight + 'px';
    }
    resize();
    window.addEventListener('resize', resize);

    const N = reduceMotion ? 0 : 140;
    const particles = [];
    for (let i = 0; i < N; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        tx: w / 2 + (Math.random() - 0.5) * w * 0.5,
        ty: h / 2 + (Math.random() - 0.5) * h * 0.3,
        r: Math.random() * 1.8 * dpr + 0.5,
        speed: 0.02 + Math.random() * 0.03,
        a: Math.random() * 0.6 + 0.2
      });
    }

    let raf;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += (p.tx - p.x) * p.speed;
        p.y += (p.ty - p.y) * p.speed;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,212,149,${p.a})`;
        ctx.shadowColor = 'rgba(240,212,149,0.8)';
        ctx.shadowBlur = 6 * dpr;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    if (!reduceMotion) draw();

    let progress = 0;
    const target = 100;
    const step = setInterval(() => {
      progress += Math.random() * 14 + 6;
      if (progress >= target) progress = target;
      loaderProgress.style.width = progress + '%';
      if (progress >= target) {
        clearInterval(step);
        setTimeout(finish, 350);
      }
    }, 140);

    function finish() {
      loader.classList.add('done');
      cancelAnimationFrame(raf);
      document.body.style.overflow = '';
      setTimeout(() => loader.remove(), 1000);
    }

    // Safety net: never block the site for more than 4s
    setTimeout(() => { if (!loader.classList.contains('done')) finish(); }, 4000);
  }
  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => setTimeout(runLoader, 150));
  // fallback if load already fired
  if (document.readyState === 'complete') setTimeout(runLoader, 150);

  /* ------------------------------------------------------------------ */
  /* Nav: scroll state + mobile burger                                  */
  /* ------------------------------------------------------------------ */
  const nav = document.getElementById('mainNav');
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  /* ------------------------------------------------------------------ */
  /* Hero particles + gentle mouse parallax                             */
  /* ------------------------------------------------------------------ */
  const pCanvas = document.getElementById('particleCanvas');
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (pCanvas) {
    const ctx = pCanvas.getContext('2d');
    let w, h, dpr;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = pCanvas.width = pCanvas.parentElement.offsetWidth * dpr;
      h = pCanvas.height = pCanvas.parentElement.offsetHeight * dpr;
      pCanvas.style.width = pCanvas.parentElement.offsetWidth + 'px';
      pCanvas.style.height = pCanvas.parentElement.offsetHeight + 'px';
    }
    resize();
    window.addEventListener('resize', resize);

    const dust = [];
    const COUNT = reduceMotion ? 0 : 60;
    for (let i = 0; i < COUNT; i++) {
      dust.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 * dpr + 0.4,
        vy: -(Math.random() * 0.25 + 0.05) * dpr,
        vx: (Math.random() - 0.5) * 0.12 * dpr,
        a: Math.random() * 0.5 + 0.15
      });
    }
    function animate() {
      ctx.clearRect(0, 0, w, h);
      dust.forEach(p => {
        p.y += p.vy; p.x += p.vx;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,212,149,${p.a})`;
        ctx.shadowColor = 'rgba(240,212,149,0.9)';
        ctx.shadowBlur = 5 * dpr;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    }
    if (!reduceMotion) animate();

    if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
      window.addEventListener('mousemove', e => {
        const nx = (e.clientX / window.innerWidth - 0.5);
        const ny = (e.clientY / window.innerHeight - 0.5);
        heroSlides.forEach(s => { s.style.transform = `scale(1.12) translate(${nx * -14}px, ${ny * -10}px)`; });
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Golden thread — scroll progress                                    */
  /* ------------------------------------------------------------------ */
  const threadFill = document.getElementById('threadFill');
  const threadPathLen = 1000;
  function updateThread() {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop / (doc.scrollHeight - doc.clientHeight);
    const offset = threadPathLen - Math.min(Math.max(scrolled, 0), 1) * threadPathLen;
    if (threadFill) threadFill.style.strokeDashoffset = offset;
  }
  document.addEventListener('scroll', updateThread, { passive: true });
  updateThread();

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll — IntersectionObserver                            */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ------------------------------------------------------------------ */
  /* Animated stat counters                                             */
  /* ------------------------------------------------------------------ */
  const stats = document.querySelectorAll('.stat-num');
  const statsIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      statsIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  stats.forEach(el => statsIO.observe(el));

  /* ------------------------------------------------------------------ */
  /* Gallery lightbox                                                   */
  /* ------------------------------------------------------------------ */
  const masItems = Array.from(document.querySelectorAll('.mas-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbCaption = document.getElementById('lbCaption');
  const lbName = document.getElementById('lbName');
  const lbKarat = document.getElementById('lbKarat');
  const lbDesc = document.getElementById('lbDesc');
  let lbIndex = 0;

  // Karat badges on thumbnails — only appears for items that have data-karat set.
  // Nothing to configure elsewhere: add data-karat="18K" (or "21K") to any
  // .mas-item or product-card in the HTML and its badge shows up automatically.
  document.querySelectorAll('[data-karat]').forEach(el => {
    const karat = el.dataset.karat;
    if (!karat) return;
    const badge = document.createElement('span');
    badge.className = 'karat-badge';
    badge.textContent = karat;
    el.appendChild(badge);
  });

  function updateLightboxCaption(item) {
    const name = item.dataset.favName || item.querySelector('img').alt || '';
    const karat = item.dataset.karat || '';
    const desc = item.dataset.desc || '';
    lbName.textContent = name;
    lbKarat.textContent = karat;
    lbKarat.style.display = karat ? '' : 'none';
    lbDesc.textContent = desc;
    lbDesc.style.display = desc ? '' : 'none';
    lbCaption.style.display = (name || karat || desc) ? '' : 'none';
  }

  function openLightbox(i) {
    lbIndex = i;
    lbImg.src = masItems[lbIndex].dataset.img;
    lbImg.alt = masItems[lbIndex].querySelector('img').alt;
    updateLightboxCaption(masItems[lbIndex]);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function step(dir) {
    lbIndex = (lbIndex + dir + masItems.length) % masItems.length;
    lbImg.src = masItems[lbIndex].dataset.img;
    lbImg.alt = masItems[lbIndex].querySelector('img').alt;
    updateLightboxCaption(masItems[lbIndex]);
  }
  masItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => step(-1));
  lbNext.addEventListener('click', () => step(1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  /* ------------------------------------------------------------------ */
  /* Contact form -> WhatsApp handoff                                   */
  /* ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cfName').value.trim();
      const phone = document.getElementById('cfPhone').value.trim();
      const msg = document.getElementById('cfMsg').value.trim();
      if (!name || !phone || !msg) {
        formNote.textContent = 'Please fill in every field.';
        return;
      }
      const text = encodeURIComponent(`Hello M-GHITH, my name is ${name} (${phone}).\n${msg}`);
      window.open(`https://wa.me/201280222283?text=${text}`, '_blank');
      formNote.textContent = 'Opening WhatsApp…';
      form.reset();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Smooth in-page nav offset correction handled by CSS scroll-behavior */
  /* ------------------------------------------------------------------ */
})();

/* ==========================================================================
   HERO SLIDER — 3 rotating images
   ========================================================================== */
(() => {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  let current = 0;
  let timer;

  function goTo(i) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  function next() { goTo((current + 1) % slides.length); }
  function startAuto() {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  }
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAuto(); }));
  startAuto();
})();

/* ==========================================================================
   I18N — English / Arabic toggle
   ========================================================================== */
const MG_I18N = (() => {
  const dict = {
    navAbout:{en:'About',ar:'من نحن'},
    navBranches:{en:'Branches',ar:'الفروع'}, navBrands:{en:'Brands',ar:'البراندات'},
    navProducts:{en:'Collections',ar:'المجموعات'}, navGallery:{en:'Gallery',ar:'المعرض'},
    navContact:{en:'Visit',ar:'تواصل معنا'}, navCta:{en:'Call Now',ar:'اتصل الآن'},
    btnWhatsapp:{en:'WhatsApp',ar:'واتساب'}, btnFacebook:{en:'Visit Facebook',ar:'صفحتنا فيسبوك'},
    scrollLabel:{en:'Scroll',ar:'مرر لأسفل'},
    heroEyebrow:{en:'Est. 1995 — Dakahlia, Egypt',ar:'تأسست عام ١٩٩٥ — الدقهلية، مصر'},
    heroTagline:{en:'Luxury Jewelry, Since 1995',ar:'مجوهرات فاخرة منذ عام ١٩٩٥'},
    aboutEyebrow:{en:'Our House',ar:'دار محمد غيث'},
    aboutTitle:{en:'A Name With History,<br>Written In Gold.',ar:'اسم له تاريخ..<br>مكتوب بالذهب.'},
    aboutBadgeLbl:{en:'Years of<br>Craft',ar:'سنة من<br>الحرفية'},
    aboutBody1:{en:"Mohamed Ghith Jewelry is one of the most trusted jewelry houses in Dakahlia, established in 1995 with more than 30 years of experience in fine gold and jewelry.",ar:'محمد غيث للمجوهرات واحدة من أعرق دور المجوهرات في الدقهلية، تأسست عام ١٩٩٥ ولدينا أكثر من ٣٠ عامًا من الخبرة في الذهب والمجوهرات الفاخرة.'},
    aboutBody2:{en:"We are proud authorized distributors for <strong>L'Azurde</strong>, <strong>BTC</strong>, <strong>Egypt Gold</strong>, <strong>Andria &amp; George</strong>, <strong>Fine Gold Egypt</strong>, <strong>Rimas Gold</strong>, <strong>Zahya Gold</strong>, <strong>Jolie Gold</strong>, <strong>Nassar Diamond</strong> and <strong>EG Diamond</strong> — bringing internationally recognized craftsmanship to every piece we place in your hands. With branches across Dakahlia, our doors have opened for generations of families marking their most treasured moments in gold.",ar:'نحن موزع معتمد لماركات <strong>لازوردي</strong>، <strong>BTC</strong>، <strong>إيجيبت جولد</strong>، <strong>أندريا آند جورج</strong>، <strong>فاين جولد إيجيبت</strong>، <strong>ريماس جولد</strong>، <strong>زاهية جولد</strong>، <strong>جولي جولد</strong>، <strong>نصار دايموند</strong> و<strong>إي جي دايموند</strong> — نقدم لكم حرفية عالمية في كل قطعة. بفروعنا المنتشرة في الدقهلية، استقبلنا أجيالًا من العائلات في أهم مناسباتهم.'},
    branchesEyebrow:{en:'Our Branches',ar:'فروعنا'}, branchesTitle:{en:'Three branches, one trusted name.',ar:'ثلاثة فروع، اسم واحد موثوق.'},
    branchTag1:{en:'Mit Ghamr',ar:'ميت غمر'}, branch1Name:{en:'Mit Ghamr — Branch 1',ar:'ميت غمر — فرع ١'},
    branchTag2:{en:'Mit Ghamr',ar:'ميت غمر'}, branch2Name:{en:'Mit Ghamr — Branch 2',ar:'ميت غمر — فرع ٢'},
    branch2AddrNote:{en:'Al Saga District, Mit Ghamr, Dakahlia',ar:'حي الصاغة، ميت غمر، الدقهلية'},
    branchTag3:{en:'Main Branch',ar:'الفرع الرئيسي'}, branch3Name:{en:'Aga Branch',ar:'فرع أجا'},
    branch3AddrNote:{en:'Aga, Dakahlia',ar:'أجا، الدقهلية'},
    getDirections:{en:'Get Directions',ar:'احصل على الاتجاهات'},
    brandsEyebrow:{en:'Authorized Distributor',ar:'موزع معتمد'}, brandsTitle:{en:"An Authorized Distributor for the World's Leading Names.",ar:'موزع معتمد لكبرى الشركات العالمية.'},
    productsEyebrow:{en:'Collections',ar:'المجموعات'}, productsTitle:{en:'Crafted for every occasion.',ar:'مصنوعة لكل مناسبة.'},
    prod1Name:{en:'Gold Rings',ar:'خواتم ذهب'}, prod1Desc:{en:'Statement pieces, hand-finished in 18k & 21k gold.',ar:'قطع مميزة، تشطيب يدوي بعيار ١٨ و٢١ قيراط.'},
    prod2Name:{en:'Necklaces',ar:'كوليهات'}, prod2Desc:{en:'From delicate chains to sculptural centerpieces.',ar:'من السلاسل الرقيقة إلى القطع المركزية الفنية.'},
    prod3Name:{en:'Bracelets',ar:'أساور'}, prod3Desc:{en:'Flexible chain bracelets in solid gold — see Gawaish and Ansial for bangle styles.',ar:'أساور سلسلة مرنة من الذهب الخالص — وللغوايش والانسيال أقسام خاصة بيهم.'},
    prod4Name:{en:'Earrings',ar:'حلقان'}, prod4Desc:{en:'Studs, drops and hoops for every wardrobe.',ar:'حلقان لكل الأذواق والمناسبات.'},
    prod5Name:{en:'Diamond Rings',ar:'خواتم الماس'}, prod5Desc:{en:'Brilliant-cut diamond rings for engagements and lifetime promises.',ar:'خواتم الماس لامعة للخطوبة ووعود العمر.'},
    prod6Name:{en:'Gold Bars',ar:'سبائك ذهب'}, prod6Desc:{en:'Certified investment gold, weighed & sealed.',ar:'ذهب استثماري معتمد، موزون ومختوم.'},
    galleryEyebrow:{en:'Gallery',ar:'المعرض'}, galleryTitle:{en:'A closer look at the craft.',ar:'نظرة أقرب على الحرفية.'},
    stat1:{en:'Years of Experience',ar:'سنة خبرة'}, stat2:{en:'Trusted Customers',ar:'عميل واثق بنا'},
    stat3:{en:'Branches in Dakahlia',ar:'فروع في الدقهلية'}, stat4:{en:'Trusted Since 1995',ar:'موثوق منذ ١٩٩٥'},
    mapEyebrow:{en:'Find Us',ar:'موقعنا'}, mapTitle:{en:'Al Horeya Street, Mit Ghamr.',ar:'شارع الحرية، ميت غمر.'},
    contactEyebrow:{en:'Visit / Contact',ar:'زورونا / تواصل'}, contactTitle:{en:"We're here to help.",ar:'نحن هنا لخدمتك.'},
    contactBody:{en:"Whether you're choosing a wedding ring or exploring our latest collection, our team across Dakahlia is ready to welcome you.",ar:'سواء كنت تختار خاتم زفاف أو تستكشف أحدث مجموعاتنا، فريقنا في كل فروع الدقهلية جاهز لاستقبالك.'},
    ciPhone:{en:'Phone',ar:'الهاتف'}, ciEmail:{en:'Email',ar:'البريد الإلكتروني'}, ciInstagram:{en:'Instagram',ar:'إنستجرام'},
    ciFacebook:{en:'Facebook',ar:'فيسبوك'}, ciAddress:{en:'Main Branch',ar:'الفرع الرئيسي'},
    sendInquiry:{en:'Send an inquiry',ar:'أرسل استفسارك'}, fieldName:{en:'Full Name',ar:'الاسم بالكامل'},
    fieldPhone:{en:'Phone Number',ar:'رقم الهاتف'}, fieldMsg:{en:'Your Message',ar:'رسالتك'},
    sendWhatsapp:{en:'Send via WhatsApp',ar:'إرسال عبر واتساب'},
    footerAbout:{en:'Fine gold & jewelry, trusted since 1995. Authorized distributor for Lazurde, BTC, Egypt Gold, Andria George, Fine & Remas.',ar:'ذهب ومجوهرات فاخرة، موثوقة منذ ١٩٩٥. موزع معتمد لـ لازوردي، BTC، إيجيبت جولد، أندريا جورج، فاين وريماس.'},
    footerExplore:{en:'Explore',ar:'استكشف'}, footerContact:{en:'Contact',ar:'تواصل'}, footerVisit:{en:'Visit',ar:'زورونا'},
    footerRights:{en:'&copy; <span id="year"></span> M-GHITH — محمد غيث للمجوهرات. All rights reserved.',ar:'&copy; <span id="year"></span> محمد غيث للمجوهرات — جميع الحقوق محفوظة.'},
    authLogin:{en:'Sign In',ar:'تسجيل الدخول'}, authSignup:{en:'Create Account',ar:'حساب جديد'},
    authWelcome:{en:'Welcome back',ar:'أهلًا بعودتك'}, authLoginSub:{en:'Sign in to view and manage your saved pieces.',ar:'سجّل دخولك لعرض وإدارة القطع المحفوظة.'},
    fieldEmailPhone:{en:'Email or Phone',ar:'البريد أو رقم الهاتف'}, fieldPassword:{en:'Password',ar:'كلمة المرور'},
    authLoginBtn:{en:'Sign In',ar:'دخول'}, authJoin:{en:'Join M-GHITH',ar:'انضم لمحمد غيث'},
    authSignupSub:{en:'Create an account to save favorites and show them to us in-store.',ar:'أنشئ حسابًا لحفظ المفضلة وعرضها علينا في المحل.'},
    fieldEmail:{en:'Email',ar:'البريد الإلكتروني'}, authSignupBtn:{en:'Create Account',ar:'إنشاء الحساب'},
    viewFavorites:{en:'View My Favorites',ar:'عرض المفضلة'}, signOut:{en:'Sign Out',ar:'تسجيل الخروج'},
    accountHint:{en:"Show your saved list to our team in any branch — we'll pull up exactly what caught your eye.",ar:'اعرض قائمتك المحفوظة لفريقنا في أي فرع — وسنجيب لك بالضبط اللي عجبك.'},
    myFavorites:{en:'My Favorites',ar:'المفضلة عندي'},
    favSub:{en:"Save this reference code, or simply show this screen to our team in-store.",ar:'احفظ هذا الكود، أو اعرض هذه الشاشة لفريقنا في المحل مباشرة.'},
    favEmptyMsg:{en:"You haven't saved any pieces yet. Tap the heart on any item to add it here.",ar:'لسه ما حفظتش أي قطعة. اضغط على أيقونة القلب على أي منتج عشان تضيفه هنا.'},
    chatOnline:{en:'Usually replies within minutes',ar:'عادةً نرد خلال دقائق'},
    chatWelcome:{en:'Ahlan! Welcome to M-GHITH. How can we help — a ring, a necklace, or a visit to one of our branches?',ar:'أهلًا بيك في محمد غيث للمجوهرات! تحب نساعدك في إيه — خاتم، عقد، ولا زيارة لأحد فروعنا؟'},
    chatPh:{en:'Type your message…',ar:'اكتب رسالتك…'},
    btnTiktok:{en:'TikTok',ar:'تيك توك'}, ciTiktok:{en:'TikTok',ar:'تيك توك'},
    filterAll:{en:'All Pieces',ar:'كل الأصناف'}, filterRings:{en:'Rings',ar:'خواتم'},
    filterNecklaces:{en:'Necklaces',ar:'كوليهات'}, filterGawaish:{en:'Gawaish',ar:'غوايش'},
    filterAsawir:{en:'Bracelets',ar:'أساور'}, filterAnsial:{en:'Ansial',ar:'انسيال'},
    filterEarrings:{en:'Earrings',ar:'حلقان'}, filterDiamond:{en:'Diamond Rings',ar:'خواتم الماس'},
    filterBars:{en:'Gold Bars',ar:'سبائك ذهب'}, filterSpecialty:{en:'Specialty Pieces',ar:'قطع مميزة'},
    filterSets:{en:'Sets',ar:'أطقم'},
    filterEmptyMsg:{en:'New pieces in this category are on their way — visit us in-branch to see the full selection.',ar:'قطع جديدة في هذا القسم في الطريق — تفضل بزيارة أحد فروعنا لمشاهدة التشكيلة كاملة.'}
  };

  let lang = localStorage.getItem('mg_lang') || 'en';

  function apply() {
    document.getElementById('htmlRoot').setAttribute('lang', lang);
    document.getElementById('htmlRoot').setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key][lang];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key]) el.setAttribute('placeholder', dict[key][lang]);
    });
    localStorage.setItem('mg_lang', lang);
  }

  function toggle() {
    lang = lang === 'en' ? 'ar' : 'en';
    apply();
  }

  const btn = document.getElementById('langToggle');
  if (btn) btn.addEventListener('click', toggle);
  apply();

  return { get: () => lang, t: (key) => (dict[key] ? dict[key][lang] : key) };
})();

/* ==========================================================================
   ACCOUNTS + FAVORITES (client-side, stored in this browser via localStorage)
   ========================================================================== */
const MG_AUTH = (() => {
  const USERS_KEY = 'mg_users';
  const SESSION_KEY = 'mg_session';

  function getUsers() { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; } }
  function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
  function getSession() { return localStorage.getItem(SESSION_KEY); }
  function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }
  function currentUser() {
    const email = getSession();
    if (!email) return null;
    return getUsers().find(u => u.email === email) || null;
  }
  // Simple non-cryptographic hash — this is a front-end demo, not a secure backend.
  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) { h = (h << 5) - h + str.charCodeAt(i); h |= 0; }
    return h.toString(36);
  }
  function signup(name, phone, email, pass) {
    const users = getUsers();
    if (users.some(u => u.email === email || u.phone === phone)) return { ok: false, msg: 'exists' };
    const code = 'MG-' + Math.floor(100000 + Math.random() * 900000);
    users.push({ name, phone, email, pass: hash(pass), favorites: [], code });
    saveUsers(users);
    setSession(email);
    return { ok: true };
  }
  function login(idOrEmail, pass) {
    const users = getUsers();
    const user = users.find(u => (u.email === idOrEmail || u.phone === idOrEmail) && u.pass === hash(pass));
    if (!user) return { ok: false };
    setSession(user.email);
    return { ok: true };
  }
  function logout() { clearSession(); }
  function toggleFavorite(id, name, img) {
    const email = getSession();
    if (!email) return null;
    const users = getUsers();
    const user = users.find(u => u.email === email);
    if (!user) return null;
    const idx = user.favorites.findIndex(f => f.id === id);
    let active;
    if (idx >= 0) { user.favorites.splice(idx, 1); active = false; }
    else { user.favorites.push({ id, name, img }); active = true; }
    saveUsers(users);
    return active;
  }
  function removeFavorite(id) {
    const email = getSession();
    if (!email) return;
    const users = getUsers();
    const user = users.find(u => u.email === email);
    if (!user) return;
    user.favorites = user.favorites.filter(f => f.id !== id);
    saveUsers(users);
  }
  function isFavorite(id) {
    const user = currentUser();
    return user ? user.favorites.some(f => f.id === id) : false;
  }

  function persistCurrentUser(user) {
    const users = getUsers();
    const idx = users.findIndex(u => u.email === user.email);
    if (idx >= 0) { users[idx] = user; saveUsers(users); }
  }
  return { currentUser, signup, login, logout, toggleFavorite, removeFavorite, isFavorite, persistCurrentUser };
})();

(() => {
  const accountBtn = document.getElementById('accountBtn');
  const accountDot = document.getElementById('accountDot');
  const accountOverlay = document.getElementById('accountOverlay');
  const accountClose = document.getElementById('accountClose');
  const authTabs = document.getElementById('authTabs');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const accountLogged = document.getElementById('accountLogged');
  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  const loginNote = document.getElementById('loginNote');
  const signupNote = document.getElementById('signupNote');

  const favOverlay = document.getElementById('favOverlay');
  const favClose = document.getElementById('favClose');
  const favGrid = document.getElementById('favGrid');
  const favEmpty = document.getElementById('favEmpty');
  const favCode = document.getElementById('favCode');
  const viewFavBtn = document.getElementById('viewFavBtn');
  const favCountBadge = document.getElementById('favCountBadge');

  function openOverlay(el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeOverlay(el) { el.classList.remove('open'); document.body.style.overflow = ''; }

  function refreshAccountUI() {
    const user = MG_AUTH.currentUser();
    if (user) {
      authTabs.style.display = 'none';
      loginForm.classList.remove('active');
      signupForm.classList.remove('active');
      accountLogged.classList.add('active');
      document.getElementById('alAvatar').textContent = user.name.trim().charAt(0).toUpperCase() || 'A';
      document.getElementById('alName').textContent = user.name;
      document.getElementById('alPhone').textContent = user.phone;
      favCountBadge.textContent = user.favorites.length;
      accountDot.classList.add('on');
    } else {
      authTabs.style.display = 'flex';
      accountLogged.classList.remove('active');
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
      tabLogin.classList.add('active');
      tabSignup.classList.remove('active');
      accountDot.classList.remove('on');
    }
    refreshLikeButtons();
  }

  accountBtn.addEventListener('click', () => { openOverlay(accountOverlay); refreshAccountUI(); });
  accountClose.addEventListener('click', () => closeOverlay(accountOverlay));
  accountOverlay.addEventListener('click', e => { if (e.target === accountOverlay) closeOverlay(accountOverlay); });

  authTabs.addEventListener('click', e => {
    const btn = e.target.closest('.auth-tab');
    if (!btn) return;
    const tab = btn.dataset.tab;
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    loginForm.classList.toggle('active', tab === 'login');
    signupForm.classList.toggle('active', tab === 'signup');
  });

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    const res = MG_AUTH.login(id, pass);
    if (res.ok) { loginNote.textContent = ''; loginForm.reset(); refreshAccountUI(); }
    else { loginNote.textContent = MG_I18N.get() === 'ar' ? 'بيانات الدخول غير صحيحة.' : 'Incorrect login details.'; }
  });

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('suName').value.trim();
    const phone = document.getElementById('suPhone').value.trim();
    const email = document.getElementById('suEmail').value.trim();
    const pass = document.getElementById('suPass').value;
    const res = MG_AUTH.signup(name, phone, email, pass);
    if (res.ok) { signupNote.textContent = ''; signupForm.reset(); refreshAccountUI(); }
    else { signupNote.textContent = MG_I18N.get() === 'ar' ? 'الحساب موجود بالفعل.' : 'An account already exists.'; }
  });

  document.getElementById('logoutBtn').addEventListener('click', () => { MG_AUTH.logout(); refreshAccountUI(); });

  function renderFavorites() {
    const user = MG_AUTH.currentUser();
    favGrid.innerHTML = '';
    if (!user || user.favorites.length === 0) {
      favEmpty.classList.add('show');
      favGrid.classList.add('hide');
      favCode.textContent = user ? user.code : 'MG-000000';
      return;
    }
    favEmpty.classList.remove('show');
    favGrid.classList.remove('hide');
    favCode.textContent = user.code;
    let healed = false;
    user.favorites.forEach(f => {
      if (!f.img) {
        const src = document.querySelector(`[data-fav-id="${f.id}"]`);
        if (src) { f.img = src.dataset.favImg || src.dataset.img || ''; if (f.img) healed = true; }
      }
      const card = document.createElement('div');
      card.className = 'fav-card';
      card.innerHTML = `${f.img ? `<img src="${f.img}" alt="${f.name}">` : ''}<span class="fav-name">${f.name}</span><button class="fav-remove" aria-label="Remove">&times;</button>`;
      card.querySelector('.fav-remove').addEventListener('click', () => {
        MG_AUTH.removeFavorite(f.id);
        renderFavorites();
        refreshLikeButtons();
        refreshAccountUI();
      });
      favGrid.appendChild(card);
    });
    if (healed) MG_AUTH.persistCurrentUser(user);
  }

  viewFavBtn.addEventListener('click', () => {
    closeOverlay(accountOverlay);
    renderFavorites();
    openOverlay(favOverlay);
  });
  favClose.addEventListener('click', () => closeOverlay(favOverlay));
  favOverlay.addEventListener('click', e => { if (e.target === favOverlay) closeOverlay(favOverlay); });

  function refreshLikeButtons() {
    document.querySelectorAll('.like-btn').forEach(btn => {
      const card = btn.closest('[data-fav-id]');
      if (!card) return;
      const id = card.dataset.favId;
      btn.classList.toggle('active', MG_AUTH.isFavorite(id));
    });
  }

  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest('[data-fav-id]');
      if (!card) return;
      const user = MG_AUTH.currentUser();
      if (!user) { openOverlay(accountOverlay); refreshAccountUI(); return; }
      const id = card.dataset.favId;
      const name = card.dataset.favName || 'Item';
      const img = card.dataset.favImg || card.dataset.img || '';
      const active = MG_AUTH.toggleFavorite(id, name, img);
      btn.classList.toggle('active', active);
      btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse');
      refreshAccountUI();
    });
  });

  refreshAccountUI();
})();

/* ==========================================================================
   CHAT WIDGET (front-end demo — hands off to WhatsApp for real replies)
   ========================================================================== */
(() => {
  const openBtn = document.getElementById('chatOpenBtn');
  const panel = document.getElementById('chatPanel');
  const closeBtn = document.getElementById('chatClose');
  const body = document.getElementById('chatBody');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  if (!openBtn) return;

  openBtn.addEventListener('click', () => panel.classList.toggle('open'));
  closeBtn.addEventListener('click', () => panel.classList.remove('open'));

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    setTimeout(() => {
      const ar = MG_I18N.get() === 'ar';
      const reply = ar
        ? 'شكرًا لتواصلك! فريقنا هيرد عليك حالًا. تقدر كمان تكمل معانا مباشرة على واتساب.'
        : "Thank you for reaching out! Our team will get back to you shortly. You can also continue on WhatsApp for a faster reply.";
      addMsg(reply, 'bot');
      const waLink = document.createElement('a');
      waLink.href = `https://wa.me/201280222283?text=${encodeURIComponent(text)}`;
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.className = 'chat-msg bot';
      waLink.style.color = '#f0d495';
      waLink.style.textDecoration = 'underline';
      waLink.textContent = ar ? 'فتح واتساب' : 'Open WhatsApp';
      body.appendChild(waLink);
      body.scrollTop = body.scrollHeight;
    }, 700);
  });
})();

/* ==========================================================================
   CATEGORY FILTERING — Gallery pills + Collection card shortcuts
   ========================================================================== */
(() => {
  const pills = document.querySelectorAll('.pill');
  const masItems = document.querySelectorAll('.mas-item[data-category]');
  const filterEmpty = document.getElementById('filterEmpty');
  const gallerySection = document.getElementById('gallery');
  if (!pills.length) return;

  function applyFilter(cat) {
    pills.forEach(p => p.classList.toggle('active', p.dataset.filter === cat));
    let visibleCount = 0;
    masItems.forEach(item => {
      const match = cat === 'all' || item.dataset.category === cat;
      if (match) {
        item.classList.remove('filtered-out');
        item.classList.add('filtering-in');
        visibleCount++;
      } else {
        item.classList.add('filtered-out');
        item.classList.remove('filtering-in');
      }
    });
    filterEmpty.classList.toggle('show', visibleCount === 0);
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => applyFilter(pill.dataset.filter));
  });

  // Product/collection cards: clicking navigates to the gallery pre-filtered to that category
  document.querySelectorAll('.product-card[data-category]').forEach(card => {
    const link = card.querySelector('.pc-link');
    if (!link) return;
    link.addEventListener('click', e => {
      e.preventDefault();
      const cat = card.dataset.category;
      applyFilter(cat);
      gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
