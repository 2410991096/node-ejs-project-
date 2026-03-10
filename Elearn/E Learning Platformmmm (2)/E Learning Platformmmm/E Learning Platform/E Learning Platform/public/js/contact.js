document.getElementById("contact-form").addEventListener("submit", async e => {
  e.preventDefault();

  const form = e.target;
  const data = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim()
  };

  if (!data.name || !data.email || !data.message) {
    alert('Please fill in Name, Email, and Message fields');
    return;
  }

  try {
    const resp = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await resp.json();
    if (result.success) {
      alert('Message sent! We will get back to you soon.');
      form.reset();
    } else {
      alert(result.message || 'Failed to send message');
    }
  } catch (err) {
    console.error(err);
    alert('An error occurred while sending message');
  }
});

// theme toggle setup (copied from home1.js/notes.js)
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
