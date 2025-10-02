
(function() {
  const state = {"en": {"brand": "Elaf Bent Yousef Ibn Hassan Al‑Qurash Institution", "tagline": "Committed to innovation, compassion, and excellence", "nav_about": "About", "nav_vision": "Vision & Mission", "nav_services": "Services", "nav_projects": "Projects", "nav_team": "Team", "nav_contact": "Contact", "hero_title": "Company Profile", "about_title": "About Us", "about_body": "Elaf Bent Yousef Ibn Hassan Al‑Qurash Institution is a leading medical institution dedicated to providing exceptional healthcare services. Our history is rooted in patient‑centered care and cutting‑edge medical advancements. We invest in the latest technologies and expertise to deliver personalized care.", "vision_mission_title": "Vision & Mission", "vision_title": "Vision", "vision_body": "To be the leading medical institution in the region, recognized for innovation, excellence, and patient‑centered care. We aspire to transform healthcare through research, technology, and compassionate service.", "mission_title": "Mission", "mission_body": "Provide exceptional medical services that meet diverse community needs, foster continuous improvement, invest in our people, embrace innovation, and uphold the highest ethical standards.", "services_title": "Our Services", "services_list": [["Cardiology", "Comprehensive cardiac care including diagnostics, interventional procedures, and rehabilitation."], ["Neurology", "Advanced neurological services for diagnosis and treatment of nervous system disorders."], ["Oncology", "Comprehensive cancer care: medical, radiation, and surgical oncology."], ["Orthopedics", "Joint replacements, sports medicine, and fracture management."], ["Pediatrics", "Well‑child visits, vaccinations, and treatment of childhood illnesses."], ["Emergency Medicine", "24/7 emergency services for urgent medical needs."]], "projects_title": "Projects", "projects_items": ["Project Title 1", "Project Title 2", "Project Title 3", "Project Title 4"], "team_title": "Our Team", "team_members": [["Dr. John Doe", "Chief Medical Officer"], ["Dr. Jane Smith", "Head of Cardiology"], ["Dr. David Lee", "Head of Neurology"], ["Dr. Sarah Johnson", "Head of Oncology"]], "contact_title": "Contact Us", "contact_address": "Taif, Khalid Bin Al‑Waleed Street, Al‑Qamariah District", "contact_phone": "+966 50 699 0931", "contact_email": "Gamalseen@gmail.com", "cta_btn": "Get in touch", "footer_rights": "All rights reserved."}, "ar": {"brand": "مؤسسة إيلاف بنت يوسف بن حسن القرشي", "tagline": "ملتزمون بالابتكار والرحمة والتميّز", "nav_about": "من نحن", "nav_vision": "الرؤية والرسالة", "nav_services": "الخدمات", "nav_projects": "المشاريع", "nav_team": "الفريق", "nav_contact": "تواصل", "hero_title": "الملف التعريفي", "about_title": "نبذة عنا", "about_body": "مؤسسة إيلاف بنت يوسف بن حسن القرشي جهة طبية رائدة تقدّم خدمات صحية متميزة. تاريخنا قائم على رعاية تتمحور حول المريض وتطوّر طبي متقدم، ونستثمر في أحدث التقنيات والخبرات لنقدّم رعاية شخصية لكل فرد.", "vision_mission_title": "الرؤية والرسالة", "vision_title": "الرؤية", "vision_body": "أن نكون المؤسسة الطبية الرائدة في المنطقة، والمعروفة بالابتكار والتميّز ورعاية المريض، ونسعى لتحويل الرعاية الصحية عبر البحث والتقنية والخدمة الرحيمة.", "mission_title": "الرسالة", "mission_body": "تقديم خدمات طبية استثنائية تلبي احتياجات المجتمع المتنوعة، مع تبنّي التحسين المستمر والاستثمار في كوادرنا والالتزام بأعلى المعايير الأخلاقية.", "services_title": "خدماتنا", "services_list": [["القلب", "رعاية قلبية شاملة تشمل التشخيص والإجراءات التدخلية وإعادة التأهيل."], ["الأعصاب", "خدمات متقدمة لتشخيص وعلاج اضطرابات الجهاز العصبي."], ["الأورام", "رعاية شاملة للأورام: طبية وإشعاعية وجراحية."], ["العظام", "استبدال المفاصل وطب الرياضة وعلاج الكسور."], ["الأطفال", "زيارات الطفل السليم والتطعيمات وعلاج أمراض الطفولة."], ["الطوارئ", "خدمات طبية طارئة على مدار الساعة."]], "projects_title": "المشاريع", "projects_items": ["المشروع 1", "المشروع 2", "المشروع 3", "المشروع 4"], "team_title": "فريقنا", "team_members": [["د. جون دو", "المدير الطبي"], ["د. جين سميث", "رئيسة قسم القلب"], ["د. ديفيد لي", "رئيس قسم الأعصاب"], ["د. سارة جونسون", "رئيسة قسم الأورام"]], "contact_title": "تواصل معنا", "contact_address": "الطائف، شارع خالد بن الوليد، حي القمرية", "contact_phone": "+966 50 699 0931", "contact_email": "Gamalseen@gmail.com", "cta_btn": "تواصل معنا", "footer_rights": "جميع الحقوق محفوظة."}};
  let lang = 'en';

  const $ = (id) => document.getElementById(id);
  const mapText = () => {
    const t = state[lang];
    if (!t) return;
    document.documentElement.lang = (lang==='ar'?'ar':'en');
    document.documentElement.dir = (lang==='ar'?'rtl':'ltr');
    $('brand-text').textContent = t.brand;
    $('brand-text-footer').textContent = t.brand;
    $('footer-rights').textContent = t.footer_rights;
    $('hero-title').textContent = t.hero_title;
    $('tagline').textContent = t.tagline;
    $('cta-btn').textContent = t.cta_btn;
    $('nav-about').textContent = t.nav_about;
    $('nav-vision').textContent = t.nav_vision;
    $('nav-services').textContent = t.nav_services;
    $('nav-projects').textContent = t.nav_projects;
    $('nav-team').textContent = t.nav_team;
    $('nav-contact').textContent = t.nav_contact;
    $('about-title').textContent = t.about_title;
    $('about-body').textContent = t.about_body;
    $('vision-mission-title').textContent = t.vision_mission_title;
    $('vision-title').textContent = t.vision_title;
    $('vision-body').textContent = t.vision_body;
    $('mission-title').textContent = t.mission_title;
    $('mission-body').textContent = t.mission_body;
    $('services-title').textContent = t.services_title;
    $('projects-title').textContent = t.projects_title;
    $('team-title').textContent = t.team_title;
    $('contact-title').textContent = t.contact_title;
    $('contact-address').textContent = t.contact_address;
    $('contact-phone').textContent = t.contact_phone;
    $('contact-email').textContent = t.contact_email;
    // Build services
    const sGrid = document.getElementById('services-grid');
    sGrid.innerHTML = '';
    (t.services_list || []).forEach(([name, desc]) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `<h3>${name}</h3><p>${desc}</p>`;
      sGrid.appendChild(card);
    });
    // Build projects
    const pGrid = document.getElementById('projects-grid');
    pGrid.innerHTML = '';
    (t.projects_items || []).forEach((title, i) => {
      const el = document.createElement('article');
      el.className = 'card';
      el.innerHTML = `<h3>${title}</h3>
        <p>Add a short description and image later.</p>`;
      pGrid.appendChild(el);
    });
    // Build team
    const team = document.getElementById('team-grid');
    team.innerHTML = '';
    (t.team_members || []).forEach(([name, role]) => {
      const m = document.createElement('article');
      m.className = 'member';
      m.innerHTML = `<h3>${name}</h3><div class="role">${role}</div>`;
      team.appendChild(m);
    });
  };

  // Language toggle
  const langBtn = $('langToggle');
  langBtn.addEventListener('click', () => {
    lang = (lang === 'en') ? 'ar' : 'en';
    langBtn.textContent = (lang === 'en') ? 'AR' : 'EN';
    mapText();
  });

  // Dark theme toggle (simple)
  const themeBtn = $('themeToggle');
  themeBtn.addEventListener('click', () => document.body.classList.toggle('light'));

  // Year
  $('year').textContent = new Date().getFullYear();

  // Initial content
  mapText();
})();
