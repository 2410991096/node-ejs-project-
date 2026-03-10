// Handle download button clicks
document.querySelectorAll(".download-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const file = btn.getAttribute("data-file");
    if (file) {
      window.location.href = file; // triggers download
      // notify user that download started
      alert("Your download has started.");
    } else {
      alert("File not available yet!");
    }
  });
});

// theme toggle setup (same logic as home page)
const themeBtn = document.querySelector('.theme');
function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = document.documentElement.classList.contains('light') ? '☀️' : '🌙';
}
if (localStorage.getItem('theme') === 'light') {
  document.documentElement.classList.add('light');
}
updateThemeIcon();
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const newTheme = document.documentElement.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
  });
}

// Search functionality for notes
// target the input directly using its id
const notesSearch = document.querySelector('#notes-search-input');
if (notesSearch) {
  notesSearch.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    console.log('search query:', q);
    const cards = document.querySelectorAll('.note-card');
    let visibleCount = 0;
    cards.forEach(card => {
      const titleEl = card.querySelector('h3');
      const text = titleEl ? titleEl.textContent.toLowerCase() : '';
      if (q === '' || text.includes(q)) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });
    console.log('visible cards:', visibleCount);
    const feedback = document.getElementById('search-feedback');
    if (feedback) {
      feedback.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  });
  notesSearch.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  });
}

// dropdown click-to-toggle behavior
(function(){
  const wrappers = document.querySelectorAll('.learn-wrapper, .tutorials-wrapper');
  wrappers.forEach(wrapper => {
    wrapper.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      wrapper.classList.toggle('open');
      e.stopPropagation();
    });
  });
  document.addEventListener('click', () => {
    wrappers.forEach(w => w.classList.remove('open'));
  });
})();
