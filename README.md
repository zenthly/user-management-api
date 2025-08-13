# 🧑‍💻 User Management API

A full-stack user management system built with **Node.js**, **Express**, and **MySQL**. It includes user registration, login, authentication, profile management, admin dashboard, avatar upload, and password reset via email.

---

## 🚀 Features

- ✅ User registration & login
- 🔐 JWT-based authentication
- 👤 Profile update & password change
- 🖼️ Avatar upload (with Multer)
- 📧 Password reset via email (Nodemailer)
- 👑 Admin panel with:
  - User list
  - Search bar
  - Export to CSV
  - Role statistics (Chart.js)
  - Multi-language support (EN/RW)
  - Toast notifications (Toastify.js)

---

## 🛠 Technologies Used

| Backend | Frontend | Tools |
|--------|----------|-------|
| Node.js | HTML/CSS/JS | JWT |
| Express.js | Chart.js | Multer |
| MySQL | Toastify.js | Nodemailer |
| bcrypt | Responsive CSS | dotenv |

---

## 📁 Project Structure

user-management-api/
├── controllers/
│   └── userController.js
├── middlewares/
│   └── auth.js
├── routes/
│   └── users.js
├── public/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── style.css
│   └── dashboard.css
├── uploads/
├── database.js
├── server.js
├── .env
├── package.json

---

## ⚙️ Setup Instructions

1. **Clone the repo**  
   `git clone https://github.com/zenthly/user-management-api.git`

2. **Install dependencies**  
   `npm install`

3. **Create `.env` file**

```env
PORT=3000
JWT_SECRET=your_jwt_secret
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=yourgmailpassword
