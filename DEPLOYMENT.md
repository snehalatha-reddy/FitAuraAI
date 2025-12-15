# 🚀 Step-by-Step Deployment Guide for Digital Wellness Assistant

This guide will walk you through deploying your application so it can be accessed from anywhere on the internet.

We will use **Render** for the Backend (free) and **Vercel** for the Frontend (free).

---

## 📋 Prerequisites

1.  **GitHub Account**: You need to have this project uploaded to a GitHub repository.
    *   *If you haven't pushed it yet, do that first.*
2.  **Groq API Key**: Have your `GROQ_API_KEY` ready (from your local `.env` file).

---

## 🛠️ Part 1: Deploying the Backend (Render)

The backend is the "brain" of your app. We will deploy it first so we can get its URL.

1.  **Sign Up / Log In to Render**
    *   Go to [https://render.com/](https://render.com/).
    *   Click "Get Started" and sign in with your **GitHub** account.

2.  **Create a New Web Service**
    *   On the Dashboard, click the **"New +"** button (top right).
    *   Select **"Web Service"**.

3.  **Connect Your Repository**
    *   You should see a list of your GitHub repos.
    *   Find `Digital-Wellness-Assistant` (or whatever you named it) and click **"Connect"**.

4.  **Configure the Service** (Enter these details EXACTLY)
    *   **Name**: `wellness-backend` (Use a unique name, e.g., `wellness-backend-sneha`)
    *   **Region**: Leave as default (e.g., Oregon or Frankfurt).
    *   **Branch**: `main` (or `master`).
    *   **Root Directory**: `backend`  <-- **CRITICAL STEP**: Type `backend` here.
    *   **Runtime**: Select **Python 3**.
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port 10000`

5.  **Choose Instance Type**
    *   Select **"Free"** (0/month).

6.  **Add Environment Variables**
    *   Scroll down to the "Environment Variables" section.
    *   Click **"Add Environment Variable"**.
    *   Add the following (copy from your local `.env`):
        *   **Key**: `GROQ_API_KEY`
        *   **Value**: (Paste your actual Groq API Key, e.g., `gsk_...`)
    *   Click "Add Environment Variable" again:
        *   **Key**: `JWT_SECRET`
        *   **Value**: (Type any random long string, e.g., `supersecretkey123`)

7.  **Deploy**
    *   Click the **"Create Web Service"** button at the bottom.
    *   Render will now start building your app. You will see logs.
    *   **Wait** (it can take 3-5 minutes).
    *   Once it says **"Live"** (green tag), look for your URL carefully in the top left (e.g., `https://wellness-backend-sneha.onrender.com`).
    *   **COPY THIS URL**. You need it for Part 2.

---

## 🎨 Part 2: Deploying the Frontend (Vercel)

The frontend is what users see.

1.  **Sign Up / Log In to Vercel**
    *   Go to [https://vercel.com/](https://vercel.com/).
    *   Sign in with **GitHub**.

2.  **Add New Project**
    *   On the Dashboard, click **"Add New..."** (top right) -> **"Project"**.
    *   Find your repository (`Digital-Wellness-Assistant`) and click **"Import"**.

3.  **Configure Project**
    *   **Framework Preset**: It should auto-detect **"Vite"**. If not, select it.
    *   **Root Directory**:
        *   Click **"Edit"**.
        *   Select the `frontend` folder.
        *   Click **"Continue"**.

4.  **Add Environment Variables**
    *   Click on **"Environment Variables"** to expand the section.
    *   **Key**: `VITE_API_BASE_URL`
    *   **Value**: Paste the **Render Backend URL** you copied in Part 1.
        *   *Important*: **Remove** any trailing slash `/` at the end.
        *   Correct: `https://wellness-backend-sneha.onrender.com`
        *   Incorrect: `https://wellness-backend-sneha.onrender.com/`
    *   Click **"Add"**.

5.  **Deploy**
    *   Click **"Deploy"**.
    *   Vercel will build your site (takes ~1 minute).
    *   When done, you will see a "Congratulations!" screen.

6.  **Visit Your App**
    *   Click on the screenshot or the "Visit" button.
    *   Your app is now live! 🚀

---

## 🔮 Important Note: The Database

Currently, this application uses an **In-Memory Database** (`backend/database.py`).
*   **What this means**: If the Render server restarts (which happens on the Free Tier after 15 minutes of inactivity), **all user accounts and profiles will be deleted**.
*   **For Permanent Storage**: You would need to set up a real MySQL or PostgreSQL database (e.g., on Railway or Neon) and update `backend/database.py` and `backend/main.py` to connect to it.

For now, this deployment is perfect for **demos and testing**.
