// THEME TOGGLE
const themeBtn = document.querySelector('.theme');
const root = document.documentElement;

function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = root.classList.contains('light') ? '☀️' : '🌙';
}

// apply saved preference (align with other pages)
if (localStorage.getItem('theme') === 'light') {
  root.classList.add('light');
}
updateThemeIcon();

// toggle theme
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    root.classList.toggle('light');
    const newTheme = root.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
  });
}

// VIEW COURSE BUTTON FUNCTIONALITY
const viewCourseButtons = document.querySelectorAll('.course-grid button');
const modal = document.getElementById('courseModal');
const closeBtn = document.querySelector('.close');
const enrollBtn = document.getElementById('enrollBtn');

viewCourseButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;
    const meta = card.querySelectorAll('.meta');
    const price = card.querySelector('.price').innerHTML;

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalMeta').innerHTML = Array.from(meta).map(m => m.innerHTML).join('');
    document.getElementById('modalPrice').innerHTML = price;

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

// Enroll button functionality
enrollBtn.addEventListener('click', () => {
  const title = document.getElementById('modalTitle').textContent;
  const description = document.getElementById('modalDescription').textContent;
  const price = document.getElementById('modalPrice').innerHTML;

  // Get existing enrolled courses from localStorage
  let enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');

  // Check if course is already enrolled
  const isAlreadyEnrolled = enrolledCourses.some(course => course.title === title);

  if (isAlreadyEnrolled) {
    alert('You are already enrolled in this course!');
  } else {
    // Add course to enrolled list
    enrolledCourses.push({
      title: title,
      description: description,
      price: price,
      enrolledDate: new Date().toISOString()
    });

    // Save to localStorage
    localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));

    alert(`Successfully enrolled in "${title}"!`);
  }

  modal.style.display = 'none';
});

// SEARCH FUNCTIONALITY
const searchInput = document.getElementById('search-input');
const clearSearch = document.getElementById('clear-search');
const courseCards = document.querySelectorAll('.course-grid .card');
const noResults = document.getElementById('noResults');

function filterCourses() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  courseCards.forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const description = card.querySelector('p')?.textContent.toLowerCase() || '';

    if (title.includes(query) || description.includes(query)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Show/hide no results message
  noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  // Show/hide clear button
  clearSearch.style.display = query ? 'inline' : 'none';
}

// Clear search
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  filterCourses();
});

// Live search
searchInput.addEventListener('input', filterCourses);

// Ctrl/Cmd + K focus search
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
  }
});