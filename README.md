# 🌟 Joshna Jelene — Portfolio Website

A unique, full-stack personal portfolio with a dark aurora aesthetic.

---

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── index.html       ← Main HTML
│   ├── style.css        ← All styles
│   └── script.js        ← Interactions & API calls
└── backend/
    ├── server.js        ← Express server (entry point)
    ├── .env.example     ← Copy to .env and fill in
    ├── package.json
    ├── models/
    │   ├── Contact.js   ← MongoDB contact schema
    │   └── Rating.js    ← MongoDB rating schema
    └── routes/
        ├── contact.js   ← POST /api/contact
        └── rating.js    ← POST/GET /api/rating
```

---

## 🚀 Local Setup

### Step 1 — Install dependencies
```bash
cd backend
npm install
```

### Step 2 — Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI, Gmail credentials, etc.
```

### Step 3 — Run
```bash
npm run dev       # development (with nodemon)
# OR
npm start         # production
```

Open **http://localhost:5000** — the backend serves the frontend automatically.

---

## 🌐 Deployment on Render (Free)

1. Push this folder to a GitHub repo
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables (from your `.env`)
6. Deploy — your site will be live at `https://your-app.onrender.com`

---

## 🌐 Deployment on Vercel (Alternative)

1. Install Vercel CLI: `npm i -g vercel`
2. From the `backend` folder: `vercel`
3. Add env variables in Vercel dashboard

---

## 📧 Email Setup (Gmail)

1. Go to **myaccount.google.com → Security → 2-Step Verification** (enable it)
2. Then **App Passwords** → generate a 16-character password
3. Set in `.env`:
   ```
   EMAIL_USER=yourname@gmail.com
   EMAIL_PASS=xxxx xxxx xxxx xxxx
   ```

---

## 🗄️ MongoDB Setup (Free)

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create Free Cluster
2. Get your connection string → paste into `.env` as `MONGO_URI`

---

## ✨ Features

- Unique dark aurora design with cursor glow effect
- Animated orbiting skill badges
- Scroll-reveal animations
- Animated skill progress bars
- Star rating system (saved to DB)
- Contact form (saves to DB + sends email)
- Mobile responsive
- Rate limiting & input validation
- Production-ready Express server

---

## 🛠️ Tech Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | HTML5, CSS3, Vanilla JS       |
| Backend  | Node.js, Express.js           |
| Database | MongoDB + Mongoose            |
| Email    | Nodemailer (Gmail)            |
| Deploy   | Render / Vercel / Railway     |
