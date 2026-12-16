// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Render Cards on Homepage
const articlesGrid = document.getElementById('articles-grid');
if (articlesGrid && typeof articlesData !== 'undefined') {
  articlesGrid.innerHTML = articlesData.map(article => `
    <article class="article-card">
      <img src="${article.image}" alt="${article.title}">
      <div class="article-card-body">
        <span class="section-tag">${article.category}</span>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <a href="article.html?id=${article.id}" class="read-more">اقرأ المزيد ←</a>
      </div>
    </article>
  `).join('');
}

// Render Full Article Page on article.html
const articleContainer = document.getElementById('article-detail');
if (articleContainer && typeof articlesData !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get('id');
  const article = articlesData.find(a => a.id === articleId) || articlesData[0];

  document.title = `${article.title} | مجلة خوارزم`;

  const blocksHtml = (article.blocks || []).map(block => {
    if (block.type === 'p') return `<p>${block.text}</p>`;
    if (block.type === 'h3') return `<h3>${block.text}</h3>`;
    if (block.type === 'ul') {
      return `<ul>${block.items.map(item => `<li>${item}</li>`).join('')}</ul>`;
    }
    if (block.type === 'img') {
      return `
        <figure class="inline-figure">
          <img src="${block.src}" alt="${block.caption || ''}">
          ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}
        </figure>
      `;
    }
    return '';
  }).join('');

  const linksHtml = article.links && article.links.length ? `
    <div class="source-links-box">
      ${article.links.map(l => `
        <a href="${l.url}" target="_blank" rel="noopener" class="btn btn-outline">${l.label} ↗</a>
      `).join('')}
    </div>
  ` : '';

  const pdfHtml = article.pdfFile ? `
    <div class="pdf-box">
      <strong>ملف التغطية الإخبارية الكامل (PDF):</strong>
      <div style="margin-top: 10px;">
        <a href="${article.pdfFile}" target="_blank" class="btn btn-primary">فتح / تحميل ملف التغطية PDF ↗</a>
      </div>
      <iframe src="${article.pdfFile}" class="pdf-frame" title="ملف PDF"></iframe>
    </div>
  ` : '';

  articleContainer.innerHTML = `
    <a href="index.html#news" class="breadcrumb">→ العودة إلى الرئيسية</a>
    <div class="article-header">
      <span class="section-tag">${article.category}</span>
      <h1>${article.title}</h1>
    </div>
    <img src="${article.image}" alt="${article.title}" class="article-hero-img">
    <div class="meta-box">
      <div><strong>التاريخ:</strong> ${article.date}</div>
      <div><strong>المصدر:</strong> ${article.source}</div>
      <div><strong>الإعداد والتحرير:</strong> ${article.author}</div>
    </div>
    <div class="article-body">
      ${blocksHtml}
      ${pdfHtml}
      ${linksHtml}
    </div>
  `;
}
