// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Render Articles on Homepage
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

// Load Single Article on article.html
const articleContainer = document.getElementById('article-detail');
if (articleContainer && typeof articlesData !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const articleId = params.get('id');
  const article = articlesData.find(a => a.id === articleId) || articlesData[0];

  document.title = `${article.title} | مجلة خوارزم`;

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
      <div><strong>إعداد وصياغة:</strong> ${article.author}</div>
    </div>
    <div class="article-body">
      ${article.content.map(p => `<p>${p}</p>`).join('')}
    </div>
  `;
}
