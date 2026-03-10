// Typing animation
const words = ["Learn Python", "Learn Java", "Learn Web Dev", "Learn DSA"];
let i = 0, j = 0, isDeleting = false;

// theme toggle setup
const themeBtn = document.querySelector('.theme');
function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = document.documentElement.classList.contains('light') ? '☀️' : '🌙';
}
// apply saved preference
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

function type() {
  const el = document.getElementById("typing");
  if (!el) return;

  const word = words[i];
  el.textContent = word.substring(0, j);

  if (!isDeleting && j < word.length) {
    j++;
  } else if (isDeleting && j > 0) {
    j--;
  }

  if (j === word.length) isDeleting = true;
  if (j === 0 && isDeleting) {
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 60 : 120);
}

type();

// Button click handlers
document.querySelector('.btn-light')?.addEventListener('click', () => {
  window.location.href = '/html/courses.html';
});

document.querySelector('.btn-dark')?.addEventListener('click', () => {
  window.location.href = '/html/blog.html';
});

// Search bar filtering
// get the search input by its id (added for clarity)
const searchField = document.querySelector('#search-input');
if (searchField) {
  searchField.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    console.log('search query:', q);
    const cards = document.querySelectorAll('.cards .card');
    let visibleCount = 0;
    cards.forEach(card => {
      const titleEl = card.querySelector('.card-body h3');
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
  // allow search on pressing Enter (for UX)
  searchField.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      // trigger the same logic as input event (already handled)
      // nothing additional needed; this is just to prevent form submission
    }
  });
}

// dropdown click-to-toggle behavior
(function(){
  const wrappers = document.querySelectorAll('.learn-wrapper, .tutorials-wrapper');
  wrappers.forEach(wrapper => {
    wrapper.addEventListener('click', e => {
      // don't toggle if a link inside the panel is clicked
      if (e.target.closest('a')) return;
      wrapper.classList.toggle('open');
      e.stopPropagation();
    });
  });

  // clicking anywhere else closes any open dropdown
  document.addEventListener('click', () => {
    wrappers.forEach(w => w.classList.remove('open'));
  });
})();

// ENROLLED COURSES FUNCTIONALITY
function loadEnrolledCourses() {
  const enrolledGrid = document.getElementById('enrolledCoursesGrid');
  const noEnrolledMsg = document.getElementById('noEnrolledCourses');

  if (!enrolledGrid || !noEnrolledMsg) return;

  // Get enrolled courses from localStorage
  const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');

  // Clear existing content
  enrolledGrid.innerHTML = '';

  if (enrolledCourses.length === 0) {
    // Show no enrolled courses message
    noEnrolledMsg.style.display = 'block';
    enrolledGrid.style.display = 'none';
  } else {
    // Hide no enrolled courses message
    noEnrolledMsg.style.display = 'none';
    enrolledGrid.style.display = 'grid';

    // Display enrolled courses
    enrolledCourses.forEach(course => {
      const courseCard = document.createElement('div');
      courseCard.className = 'enrolled-card';

      const enrolledDate = new Date(course.enrolledDate).toLocaleDateString();

      courseCard.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="price">${course.price}</div>
        <div class="enrolled-date">Enrolled on: ${enrolledDate}</div>
      `;

      enrolledGrid.appendChild(courseCard);
    });
  }
}

// Load enrolled courses when page loads
document.addEventListener('DOMContentLoaded', loadEnrolledCourses);
