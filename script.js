// ===== DARK MODE TOGGLE =====
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// Load saved theme
(function() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

// ===== SEARCH FILTER =====
function filterPosts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.post-card');
  let visible = 0;

  cards.forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const desc  = card.querySelector('p')?.textContent.toLowerCase() || '';
    const tag   = card.querySelector('.post-tag')?.textContent.toLowerCase() || '';
    const match = title.includes(query) || desc.includes(query) || tag.includes(query);
    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });

  const noRes = document.getElementById('noResults');
  if (noRes) noRes.style.display = visible === 0 ? 'block' : 'none';
}

// ===== CATEGORY FILTER =====
function filterByCategory(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('.post-card');
  let visible = 0;

  cards.forEach(card => {
    const cardCat = card.dataset.category;
    const show = cat === 'all' || cardCat === cat;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  const noRes = document.getElementById('noResults');
  if (noRes) noRes.style.display = visible === 0 ? 'block' : 'none';
}

// ===== NAVIGATE TO POST =====
function goToPost(url) {
  window.location.href = url;
}

// ===== NEWSLETTER FORM =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const success = document.getElementById('nlSuccess');
  if (success) {
    success.classList.add('show');
    e.target.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  }
}

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.post-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = `opacity 0.4s ease ${i * 0.07}s, transform 0.4s ease ${i * 0.07}s`;
    observer.observe(el);
  });
});
