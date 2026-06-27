Personal Knowledge Base / Notes API

A production-ready REST API built with Node.js, Express, and MongoDB — designed as a backend for a "Second Brain" or Notion-style note-taking application.

## 👥 Group 1 Members
- Precious Nneoma Eke *(Group Leader)*
- Gideon Ogah Iliya
- Olukayode Akanni
- Vincent Ebube Onuegbunam

---

## 🚀 Live URL
🔗 **https://notesapi-sgpv.onrender.com**

---

## 🛠️ Tech Stack
- **Runtime:** Node.js + Express
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Config:** dotenv
- **Validation:** Joi
- **Hosting:** Render.com

---

## 📁 Project Structure
```
notes-api/
├── config/
│   └── db.js
├── controllers/
│   └── noteController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Note.js
├── routes/
│   └── noteRoutes.js
├── .env
├── .gitignore
├── server.js
└── package.json
```

---

## ⚙️ Local Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/preciousdeve/notesAPI.git
cd notesAPI
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create a `.env` file in the root folder
```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

### 4. Run the development server
```bash
npm run dev
```

Server will start at `http://localhost:5000`

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Get all notes (supports pagination, sorting, search) |
| GET | `/api/notes/:id` | Get a single note by ID |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

---

## 📄 Data Model

```json
{
  "title": "String (required)",
  "content": "String (required)",
  "category": "String (optional)",
  "tags": ["Array of Strings (optional)"],
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

---

## 🔍 Advanced Query Features

### ➕ Create a Note
**POST** `https://notesapi-sgpv.onrender.com/api/notes`
```json
{
  "title": "Meeting Notes",
  "content": "Discuss project timeline and deliverables",
  "category": "Work",
  "tags": ["meeting", "project"]
}
```

### 📄 Pagination
Retrieve page 2 with 5 notes per page:
```
GET https://notesapi-sgpv.onrender.com/api/notes?page=2&limit=5
```

### 🔃 Sorting
Get newest notes first:
```
GET https://notesapi-sgpv.onrender.com/api/notes?sort=-createdAt
```
Get oldest notes first:
```
GET https://notesapi-sgpv.onrender.com/api/notes?sort=createdAt
```

### 🔎 Search
Search notes by keyword in title or content:
```
GET https://notesapi-sgpv.onrender.com/api/notes?search=meeting
```
```
GET https://notesapi-sgpv.onrender.com/api/notes?q=project
```

### 🗂️ Filter by Category
```
GET https://notesapi-sgpv.onrender.com/api/notes?category=Work
```

### 🔗 Combined Query
Paginate + sort + search together:
```
GET https://notesapi-sgpv.onrender.com/api/notes?page=1&limit=10&sort=-createdAt&search=meeting
```

---

## ✅ HTTP Status Codes Used

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 404 | Not Found |
| 500 | Server Error |

---

## 🔗 Links
- **GitHub:** https://github.com/preciousdeve/notesAPI
- **Live API:** https://notesapi-sgpv.onrender.com
-