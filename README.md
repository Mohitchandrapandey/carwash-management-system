# 🚗 Car Wash Management System

A full-stack Car Wash Management System built using **FastAPI**, **React**, and **MySQL**. This application allows customers to register, manage vehicles, book car wash services, and make payments. It also includes an admin panel to manage users, services, bookings, and payments.

---

## ✨ Features

### 👤 User
- User Registration & Login (JWT Authentication)
- Dashboard
- Manage Cars (Add, Update, Delete)
- View Available Services
- Book Car Wash Services
- View Booking History
- Payment Management

### 🛠 Admin
- Admin Dashboard
- Manage Users
- Manage Services (CRUD)
- Manage Bookings
- Manage Payments

---

## 🛠 Tech Stack

### Frontend
- React
- React Router
- Axios
- Bootstrap

### Backend
- FastAPI
- SQLAlchemy
- JWT Authentication
- Pydantic

### Database
- MySQL

---

## 📂 Project Structure

```
carwash/
│
├── app/
│   ├── routers/
│   ├── auth.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── main.py
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── tests/
│
├── requirements.txt
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/Mohitchandrapandey/carwash-management-system.git
```

### Backend

```bash
cd carwash

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 🔐 Authentication

- JWT Authentication
- Protected Routes
- Role-based Access (Admin/User)

---

## 📌 Current Modules

- Authentication
- Dashboard
- Car Management
- Service Management
- Booking Management
- Payment Management
- Admin Panel

---

## 📈 Future Improvements

- Vehicle Images
- Online Payment Gateway
- Email Notifications
- Booking Status Tracking
- Reports & Analytics
- Mobile Responsive UI

---

## 👨‍💻 Author

**Mohit Chandra Pandey**

GitHub:
https://github.com/Mohitchandrapandey

---

⭐ If you like this project, don't forget to star the repository.