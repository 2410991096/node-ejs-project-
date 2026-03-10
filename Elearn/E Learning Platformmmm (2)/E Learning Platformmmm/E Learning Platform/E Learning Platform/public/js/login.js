// Notification function
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    font-weight: 500;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    ${type === 'success' ? 'background: #10b981; color: white;' : 'background: #ef4444; color: white;'}
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Login form handling
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = loginForm.querySelector('input[name="username"]').value.trim();
    const password = loginForm.querySelector('input[name="password"]').value;
    
    // Validation
    if (!username) {
      showNotification('Please enter your username', 'error');
      return;
    }
    
    if (!password) {
      showNotification('Please enter your password', 'error');
      return;
    }
    
    if (password.length < 6) {
      showNotification('Check again - Password must be at least 6 characters', 'error');
      return;
    }
    
    // Send login request to backend using POST
    try {
      const response = await fetch('/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      
      const result = await response.json();
      
      if (result.success) {
        showNotification(`Welcome back, ${username}! Logged in successfully.`, 'success');
        // Redirect after 1.5 seconds
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        showNotification(result.message || 'Login failed. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('An error occurred during login. Please try again.', 'error');
    }
  });
}

// Navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href !== '#') {
      window.location.href = href;
    }
  });
});

// Login button in navbar
document.querySelectorAll('.btn-outline').forEach((btn) => {
  if (btn.textContent === 'Login') {
    btn.addEventListener('click', () => {
      window.location.href = '../html/login.html';
    });
  } else if (btn.textContent === 'Signup') {
    btn.addEventListener('click', () => {
      window.location.href = '../html/signup.html';
    });
  }
});

// Search functionality
const searchInput = document.querySelector('.search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    console.log('Search query:', query);
  });
}

// ===== THEME TOGGLE =====
const themeBtn = document.querySelector('.theme');

function updateThemeIcon() {
  if (!themeBtn) return;
  themeBtn.textContent = document.documentElement.classList.contains('light') ? '☀️' : '🌙';
}

// Apply saved preference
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
