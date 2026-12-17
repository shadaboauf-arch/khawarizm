const icons = {
  calendar: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  newspaper: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
  pen: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  mapPin: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  users: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  link: `<svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  arrowRight: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`
};

// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('active');
  });
}

// Click-to-toggle Dropdowns
document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const parentItem = trigger.closest('.nav-item');
    document.querySelectorAll('.nav-item.is-open').forEach(item => {
      if (item !== parentItem) item.classList.remove('is-open');
    });
    if (parentItem) parentItem.classList.toggle('is-open');
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.navbar')) {
    document.querySelectorAll('.nav-item.is-open').forEach(item => item.classList.remove('is-open'));
    if (navLinks) navLinks.classList.remove('active');
  }
});

// Contact Form Safe Submit
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    const action = contactForm.getAttribute('action') || '';
    if (action.includes('YOUR_FORM_ID')) {
      e.preventDefault();
      formStatus.style.display = 'block';
      formStatus.textContent = 'تم استلام رسالتك بنجاح! سيتواصل معك فريق مجلة خوارزم قريبًا.';
      contactForm.reset();
    }
  });
}

// Render 8 Cards in 4x2 Grid + 1 Wide Featured Banner (No orphan card!)
const articlesGrid = document.getElementById('articles-grid');
const featuredBanner = document.getElementById('featured-report-banner');

if (articlesGrid && typeof articlesData !== 'undefined') {
  const gridItems = articlesData.filter(a => !a.featuredBanner);
  const bannerItem = articlesData.find(a => a.featuredBanner);

  articlesGrid.innerHTML = gridItems.map(article => `
    <article class="article-card">
      <img src="${article.image}" alt="${article.title}">
      <div class="article-card-body">
        <span class="section-tag">${article.badge}</span>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <a href="article.html?id=${article.id}" class="blue-link" style="display:inline-flex;align-items:center;gap:5px;text-decoration:none !important;">
          <span>اقرأ المزيد</span>
          ${icons.arrowLeft}
        </a>
      </div>
    </article>
  `).join('');

  if (featuredBanner && bannerItem) {
    featuredBanner.innerHTML = `
      <div class="featured-banner-card">
        <img src="${bannerItem.image}" alt="${bannerItem.title}">
        <div class="featured-banner-body">
          <span class="section-tag">${bannerItem.badge}</span>
          <h3>${bannerItem.title}</h3>
          <p>${bannerItem.excerpt}</p>
          <div>
            <a href="article.html?id=${bannerItem.id}" class="btn btn-primary">تصفح التقرير الكامل ${icons.arrowLeft}</a>
          </div>
        </div>
      </div>
    `;
  }
}

// Render Article or Report on article.html
const articleContainer = document.getElementById('article-detail');
if (articleContainer && typeof articlesData !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get('id');
  const article = articlesData.find(a => a.id === articleId) || articlesData[0];

  document.title = `${article.title} | مجلة خوارزم`;

  const blocksHtml = (article.blocks || []).map(block => {
    if (block.type === 'p') return `<p>${block.text}</p>`;
    if (block.type === 'html') return block.html;
    if (block.type === 'h3') return `<h3>${block.text}</h3>`;
    if (block.type === 'ul') {
      return `<ul>${block.items.map(item => `<li>${item}</li>`).join('')}</ul>`;
    }
    if (block.type === 'img') {
      const sizeClass = block.size ? `img-size-${block.size}` : '';
      const imgTag = `<img src="${block.src}" alt="${block.caption || ''}">`;
      const content = block.linkUrl
        ? `<a href="${block.linkUrl}" target="_blank" rel="noopener">${imgTag}</a>`
        : imgTag;
      return `
        <figure class="inline-figure ${sizeClass}">
          ${content}
          ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}
        </figure>
      `;
    }
    return '';
  }).join('');

  const pdfHtml = article.pdfFile ? `
    <div class="pdf-box">
      <strong>ملف التغطية الإخبارية (PDF):</strong>
      <div style="margin-top: 10px;">
        <a href="${article.pdfFile}" target="_blank" class="btn btn-primary">فتح / تحميل ملف التغطية PDF</a>
      </div>
      <iframe src="${article.pdfFile}" class="pdf-frame" title="ملف التغطية"></iframe>
    </div>
  ` : '';

  const bottomSource = article.bottomSourceHtml
    ? `<div class="bottom-source">${article.bottomSourceHtml}</div>`
    : '';

  const bottomNavHtml = `
    <div class="bottom-nav-actions">
      <a href="index.html#news" class="btn btn-outline">${icons.arrowRight} <span>أبواب المجلة</span></a>
      <a href="index.html" class="btn btn-outline">${icons.home} <span>العودة للرئيسية</span></a>
    </div>
  `;

  if (article.layout === 'report') {
    articleContainer.innerHTML = `
      <div class="breadcrumb-nav">
        <a href="index.html" class="blue-link" style="text-decoration:none !important;">الرئيسية</a>
        <span>‹</span>
        <span>${article.breadcrumb}</span>
      </div>
      <span class="badge-pill">${article.badge}</span>
      <h1 class="article-main-title">${article.title}</h1>

      <div class="header-meta-list">
        <div class="meta-row">${icons.calendar} <span>${article.date}</span></div>
        ${article.location ? `<div class="meta-row">${icons.mapPin} <span>${article.location}</span></div>` : ''}
        <div class="meta-row">${icons.users} <span>${article.authorHtml}</span></div>
        <div class="meta-row">${icons.link} <span>المصدر: ${article.sourceHtml}</span></div>
        ${article.extraMetaHtml ? `<div class="meta-row">${icons.pen} <span>${article.extraMetaHtml}</span></div>` : ''}
      </div>

      <div class="article-white-card">
        <div class="callout-box">
          <h2>${article.calloutTitle}</h2>
          <p>${article.calloutSubtitle}</p>
          <div class="callout-label">${article.calloutTag}</div>
        </div>

        <div class="article-body">
          ${blocksHtml}
          ${bottomSource}
        </div>
      </div>

      ${bottomNavHtml}
    `;
  } else {
    articleContainer.innerHTML = `
      <div class="breadcrumb-nav">
        <a href="index.html" class="blue-link" style="text-decoration:none !important;">الرئيسية</a>
        <span>‹</span>
        <span>${article.breadcrumb}</span>
      </div>
      <span class="badge-pill">${article.badge}</span>
      <h1 class="article-main-title">${article.title}</h1>
      <img src="${article.image}" alt="${article.title}" class="article-hero-img">

      <div class="article-white-card">
        <div class="card-meta-pill">
          <div class="meta-row">${icons.calendar} <span>${article.date}</span></div>
          <div class="meta-row">${icons.newspaper} <span>المصدر: ${article.sourceHtml}</span></div>
          <div class="meta-row">${icons.pen} <span>${article.authorHtml}</span></div>
        </div>

        <div class="article-body">
          ${blocksHtml}
          ${pdfHtml}
          ${bottomSource}
        </div>
      </div>

      ${bottomNavHtml}
    `;
  }
}
