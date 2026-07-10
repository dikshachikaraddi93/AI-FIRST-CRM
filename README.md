# 🏥 AI First CRM – HCP Interaction Management System

An AI-powered Customer Relationship Management (CRM) application designed for managing Healthcare Professional (HCP) interactions. The platform enables pharmaceutical representatives and healthcare organizations to efficiently log interactions, analyze engagement trends, and leverage AI for intelligent assistance.

---

## 🚀 Project Overview

The AI First CRM – HCP Module streamlines the process of recording and managing doctor interactions while providing AI-powered insights through a conversational assistant. The application features an intuitive dashboard, analytics, and complete CRUD functionality with a modern responsive interface.

---

## ✨ Key Features

### 📋 Interaction Management
- Create new HCP interactions
- View complete interaction history
- Update existing interaction records
- Delete interactions
- Search doctors by name
- Filter interactions by type
- Export interaction history to CSV

### 🤖 AI Assistant
- AI-powered chatbot for CRM assistance
- Built using **LangGraph** and **Groq LLM**
- FastAPI backend integration
- Context-aware responses

### 📊 Analytics Dashboard
- Total Doctors
- Total Interactions
- Positive Sentiment Count
- Meeting Count
- Sentiment Analysis Pie Chart
- Interaction Type Bar Chart

### 🎨 Modern UI
- Material UI Design
- Responsive Dashboard
- Professional CRM Layout
- Interactive Cards
- Search & Filter Toolbar

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Material UI (MUI)
- Axios
- Recharts

## Backend

- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- LangGraph
- Groq API

---

# 🏗 System Architecture

```
                React + Material UI
                       │
                    Axios API
                       │
                  FastAPI Backend
          ┌────────────┴────────────┐
          │                         │
      SQLite Database        LangGraph Agent
                                      │
                                   Groq LLM
```

---

# 📂 Project Structure

```
AI-FIRST-CRM
│
├── backend
│   ├── app
│   │   ├── agent
│   │   ├── database
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── config.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── crm.db
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── redux
│   │   └── assets
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/dikshachikaraddi93/AI-FIRST-CRM.git
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 📊 Dashboard Features

- Dashboard Summary Cards
- AI Chat Assistant
- Interaction Logging
- Search & Filter
- Export CSV
- Responsive Charts
- Edit/Delete Interactions
- Modern Material UI Interface

---

# 🔒 Future Enhancements

- Authentication & Authorization
- Role-Based Access Control
- Doctor Profile Management
- AI Meeting Summary Generation
- Email & Calendar Integration
- PDF Report Export
- Cloud Database Support
- Deployment on AWS/Azure

---

# 📷 Screenshots

> Add screenshots of:
- Dashboard
- AI Assistant
- Analytics
- Interaction History

---

# 👩‍💻 Author

**Diksha Chikaraddi**

- GitHub: https://github.com/dikshachikaraddi93
- LinkedIn: *(Add your LinkedIn profile here)*

---

# 📄 License

This project is developed for educational and demonstration purposes.