# Social Media Post Module (Node.js + TypeScript)

A minimal backend module simulating core post-management functionality for a social media platform.

This project demonstrates:

- Clean Architecture
- JSON file persistence
- Cursor-based pagination
- In-memory caching layer
- Engagement handling (Like, Comment, Share)
- Concurrency awareness
- Scalable design thinking

---

## 🚀 Tech Stack

- Node.js
- TypeScript
- Express.js
- UUID
- File-based storage (JSON)
- In-memory cache (Redis-like abstraction)

---


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository


### 2️⃣ Install Dependencies


### 3️⃣ Run Project


Server will start at:

http://localhost:3000 



---

# 📌 Features

---

## 1️⃣ Post Creation

Create a post with:

- userId (mocked)
- text content
- optional media array
- auto-generated UUID
- timestamp

### Endpoint

### Example Body

```json
{
  "userId": "user1",
  "content": "Hello world",
  "media": ["image1.jpg"]
}
