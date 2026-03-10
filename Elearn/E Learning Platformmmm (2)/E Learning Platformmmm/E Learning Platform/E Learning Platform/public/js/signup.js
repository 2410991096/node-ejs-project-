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

// Validation functions
function validatePassword(password) {
  // At least 6 characters
  if (password.length < 6) {
    return { valid: false, message: 'Check again - Password must be at least 6 characters' };
  }
  // At least one number
  if (!/\d/.test(password)) {
    return { valid: false, message: 'Check again - Password must contain at least one number' };
  }
  // At least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Check again - Password must contain at least one uppercase letter' };
  }
  return { valid: true, message: '' };
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhoneNumber(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
}

function validateEmailOrPhone(value) {
  return validateEmail(value) || validatePhoneNumber(value);
}

// Signup form handling
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = signupForm.querySelector('input[name="username"]').value.trim();
    const emailOrPhone = signupForm.querySelector('input[name="emailOrPhone"]').value.trim();
    const password = signupForm.querySelector('input[name="password"]').value;
    
    // Validation
    if (!username) {
      showNotification('Please enter a username', 'error');
      return;
    }
    
    if (username.length < 3) {
      showNotification('Check again - Username must be at least 3 characters', 'error');
      return;
    }
    
    if (!emailOrPhone) {
      showNotification('Please enter an email or phone number', 'error');
      return;
    }
    
    if (!validateEmailOrPhone(emailOrPhone)) {
      showNotification('Check again - Please enter a valid email or 10-digit phone number', 'error');
      return;
    }
    
    if (!password) {
      showNotification('Please enter a password', 'error');
      return;
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      showNotification(passwordValidation.message, 'error');
      return;
    }
    
    // Send signup request to backend
    try {
      const response = await fetch('/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, emailOrPhone, password })
      });
      
      const result = await response.json();
      
      if (result.success) {
        showNotification(`Account created successfully for ${username}! Welcome aboard.`, 'success');
        // Redirect after 1.5 seconds
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        showNotification(result.message || 'Signup failed. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Signup error:', error);
      showNotification('An error occurred during signup. Please try again.', 'error');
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

// Auth buttons in navbar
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
