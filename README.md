# hell0
Group 22 Project
hell0 (FoodTrack)
A small static frontend prototype of a food delivery platform (FoodTrack) demonstrating role-specific pages for Customer, Restaurant, Rider, and Admin. This project uses plain HTML, JavaScript and browser localStorage for state — no backend required. Ideal as a demo, classroom example, or quick prototype.

Features
Role-based UI pages:
index.html — role selection & login screen
customer-refined.html — customer portal (available restaurants, cart, order history)
restaurant-refined.html — restaurant portal (menu management, orders)
rider-refined.html — rider portal (deliveries, availability)
admin-refined.html — admin dashboard (users, orders, system health)
Local data persistence via localStorage (key: foodtrack_data_v2) using storage.js
Utility functions (HTML escaping, toast notifications, star rendering) in utils.js
No build tools or dependencies — pure static site
Repository structure
index.html
customer-refined.html
restaurant-refined.html
rider-refined.html
admin-refined.html
storage.js
utils.js
README.md
Requirements
A modern web browser (Chrome, Firefox, Edge, Safari)
No Node.js or other runtime required for basic usage
Quick start — two ways to run
Option A — Open files directly (fastest)
Clone the repository or download the ZIP:
git clone https://github.com/<your-username>/hell0.git
or download and extract the ZIP from GitHub
Open the desired page in your browser, e.g. double-click index.html.
Note: Some browsers or OS setups may impose restrictions when running scripts or localStorage via file://. If you encounter issues, use Option B.
Option B — Run a local static server (recommended)
Serving files over HTTP avoids quirks and permissions limits with the file:// protocol.

Using Python 3 (no install needed if Python is already on your machine):

Open a terminal in the project folder.
Run:
python -m http.server 8000
Open http://localhost:8000 in your browser and navigate to index.html.
Using Node.js + http-server:

Install http-server globally (if not installed):
npm install -g http-server
From the project folder run:
http-server -p 8000
Open http://localhost:8000 in your browser.
Using VS Code Live Server:

Open the project folder in VS Code.
Install and enable the Live Server extension.
Open index.html and click "Go Live".
Browser opens at a local development URL.
First-time use
On first load the app will create an initial state in localStorage under the key foodtrack_data_v2. That state includes users (an admin account is pre-created: id 001, password 001), orders, reviews, and an empty cart structure.
If localStorage data becomes invalid, the code resets it to the default initial state.
How it works (brief)
storage.js exposes convenience functions: getState(), setState(), getUsers(), setCart(), etc. It serializes the app state to localStorage so pages can persist and share data on the same machine/browser.
utils.js provides small UI helpers: escapeHtml, toast, and renderStars.
Recommended workflow examples
To demo the app: open index.html, choose a role and login to explore the corresponding portal.
As a restaurant: open restaurant-refined.html → Menu Management → Add New Dish to create sample dishes stored in localStorage.
As a rider: open rider-refined.html to view dashboard and available jobs (prototype UI).
As an admin: open admin-refined.html to see system overview (demo data from localStorage).
Troubleshooting
If the UI doesn't update after changing localStorage, refresh the page.
To reset all demo data: open browser dev tools → Application (or Storage) → Local Storage → remove the foodtrack_data_v2 key and reload.
If pages seem blocked when opened directly (file://), run a local server as described above.
Security & limitations
This is a static frontend prototype only — no authentication security, no backend, and no real persistence across devices.
Do not use for production. Always add server-side authentication and a proper database for any real app.
Suggestions for extension
Add a backend API (Node/Express + database) for multi-user persistence.
Implement proper authentication and password hashing.
Add image upload support for dishes (instead of URL only).
Improve UI styling and mobile responsiveness.


Contribution
Contributions, issues and PRs are welcome. Please include a short description of changes and a screenshot when relevant.
