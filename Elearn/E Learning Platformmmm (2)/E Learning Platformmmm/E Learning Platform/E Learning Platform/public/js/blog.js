// theme toggle setup (same pattern used on other pages)
const themeBtn = document.querySelector('.theme');
const root = document.documentElement;
function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = root.classList.contains('light') ? '☀️' : '🌙';
}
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

// Modal elements
const modal = document.getElementById('blogModal');
const closeBtn = document.querySelector('.close');
const closeModalBtn = document.getElementById('closeModalBtn');

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

closeModalBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

const pagesData = [
[
{t:"The Ultimate SQL Tutorial",i:"/images/5.webp",d:"MySQL database tutorial"},
{t:"Integrate MongoDB",i:"/images/6.webp",d:"MongoDB guide"},
{t:"Deploy Next.js",i:"/images/7.webp",d:"Next.js deploy"},
{t:"Guide to Stackry",i:"/images/8.webp",d:"Shipping guide"},
{t:"Algorithmic Trading",i:"/images/9.webp",d:"Trading systems"},
{t:"Email Validator",i:"/images/10.webp",d:"HTML CSS JS"},
{t:"Python AttributeError",i:"/images/11.webp",d:"Fix error"},
{t:"Python not found Fix",i:"/images/12.webp",d:"Install python"}
],
[
{t:"Python Install Path",i:"/images/13.webp",d:"Locate python"},
{t:"Random Numbers C",i:"/images/14.webp",d:"rand()"},
{t:"Check Keys JS",i:"/images/15.webp",d:"Object keys"},
{t:"ZeroDivisionError",i:"/images/16.webp",d:"Fix division"},
{t:"React Hooks",i:"/images/17.webp",d:"useState"},
{t:"CSS Grid Layout",i:"/images/18.webp",d:"Grid"},
{t:"Java OOP",i:"/images/18.webp",d:"OOP"},
{t:"Node API",i:"/images/18.webp",d:"REST"}
],
[
{t:"HTML Forms",i:"/images/18.webp",d:"Forms"},
{t:"CSS Flexbox",i:"/images/18.webp",d:"Flexbox"},
{t:"Python Lists",i:"/images/18.webp",d:"Lists"},
{t:"C Pointers",i:"/images/18.webp",d:"Pointers"},
{t:"JS Events",i:"/images/18.webp",d:"Events"},
{t:"Git Basics",i:"/images/18.webp",d:"Git"},
{t:"Linux Commands",i:"/images/18.webp",d:"Terminal"},
{t:"SQL Joins",i:"/images/18.webp",d:"Joins"}
]
];

const grid = document.getElementById("blogGrid");
const pageBtns = document.querySelectorAll(".page");
const nextBtn = document.querySelector(".next");

let currentPage = 0;

function loadPage(index){
  currentPage = index;
  grid.innerHTML = "";

  pagesData[index].forEach(b=>{
    grid.innerHTML += `
      <div class="blog-card">
        <img src="${b.i}">
        <div class="blog-content">
          <h3>${b.t}</h3>
          <p>${b.d}</p>
          <button class="read-more-btn">Read More</button>
        </div>
      </div>
    `;
  });

  // Add event listeners to the newly created buttons
  const readMoreBtns = document.querySelectorAll('.read-more-btn');
  readMoreBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const blog = pagesData[index][i];
      document.getElementById('modalImage').src = blog.i;
      document.getElementById('modalTitle').textContent = blog.t;
      document.getElementById('modalDescription').textContent = blog.d;
      document.getElementById('modalExtraInfo').innerHTML = `
        <p><strong>Author:</strong> CodeWithHarry</p>
        <p><strong>Published:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Tags:</strong> Programming, Tutorial</p>
        <p>This is a comprehensive guide to help you master this topic. Full content would include detailed explanations, code examples, and practical applications.</p>
      `;
      modal.style.display = 'block';
    });
  });

  pageBtns.forEach(btn=>btn.classList.remove("active"));
  if(pageBtns[index]) pageBtns[index].classList.add("active");
}

pageBtns.forEach((btn,i)=>{
  if(i < pagesData.length){
    btn.onclick = () => loadPage(i);
  }
});

nextBtn.onclick = ()=>{
  if(currentPage < pagesData.length - 1){
    loadPage(currentPage + 1);
  } else {
    loadPage(0);
  }
};

loadPage(0);

// SEARCH FUNCTIONALITY
const searchInput = document.getElementById('search-input');
const blogGrid = document.getElementById('blogGrid');

function filterBlogs() {
  const query = searchInput.value.trim().toLowerCase();
  const allCards = blogGrid.querySelectorAll('.blog-card');

  allCards.forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const description = card.querySelector('p')?.textContent.toLowerCase() || '';

    if (title.includes(query) || description.includes(query)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Live search
searchInput.addEventListener('input', filterBlogs);

// Ctrl/Cmd + K focus search
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
  }
});