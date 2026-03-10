// ===== THEME TOGGLE =====
const themeBtn = document.querySelector('.theme');
const root = document.documentElement;

function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = root.classList.contains('light') ? '☀️' : '🌙';
}

// apply saved preference from localStorage
if (localStorage.getItem('theme') === 'light') {
  root.classList.add('light');
}
updateThemeIcon();

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    root.classList.toggle('light');
    const newTheme = root.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
  });
}


// ===== SEARCH FILTER =====
const searchInput = document.querySelector('.search input');
const cards = document.querySelectorAll('.container .card');

function filterCards() {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach(card => {
    const title = card.querySelector('h2')?.textContent.toLowerCase() || '';

    if (title.includes(query)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// live search
searchInput.addEventListener('input', filterCards);


// ===== CTRL/CMD + K FOCUS SEARCH =====
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
  }
});

// ===== START LEARNING BUTTON FUNCTIONALITY =====
const startButtons = document.querySelectorAll('.container .card button');
const modal = document.getElementById('tutorialModal');
const closeBtn = document.querySelector('.close');
const startBtn = document.getElementById('startBtn');

startButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const title = card.querySelector('h2').textContent;
    const description = card.querySelector('p').textContent;

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDescription').textContent = description;

    modal.style.display = 'block';
  });
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// Start tutorial button
startBtn.addEventListener('click', () => {
  const title = document.getElementById('modalTitle').textContent;
  // Map tutorial titles to external learning resources
  const tutorialLinks = {
    'HTML Tutorial': 'https://www.w3schools.com/html/',
    'CSS Tutorial': 'https://www.w3schools.com/css/',
    'JavaScript Tutorial': 'https://www.w3schools.com/js/',
    'Python Tutorial': 'https://www.w3schools.com/python/',
    'C Tutorial': 'https://www.w3schools.com/c/',
    'Java Tutorial': 'https://www.w3schools.com/java/',
    'C++ Tutorial': 'https://www.w3schools.com/cpp/',
    'React Tutorial': 'https://react.dev/learn/',
    'PHP Tutorial': 'https://www.w3schools.com/php/',
    'Android Tutorial': 'https://developer.android.com/courses' // assuming there's one
  };

  const link = tutorialLinks[title] || 'https://www.w3schools.com/'; // fallback
  window.open(link, '_blank');
  modal.style.display = 'none';
});