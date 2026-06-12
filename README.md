# ACM NMIMS Indore Student Chapter Portal

Welcome to the official web portal for the **Association for Computing Machinery (ACM) Student Chapter at NMIMS Indore**. This website serves as the digital hub for student developers, tech enthusiasts, and chapter members to access resources, track milestones, explore student projects, view upcoming events, and manage chapter registrations.

The portal is designed with a modern high-tech aesthetic, optimized for performance, and built with a flexible architecture that supports both full-stack Node.js hosting and zero-config static hosting.

---

## ✨ Features & Pages

The portal consists of several key modules:

1.  **Home Dashboard (`index.html`):** The main landing page providing quick links and summary widgets for all main sections of the website.
2.  **About Us (`about.html`):** Detailed information about the ACM Global Society, the ACM-W (Women in Computing) initiative, our local chapter's mission, values, and core goals.
3.  **Events Archive (`events.html`):** A filterable directory of past and upcoming events, workshops, guest lectures, and coding competitions.
4.  **Gallery (`gallery.html`):** An image gallery showcasing photos and highlights from previous events and campus summits.
5.  **Journey Timeline (`journey.html`):** A chronological timeline showing the growth, milestones, and major events of the chapter.
6.  **Team Directory (`team.html`):** An organization chart showcasing the faculty sponsors, core committee members, and specific department teams (Technical, Editorial, Web Dev, Public Relations, etc.).
7.  **Projects Showcase (`projects.html`):** A directory of student-built software, systems, and open-source contributions.
8.  **Resource Hub (`resources.html`):** A library of learning tracks, study templates, research resources, blogs, and starter kits.
9.  **Achievements Board (`achievements.html`):** A showcase of chapter records, national/international awards, student recognitions, and community metrics.
10. **Membership Portal (`membership.html`):** Information on member perks, benefits, and an interactive registration form.
11. **Contact Us (`contact.html`):** An interactive contact form along with social media channels and campus location details.
12. **Admin Console (`admin.html`):** A password-protected console where chapter administrators can view live membership requests, manage user queries, and update general website content dynamically.

---

## 🎨 Theme & User Interface

The website utilizes a modern, sleek sci-fi theme tailored to the computer science community:
*   **Colors:** Cyber-dark base background, contrasted with premium ACM Crimson (`#c8181a`), deep maroon (`#7a0000`), and clean white borders.
*   **Typography:** High-tech Google Fonts integration including **Orbitron** (for titles/headers), **Rajdhani** (for technical details), and **Oswald** (for structural headers).
*   **Interactions:** Custom card hovers, smooth page transitions, and dynamic particle backgrounds designed to provide a highly premium feel.
*   **Responsiveness:** Designed with mobile-first CSS Flexbox/Grid structures to ensure look and usability across phones, tablets, and desktops.

---

## 💻 Technical Architecture & Setup

The website is lightweight and runs with **zero external NPM package dependencies**. It is built on a standard vanilla frontend backed by a native Node.js HTTP server.

### Running Locally

To run the full-stack version of the site locally:

1. Make sure you have **Node.js** installed on your system.
2. Run the server script:
   ```bash
   node server.js
   ```
3. Open your browser and navigate to:
   * **`http://localhost:4173`**

---

## 🗄 Storage & API Architecture

The portal has a hybrid storage engine to ensure it remains functional in any hosting environment:

### 1. Centralized JSON Storage (Backend Active)
When the website is run via `node server.js`, all actions are handled by API endpoints in `server.js` and persisted locally in the `data/` folder:
*   **Membership & Contact Forms** post data to `/api/membership` and `/api/contact` which are appended to `data/submissions.json`.
*   **Admin Dashboard** updates the website content by writing configurations dynamically to `data/content.json`.

#### Developer API Reference:
*   `GET /api/content` — Fetches dynamic website details.
*   `POST /api/content` — Updates website content parameters.
*   `GET /api/submissions` — Returns contact entries and membership applications.
*   `POST /api/submissions/clear` — Clears all submission records.

### 2. Browser LocalStorage (Fallback Mode)
If the backend server is offline (e.g. when hosted as a purely static site on GitHub Pages):
*   The frontend automatically detects the absence of the server APIs.
*   Form submissions and local data modifications are safely redirected to the user's browser **`localStorage`**.
*   This prevents server-connection errors and ensures that the form logic and interface remain interactive for user evaluation.

---

## 🌐 How to Deploy the Website

### Option 1: Static Hosting (Free & Recommended for Demos)
*   **Platforms:** Vercel, Netlify, or GitHub Pages.
*   **Deployment:** Simply upload/push the `website/` directory.
*   **Behavior:** Forms and admin settings will operate inside the client browser's local storage.

### Option 2: Full-Stack Server Hosting (For Production Chapter Use)
*   **Platforms:** Render, Railway, Fly.io, or VPS (AWS/DigitalOcean).
*   **Deployment:** Link your repository and start the server using `node server.js`.
*   **Important Requirement:** Because cloud service containers are ephemeral, you must mount a **Persistent Volume/Disk** pointing to the `/data` folder. This ensures registrations and content updates are saved permanently across server restarts.
