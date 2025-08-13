# Contact Form Project

A responsive **Contact Form** built with **HTML, CSS, JavaScript**, and **Node.js** backend, using **MySQL** as the database and **Google reCAPTCHA v2** for spam protection.

---

## **Features**

- Responsive design with **animated gradient background**.
- Client-side validation for **Name, Email, and Message**.
- Server-side validation and reCAPTCHA verification.
- Prevents duplicate submissions in the database.
- User-friendly **success/error messages** with animations.

---

## **Technologies**

- Frontend: HTML, CSS, JS
- Backend: Node.js, Express
- Database: MySQL
- Spam protection: Google reCAPTCHA v2
- Additional: dotenv, cors, mysql2

---

## 📂 Project Structure
contact-form-pro/
│── backend/
│   │── server.js        # Node.js server
│   │── .env             # environment variables
│   │── package.json
│   │── package-lock.json
│
│── frontend/
│   │── index.html       # Form markup
│   │── style.css        # Styles + animations
│   │── script.js        # Validation + reCAPTCHA integration
│
│── README.md            # Documentation

## **Setup Instructions**

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd contact-form-pro

2. Backend setup

cd backend
npm install


Create .env file in /backend:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=contact_form_db
RECAPTCHA_SECRET=your_recaptcha_secret_key

3. Database setup
.Login to MySQL and run:

sql

CREATE DATABASE IF NOT EXISTS contact_form_db;
USE contact_form_db;

CREATE TABLE IF NOT EXISTS contact_form (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

4. Start backend
node server.js

You should see:
🚀 Server running on port 5000
✅ MySQL connected

5. Frontend setup
.Open /frontend/index.html in VS Code.

.Ensure the reCAPTCHA site key is added:
<script src="https://www.google.com/recaptcha/api.js?render=YOUR_SITE_KEY"></script>


.Serve with Live Server (recommended for localhost):
Right-click index.html → Open with Live Server