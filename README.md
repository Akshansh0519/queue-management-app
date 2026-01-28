# 🚦 Queue Management Application

A modern, minimal, and responsive **Queue Management System** built with **React** and **Tailwind CSS**.  
Designed to manage customer flow efficiently with clear status transitions and a polished UI.

---

## ✨ Features

- ➕ Add customers to a live queue
- 🔄 Progress customer status:
  - **Waiting → Ongoing → Completed**
- 🗑 Remove customers at any stage
- 📊 Real-time queue statistics
- 🎨 Clean, dark-themed, production-ready UI
- 📱 Fully responsive (desktop & mobile)

---

## 🛠 Tech Stack

- **React** (Functional Components + Hooks)
- **Tailwind CSS** (utility-first styling)
- **React Icons**
- **Vite** (or CRA, depending on setup)

---


---

## ⚙️ How It Works

1. Enter a **customer name**
2. Select a **service type**
3. Click **Add Customer**
4. Customers appear in the queue with a default status of **Waiting**
5. Status transitions:
   - `Waiting` → `Ongoing`
   - `Ongoing` → `Completed`
6. Completed or unwanted entries can be removed anytime

All state management is handled locally using React’s `useState`.

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Akshansh0519/queue-management-app.git
cd queue-management-app
npm install
npm run dev
Open http://localhost:XXXX in your browser.
```


## Use Cases

Service centers
Banks & offices
Clinics & hospitals
Help desks
Learning/demo projects for React state management


### Possible Enhancements

Persistent storage (LocalStorage / Backend)
Authentication & role-based access
Drag-and-drop queue ordering
Analytics dashboard
Light/Dark mode toggle
REST API / Firebase integration

## License
This project is open-source and available under the MIT License.

### 👤 Author

Built with ❤️ using React & Tailwind CSS.
Feel free to fork, improve, and use it in your own projects.
⭐ If you like this project, consider giving it a star!
