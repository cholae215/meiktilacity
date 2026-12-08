# Meiktila City Explorer — Website Development Blueprint

**Project Name:** Meiktila City Explorer  
**Author:** Cho Lae Lae Yin  
**Domain:** Tourism Information & Interactive Location Finder (Meiktila, Mandalay Region, Myanmar)  

---

## 1. Project Overview

**Meiktila City Explorer** is a responsive tourism web application built to showcase the lakes, pagodas, historical landmarks, local culture, and hospitality services of Meiktila.

### Core User Roles
1. **Public Visitors & Travelers:** Search and filter attractions, view historical notes and photo galleries, inspect interactive GPS maps with Google Maps directions, browse nearby hotels/restaurants/cafes, and send inquiries.
2. **Tourism Administrators:** Authenticate into a protected Admin Dashboard to manage attractions, categories, nearby businesses, and visitor messages via full CRUD operations.

---

## 2. Technology Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, ES6+ JavaScript, Bootstrap 5.3, Bootstrap Icons | Responsive layout, design tokens, interactive filtering, and UI components |
| **Maps & Routing** | Leaflet.js 1.9.4 (OpenStreetMap) + Google Maps URL Scheme | Interactive embedded maps without API keys + one-click turn-by-turn directions |
| **Storage (Static Edition)** | Browser `localStorage` (`js/data.js`) | Zero-backend state persistence for attractions, categories, nearby places, and inquiries |
| **Backend (Full-Stack Edition)** | PHP 8.x (PDO) + MySQL 8.0 / MariaDB | Server-side CRUD, Bcrypt admin authentication, file uploads, and relational persistence |

---

## 3. Folder Structure

### A. Static / Client-Side Edition (HTML + CSS + JS)
```text
meiktila_explorer/
├── index.html                 # Home page (Hero, City Intro, Featured Places, Categories)
├── attractions.html           # Searchable & filterable attractions directory
├── attraction-details.html    # Landmark details, photo gallery, Leaflet map & directions
├── nearby.html                # Filterable hotels, restaurants, cafes & transit
├── about.html                 # History (King Anawrahta), geography & local lifestyle
├── contact.html               # Visitor inquiry form & information desk details
├── admin.html                 # Admin login gate, KPI metrics & full CRUD dashboard
├── css/
│   └── style.css              # Custom Lake Teal & Pagoda Gold design system
├── js/
│   ├── data.js                # Seed data & localStorage CRUD persistence engine
│   ├── main.js                # Active navigation states, smooth scroll & toast alerts
│   ├── attractions.js         # Real-time search & category filter logic
│   ├── details.js             # Leaflet map initialization & gallery lightbox
│   ├── nearby.js              # Category pill filter & nearby cards renderer
│   └── admin.js               # Admin authentication, KPI counters & CRUD modals
└── images/                    # Local Meiktila photography assets
```

### B. Full-Stack Edition (PHP + MySQL)
```text
meiktila_explorer/
├── admin/
│   ├── index.php              # Admin login (password_verify)
│   ├── dashboard.php          # KPI stats & recent inquiries
│   ├── manage_attractions.php # Attractions CRUD + image upload handler
│   ├── manage_categories.php  # Categories CRUD
│   ├── manage_nearby.php      # Nearby places CRUD
│   ├── manage_messages.php    # Visitor messages viewer
│   └── logout.php             # Session termination
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── uploads/               # Uploaded attraction photos
├── config/
│   └── db.php                 # PDO MySQL connection
├── includes/
│   ├── header.php             # Shared navbar partial
│   └── footer.php             # Shared footer partial
├── index.php
├── attractions.php
├── attraction_details.php
├── nearby.php
├── about.php
├── contact.php
└── database.sql               # MySQL DDL & seed data
```

---

## 4. Database Schema (6 Normalized Tables)

1. **`admin`**: `admin_id (PK)`, `username (UNIQUE)`, `password (Bcrypt)`, `full_name`, `created_at`
2. **`categories`**: `category_id (PK)`, `category_name (UNIQUE)`, `icon_class`, `description`
3. **`attractions`**: `attraction_id (PK)`, `category_id (FK)`, `name`, `short_description`, `full_description`, `historical_info`, `address`, `latitude`, `longitude`, `main_image`, `is_featured`, `created_at`
4. **`photos`**: `photo_id (PK)`, `attraction_id (FK)`, `image_url`, `caption`
5. **`nearby_places`**: `nearby_id (PK)`, `name`, `place_type (ENUM)`, `description`, `address`, `phone`, `latitude`, `longitude`, `image_url`
6. **`contact_messages`**: `message_id (PK)`, `sender_name`, `sender_email`, `subject`, `message`, `submitted_at`

