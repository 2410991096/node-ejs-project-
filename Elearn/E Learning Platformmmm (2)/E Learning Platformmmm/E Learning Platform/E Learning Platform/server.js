const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================
// File Paths
// ============================

const messagesPath = path.join(__dirname, 'messages.json');
const usersPath = path.join(__dirname, 'users.json');

// ============================
// Helper Functions
// ============================

function readJsonFileSync(filePath) {
  try {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, 'utf8');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function writeJsonFileSync(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    return false;
  }
}

// Ensure files exist
if (!fs.existsSync(messagesPath)) writeJsonFileSync(messagesPath, []);
if (!fs.existsSync(usersPath)) writeJsonFileSync(usersPath, []);

// ============================
// PAGE ROUTES (IMPORTANT: FIRST)
// ============================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'home1.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'login.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'signup.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'contact.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'blog.html'));
});

app.get('/tutorials', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'tut.html'));
});

app.get('/courses', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'course.html'));
});
app.get('/notes', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'notes.html'));
});
app.get((res, req) => {
  res.header('Content-Type', 'html');
  res.status(404).send('<h1>Page not found - 404</h1>');
});

// ============================
// AUTH ROUTES
// ============================

// Signup
app.post('/signup', (req, res) => {
  let { username, emailOrPhone, password } = req.body;

  username = typeof username === 'string' ? username.trim() : '';
  emailOrPhone = typeof emailOrPhone === 'string' ? emailOrPhone.trim() : '';
  password = typeof password === 'string' ? password : '';

  if (!username || !emailOrPhone || !password) {
    return res.json({ success: false, message: 'Missing required fields' });
  }

  const users = readJsonFileSync(usersPath);

  if (users.some(u => u.username === username)) {
    return res.json({ success: false, message: 'Username already exists' });
  }

  if (users.some(u => u.emailOrPhone === emailOrPhone)) {
    return res.json({ success: false, message: 'Email or phone already registered' });
  }

  const newUser = {
    username,
    emailOrPhone,
    password, // ⚠️ Hash in production
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  writeJsonFileSync(usersPath, users);

  const { password: _p, ...safeUser } = newUser;

  res.json({ success: true, message: 'Account created successfully', user: safeUser });
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: 'Missing required fields' });
  }

  const users = readJsonFileSync(usersPath);

  const user = users.find(u =>
    (u.username === username || u.emailOrPhone === username) &&
    u.password === password
  );

  if (!user) {
    return res.json({ success: false, message: 'Invalid credentials' });
  }

  const { password: _p, ...safeUser } = user;

  res.json({ success: true, message: 'Login successful', user: safeUser });
});

// ============================
// CONTACT ROUTE
// ============================

app.post('/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.json({ success: false, message: 'Missing required fields' });
  }

  const data = readJsonFileSync(messagesPath);

  data.push({
    name,
    email,
    phone,
    subject,
    message,
    date: new Date().toISOString()
  });

  writeJsonFileSync(messagesPath, data);

  res.json({ success: true, message: 'Message sent successfully' });
});

// ============================
// STATIC FILES (AFTER ROUTES)
// ============================

app.use(express.static(path.join(__dirname, 'public')));

// ============================
// 404 (LAST)
// ============================

app.use((req, res) => {
  res.status(404).send('Page not found');
});

// ============================
// START SERVER
// ============================

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});