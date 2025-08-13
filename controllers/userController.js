const db = require('../database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const JWT_SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  const { username, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.query('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
    [username, email, hashed, role || 'user'], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'User registered.' });
    });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err || results.length === 0) return res.status(401).json({ error: 'Invalid credentials.' });
    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Wrong password.' });
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  });
};

exports.getMe = (req, res) => {
  db.query('SELECT id, username, email, role, avatar FROM users WHERE id = ?', [req.user.id], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ error: 'User not found.' });
    res.json(results[0]);
  });
};

exports.updateProfile = (req, res) => {
  const { username, email } = req.body;
  db.query('UPDATE users SET username = ?, email = ? WHERE id = ?', [username, email, req.user.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Profile updated.' });
  });
};

exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  db.query('SELECT password FROM users WHERE id = ?', [req.user.id], async (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ error: 'User not found.' });
    const match = await bcrypt.compare(oldPassword, results[0].password);
    if (!match) return res.status(401).json({ error: 'Incorrect old password.' });
    const hashed = await bcrypt.hash(newPassword, 10);
    db.query('UPDATE users SET password = ? WHERE id = ?', [hashed, req.user.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Password changed.' });
    });
  });
};

exports.deleteUser = (req, res) => {
  db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User deleted.' });
  });
};

exports.sendResetCode = (req, res) => {
  const { email } = req.body;
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  db.query('UPDATE users SET reset_code = ? WHERE email = ?', [code, email], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Code',
      text: `Your reset code is: ${code}`
    };

    transporter.sendMail(mailOptions, (error) => {
      if (error) return res.status(500).json({ error: 'Failed to send email.' });
      res.json({ message: 'Reset code sent.' });
    });
  });
};

exports.uploadAvatar = (req, res) => {
  const filename = req.file.filename;
  db.query('UPDATE users SET avatar = ? WHERE id = ?', [filename, req.user.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Avatar uploaded.', filename });
  });
};
