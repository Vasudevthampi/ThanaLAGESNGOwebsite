# Thanal Landscapes (തണൽ) — Website & Architectural Living Sanctuaries

A responsive website for **Thanal Landscapes**, redesigned with an editorial,
nature-inspired visual system while retaining the existing company information,
services, projects, testimonials, contact details, and interactive features.

The homepage brings together the company introduction, six service disciplines,
Thanal's ecological philosophy, project showcases and galleries, client
partnerships, before-and-after comparison, testimonials, and consultation
booking. The experience also includes the featured-project carousel, project
blueprint gallery, multi-step Garden Planner, Garden Assistant, WhatsApp
consultation form, and browser-persistent logo/hero/project photo uploads. The
palette pairs forest green and sage with warm ivory and terracotta.

---

## 🚀 Quickstart: Running in Visual Studio Code

### 1. Prerequisites
- **Node.js** (v20.19 or newer). Download from [nodejs.org](https://nodejs.org).
- **Visual Studio Code**. Download from [code.visualstudio.com](https://code.visualstudio.com).

### 2. Open Project in VS Code
1. Clone or download this project repository.
2. Open VS Code, click **File > Open Folder...**, and select this project directory.
3. Open the integrated terminal in VS Code:
   - Shortcut: `Ctrl + \`` (Windows/Linux) or `Cmd + \`` (macOS)
   - Or click menu: **Terminal > New Terminal**

### 3. Install Dependencies & Run
In the VS Code terminal:

**On Windows (PowerShell - default in VS Code on Windows):**
Create a local environment file and add your Gemini API key to it. Keep the key
private; the server reads it and it is never sent as a frontend environment
variable.
```powershell
Copy-Item .env.example .env
notepad .env
npm install
npm run dev
```

**On macOS / Linux / Git Bash / Command Prompt:**
```bash
cp .env.example .env
# Add GEMINI_API_KEY to .env before starting the app.
npm install
npm run dev
```

The Node server starts the Vite development app and server-side AI endpoints:
```text
Thanal Landscapes development listening on port 3000
```
Press `Ctrl + click` (or `Cmd + click` on macOS) on `http://localhost:3000/` or open it in your browser.

The garden assistant sends a Gemini request when a visitor asks a question and
requires a valid `GEMINI_API_KEY`; configure it in `.env` locally and in your
host's secret manager in production. Never put it in a `VITE_` variable or
browser code. The Garden Planner collects project details and passes them to the consultation
form. Thanal confirms project scope and pricing after reviewing the site.

---

## 📸 Adding Your Company Photos & Logo

You have **two easy ways** to add the company's photos and official logo:

### Option A: In the Live Website (Zero Code)
1. Open the website.
2. Click **"Manage photos & logo"** in the footer.
3. Upload your official Thanal logo (PNG/SVG/WebP) and project photography.
4. The site updates instantly and persists in your browser!

### Option B: Permanent File Replacement in VS Code
Place your media files directly in the `/public` folder:
- **Company Logo**: `/public/images/logo.png` (or `/public/images/logo.svg`)
- **Main Hero Banner**: `/public/images/hero.jpg` (16:9 ratio recommended)
- **Project Showcase Photos**: `/public/images/projects/villa1.jpg`, etc.

Any file placed inside `/public` is automatically served at the root URL (e.g. `/images/logo.png`) without requiring any build step or code modifications.

---

## 🌐 Steps to Deploy Live to Production

### Deploy to Vercel and share a link

1. Push the project to a GitHub repository. Do not commit `.env` or share API
   keys.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Use `npm run build` as the build command and `dist` as the output directory.
   Vercel detects the `api/` directory for the Garden Assistant endpoint.
4. In Vercel project settings, add `GROQ_API_KEY` or `GEMINI_API_KEY` as an
   environment variable. Store it as a secret; never use a `VITE_` variable or
   put it in frontend code.
5. Deploy the project and share the generated `*.vercel.app` URL with your
   client. Future pushes to GitHub will trigger deployments automatically.

If the provider key is not configured, the website and quotation form still
work, but the Garden Assistant will be unavailable.

### Option 3: Push to GitHub
1. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "Thanal Landscapes Website"
   ```
2. Create a repository on [github.com](https://github.com) and push:
   ```bash
   git remote add origin https://github.com/<your-username>/thanal-landscapes.git
   git branch -M main
   git push -u origin main
   ```
3. Import the GitHub repository into Vercel for automatic deployments on every future commit.

---

## 🛠️ Project Structure
```text
├── index.html
├── package.json
├── server/
│   └── index.js                # Node server, Vite development middleware, and private Gemini endpoints
├── public/
│   └── images/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── LandscapeStudio.tsx # Garden planner and quotation handoff
│   │   └── GardenAssistant.tsx # Gemini-powered garden help chat
│   └── utils/
│       └── brandMedia.ts
```

---

## 🌿 The Thanal Ethos
*“തണൽ” (Thanal)* represents the restorative shelter and living canopy of nature. This website is built with clean architectural aesthetics, zero artificial clutter, accessible semantic HTML, and responsive mobile perfection.
