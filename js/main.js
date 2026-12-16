// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('active');
  });
}

// Click-to-toggle Dropdowns (works cleanly on iPhone & iPad touch screens)
document.querySelectorAll('.nav-item > span.nav-link').forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = trigger.nextElementSibling;
    document.querySelectorAll('.dropdown-menu').forEach(m => {
      if (m !== menu) m.classList.remove('open');
    });
    if (menu) menu.classList.toggle('open');
  });
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('open'));
});

// Safe Contact Form Handling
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

// Render Cards on Homepage
const articlesGrid = document.getElementById('articles-grid');
if (articlesGrid && typeof articlesData !== 'undefined') {
  articlesGrid.innerHTML = articlesData.map(article => `
    <article class="article-card">
      <img src="${article.image}" alt="${article.title}">
      <div class="article-card-body">
        <span class="section-tag">${article.badge}</span>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <a href="article.html?id=${article.id}" class="blue-link">اقرأ المزيد ←</a>
      </div>
    </article>
  `).join('');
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
      const imgTag = `<img src="${block.src}" alt="${block.caption || ''}">`;
      const content = block.linkUrl
        ? `<a href="${block.linkUrl}" target="_blank" rel="noopener">${imgTag}</a>`
        : imgTag;
      return `
        <figure class="inline-figure">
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
        <a href="${article.pdfFile}" target="_blank" class="btn btn-primary">فتح / تحميل ملف التغطية PDF ↗</a>
      </div>
      <iframe src="${article.pdfFile}" class="pdf-frame" title="ملف التغطية"></iframe>
    </div>
  ` : '';

  const bottomSource = article.bottomSourceHtml
    ? `<div class="bottom-source">${article.bottomSourceHtml}</div>`
    : '';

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
        <div>📅 ${article.date}</div>
        ${article.location ? `<div>📍 ${article.location}</div>` : ''}
        <div>👥 ${article.authorHtml}</div>
        <div>🔗 المصدر: ${article.sourceHtml}</div>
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

      <div class="bottom-nav-actions">
        <a href="index.html#news" class="btn btn-outline">→ أبواب المجلة</a>
        <a href="index.html" class="btn btn-outline">العودة للرئيسية 🏠</a>
      </div>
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
          <div>📅 ${article.date}</div>
          <div>📰 المصدر: ${article.sourceHtml}</div>
          <div>🖊️ ${article.authorHtml}</div>
        </div>

        <div class="article-body">
          ${blocksHtml}
          ${pdfHtml}
          ${bottomSource}
        </div>
      </div>

      <div class="bottom-nav-actions">
        <a href="index.html#news" class="btn btn-outline">→ أبواب المجلة</a>
        <a href="index.html" class="btn btn-outline">العودة للرئيسية 🏠</a>
      </div>
    `;
  }
}