---

## 5. Local Image Asset Mapping

Keep all local images inside a single `images/` folder and map your uploaded Meiktila photos consistently across `index.html`, `about.html`, and `js/data.js`:

| Uploaded File | Suggested Landmark / Usage | Recommended Path |
| :--- | :--- | :--- |
| `sn.jpg` | Hero Banner & Meiktila Lake Causeway | `images/sn.jpg` |
| `view.jpg` | Aerial View of Meiktila Lake & Peninsula | `images/view.jpg` |
| `ငှက်.jpg` | Golden Karaweik Barge Landmark (Close-up) | `images/karaweik.jpg` |
| `ငှက်view.jpg` | Causeway Bridge & Karaweik Panorama | `images/karaweik-view.jpg` |
| `ည.jpg` | Meiktila Causeway Night Festival & Ferris Wheel | `images/night-festival.jpg` |
| `ဓမ္မသုခ.webp` | Shwe Su Pan Dhamma Thukha Pagoda Entrance | `images/dhamma-thukha.webp` |
| `နဂါးရုံ.jpg` | Nagarayon Pagoda Exterior | `images/nagarayon.jpg` |
| `နဂါးရုံအထဲ.jpg` | Nagarayon Pagoda Interior Shrine | `images/nagarayon-interior.jpg` |
| `နာရီစင်.jpg` | Meiktila Clock Tower | `images/clock-tower.jpg` |
| `ရွှေမြင်တင်.jpg` | Shwe Myin Tin Pagoda Courtyard & Bell | `images/shwe-myin-tin.jpg` |

> **Tip:** Renaming Burmese-character filenames to ASCII slugs (e.g., `images/clock-tower.jpg`) prevents URL-encoding issues across different web servers and operating systems.

---

## 6. Step-by-Step Development Workflow

### Phase 1: UI Design System & Layout Shell
- Define CSS custom properties in `css/style.css`:
  - `--lake-teal: #0f4c5c` (Primary navigation & headers)
  - `--lake-teal-dark: #09333e` (Footer & hero overlays)
  - `--pagoda-gold: #d99b26` (Call-to-action buttons & badges)
  - `--bg-soft: #f4f7f8` (Page background)
- Build responsive Bootstrap 5 header navigation and global footer across all pages.

### Phase 2: Public Discovery Pages
- **Home (`index.html`):** Render hero banner, Meiktila historical introduction, top 3 featured attractions, and category shortcut cards.
- **Attractions Directory (`attractions.html`):** Implement real-time keyword search and category dropdown filtering synced with URL query parameters (`?category=1`).
- **Attraction Details (`attraction-details.html`):** Load landmark details by `?id=`, render photo gallery with lightbox modal, initialize a Leaflet.js map marker at `[latitude, longitude]`, and generate a Google Maps directions URL (`https://www.google.com/maps/dir/?api=1&destination={lat},{lng}`).
- **Nearby Places (`nearby.html`):** Filter hotels, restaurants, cafes, and transit hubs using category pills.
- **About & Contact (`about.html`, `contact.html`):** Present historical context and validate/save visitor inquiries.

### Phase 3: Admin Dashboard & CRUD
- Protect `admin.html` (or `admin/*.php`) behind authentication (`admin` / `password123`).
- Display live KPI counters (Total Attractions, Categories, Nearby Places, Inquiries).
- Implement Create, Read, Update, and Delete workflows for attractions (including image upload preview), categories, nearby businesses, and visitor messages.

### Phase 4: Quality Assurance Checklist
- [ ] Verify all image paths resolve cleanly with `onerror` fallbacks.
- [ ] Test responsive breakpoints on mobile (`< 768px`), tablet, and desktop.
- [ ] Confirm Leaflet map pins and Google Maps direction links open accurate Meiktila coordinates (`20.8768° N, 95.8585° E`).
- [ ] Test submitting a contact message and viewing/deleting it inside the Admin Dashboard.