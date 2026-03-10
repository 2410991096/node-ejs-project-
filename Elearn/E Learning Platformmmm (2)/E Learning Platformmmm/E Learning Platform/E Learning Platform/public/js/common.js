document.addEventListener('DOMContentLoaded', function () {
  // Attach navigation handlers for login/signup buttons
  try {
    document.querySelectorAll('.login').forEach(function (el) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        window.location.href = '/html/login.html';
      });
    });

    document.querySelectorAll('.signup').forEach(function (el) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        window.location.href = '/html/signup.html';
      });
    });
  } catch (e) {
    // silently ignore in older browsers
  }
});
