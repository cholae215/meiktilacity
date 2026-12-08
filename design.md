# Meiktila City Explorer — Design Specification (`design.md`)

**Project Name:** Meiktila City Explorer  
**Author:** Cho Lae Lae Yin  
**Domain:** Tourism Information & Interactive Location Finder (Meiktila, Mandalay Region, Myanmar)  
**Source Blueprint:** [`meiktila_city_explorer_development_guide.md`](meiktila_city_explorer_development_guide.md)

---

## 1. Design Vision & Product Direction

**Meiktila City Explorer** is a responsive tourism web application showcasing the lakes, pagodas, historical landmarks, local culture, and hospitality services of Meiktila. The design balances serene lakeside heritage with clear, utilitarian wayfinding so travelers can discover landmarks effortlessly and administrators can manage directory content cleanly.

### Target User Personas & Journeys
1. **Public Visitors & Travelers**
   - Discover Meiktila's heritage and top attractions from the landing page.
   - Search and filter landmarks by keyword and category.
   - Inspect landmark history, photo galleries, interactive Leaflet GPS maps, and launch one-click Google Maps directions.
   - Browse nearby hotels, restaurants, cafes, and transit hubs, and submit visitor inquiries.
2. **Tourism Administrators**
   - Authenticate via a protected login gate into the Admin Dashboard.
   - Monitor live KPI metrics (Total Attractions, Categories, Nearby Places, Inquiries).
   - Perform full Create, Read, Update, and Delete (CRUD) operations across attractions (including image previews/uploads), categories, nearby businesses, and visitor messages.

---

## 2. Visual Design System & Tokens

The visual language pairs **Lake Teal** (inspired by Meiktila Lake) with **Pagoda Gold** (inspired by local stupas and the Golden Karaweik Barge) over a soft, breathable neutral canvas.

### 2.1 Color Tokens (`css/style.css` / `assets/css/style.css`)

| Token | Hex Value | Role & Usage |
| :--- | :--- | :--- |
| `--lake-teal` | `#0f4c5c` | Primary brand color; global navbar background, section headers, primary anchors, active pill states |
| `--lake-teal-dark` | `#09333e` | Deep contrast surface; global footer background, hero gradient overlays, hover states for teal surfaces |
| `--pagoda-gold` | `#d99b26` | Accent & conversion color; primary CTA buttons, featured badges, category highlights, key icons |
| `--bg-soft` | `#f4f7f8` | Page canvas background for comfortable long-form reading and card separation |

> **Design Extension Guidelines (Bootstrap 5.3 Alignment):**
> - Keep card surfaces crisp white (`#ffffff`) against `--bg-soft` (`#f4f7f8`) with subtle borders or soft elevation shadows.
> - Ensure accessible text contrast: white text on `--lake-teal` and `--lake-teal-dark`; dark charcoal/teal ink on `--bg-soft` and white cards; high-contrast text on `--pagoda-gold` buttons/badges.

### 2.2 Framework & Iconography
- **Layout Grid & Components:** Bootstrap 5.3 responsive grid, navbar, cards, modals, forms, pills, and toast notifications.
- **Iconography:** Bootstrap Icons (`icon_class` stored per category in the `categories` table/store and rendered dynamically across category cards, pills, and admin KPI tiles).
- **CSS Architecture:** Single custom stylesheet (`css/style.css` in Static Edition; `assets/css/style.css` in Full-Stack Edition) overriding Bootstrap theme variables with the Lake Teal & Pagoda Gold tokens.

---

## 3. Information Architecture & Page Parity

The application supports two structurally aligned editions sharing the same visual design system and page hierarchy:

| Surface | Static Edition | Full-Stack Edition (PHP + MySQL) | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **Home** | `index.html` | `index.php` | Hero banner, city intro, top 3 featured attractions, category shortcuts |
| **Attractions Directory** | `attractions.html` | `attractions.php` | Keyword search, category dropdown, URL-synced filtering |
| **Attraction Details** | `attraction-details.html` | `attraction_details.php` | Landmark details, historical info, gallery lightbox, Leaflet map & directions |
| **Nearby Places** | `nearby.html` | `nearby.php` | Pill-filtered hospitality & transit directory |
| **About Meiktila** | `about.html` | `about.php` | Historical narrative (King Anawrahta), geography & lifestyle |
| **Contact & Info Desk** | `contact.html` | `contact.php` | Visitor inquiry submission form & tourism desk info |
| **Admin Portal** | `admin.html` | `admin/index.php` + `admin/*.php` | Auth gate, KPI overview, CRUD management & message inbox |

### Global Layout Shell
- **Shared Header Navigation:** Persistent Bootstrap 5 navbar styled in `--lake-teal`, displaying the Meiktila City Explorer brand mark, primary links (Home, Attractions, Nearby, About, Contact), and an Admin entry point. Active navigation state is highlighted automatically (`js/main.js` / `includes/header.php`).
- **Shared Footer:** Anchored in `--lake-teal-dark`, containing project attribution, quick navigation links, and Meiktila coordinates/contact summary (`includes/footer.php`).
- **Global Feedback:** Non-blocking Bootstrap toast notifications (`js/main.js`) for inquiry submissions, admin CRUD confirmations, and validation messages, paired with smooth scrolling.

---

## 4. Page-by-Page UI & Interaction Design

### 4.1 Home (`index.html` / `index.php`)
- **Hero Banner:** Full-width showcase featuring the Meiktila Lake Causeway (`images/sn.jpg`) beneath a `--lake-teal-dark` gradient overlay for legibility, paired with a headline, brief tagline, and a `--pagoda-gold` primary CTA to explore attractions.
- **City Introduction Strip:** Concise editorial overview of Meiktila (Mandalay Region, Myanmar) accompanied by panoramic lake imagery (`images/view.jpg`).
- **Featured Attractions (Top 3):** 3-column desktop card grid pulling items where `is_featured` is enabled. Each card displays `main_image`, category badge, title, `short_description`, and a link to `attraction-details.html?id={attraction_id}` (or `attraction_details.php?id={attraction_id}`).
- **Category Shortcut Cards:** Visual grid populated from `categories` (`icon_class`, `category_name`, `description`) linking directly into the filtered directory (`?category={category_id}`).

### 4.2 Attractions Directory (`attractions.html` / `attractions.php`)
- **Filter Toolbar:**
  - Real-time keyword search input filtering attraction names, descriptions, and addresses (`js/attractions.js`).
  - Category `<select>` dropdown synced bidirectionally with URL query parameters (e.g., `?category=1`) so filtered views are shareable and bookmarkable.
- **Results Grid:** Responsive card grid (1 column on mobile `< 768px`, 2 columns on tablet, 3 columns on desktop) with empty-state guidance when no landmarks match the active query.

### 4.3 Attraction Details (`attraction-details.html` / `attraction_details.php`)
- **Data Resolution:** Reads `?id=` from the URL query string to fetch the matching attraction and its related `photos` records.
- **Content Layout:**
  - **Header & Hero Photo:** Landmark title, category badge, `address`, and `main_image`.
  - **Narrative & History:** Structured display separating `full_description` from a dedicated **Historical Information** callout (`historical_info`).
  - **Photo Gallery & Lightbox (`js/details.js`):** Responsive thumbnail grid rendered from `photos` (`image_url`, `caption`); clicking any thumbnail opens a Bootstrap modal lightbox.
  - **Interactive Map & Wayfinding (`js/details.js`):**
    - Embedded **Leaflet.js 1.9.4** (OpenStreetMap) map container centered on `[latitude, longitude]` with a marker pin and popup (default Meiktila reference coordinates: `20.8768° N, 95.8585° E`).
    - Zero-API-key **Get Directions** button (`--pagoda-gold` CTA) opening `https://www.google.com/maps/dir/?api=1&destination={lat},{lng}` in a new tab.

### 4.4 Nearby Places (`nearby.html` / `nearby.php`)
- **Category Pill Bar (`js/nearby.js`):** Interactive filter pills for **All**, **Hotels**, **Restaurants**, **Cafes**, and **Transit** (mapped to `nearby_places.place_type` ENUM).
- **Listing Cards:** Clean horizontal/vertical cards showing `image_url`, `place_type` badge, `name`, `description`, `address`, `phone` (clickable `tel:` link), and location coordinates/directions link.

### 4.5 About (`about.html` / `about.php`)
- **Editorial Storytelling Layout:** Structured sections covering Meiktila's ancient origins under **King Anawrahta**, lake geography and peninsula layout, and contemporary local lifestyle, illustrated with curated local photography (such as `images/view.jpg`, `images/clock-tower.jpg`, and `images/night-festival.jpg`).

### 4.6 Contact (`contact.html` / `contact.php`)
- **Two-Column Layout:**
  - **Information Desk Panel:** Visitor center hours, location summary, and Meiktila coordinates.
  - **Visitor Inquiry Form:** Inputs for `sender_name`, `sender_email`, `subject`, and `message` with client/server validation. On submit, persists to `localStorage` (`js/data.js`) or `contact_messages` (MySQL) and triggers a toast confirmation.

### 4.7 Admin Dashboard (`admin.html` / `admin/*.php`)
- **Authentication Gate:**
  - *Static Edition (`js/admin.js`):* Session-guarded view using demo credentials (`admin` / `password123`).
  - *Full-Stack Edition (`admin/index.php`, `logout.php`):* Server-side session authentication verified via `password_verify` against Bcrypt hashes in `admin`.
- **KPI Summary Row:** 4 metric cards displaying live counts for:
  1. Total Attractions
  2. Categories
  3. Nearby Places
  4. Visitor Inquiries
- **Management Modules (CRUD):**
  - **Attractions (`manage_attractions.php` / modal CRUD):** Table/list view with Add/Edit modals, category selector, `latitude`/`longitude` inputs, `is_featured` toggle, and live image upload preview (`assets/uploads/` in PHP).
  - **Categories (`manage_categories.php` / modal CRUD):** Manage `category_name`, `icon_class`, and `description`.
  - **Nearby Places (`manage_nearby.php` / modal CRUD):** Manage `name`, `place_type`, `address`, `phone`, coordinates, and `image_url`.
  - **Visitor Messages (`manage_messages.php` / inbox view):** Read incoming `contact_messages` sorted by `submitted_at` with delete action.

---

## 5. Data-to-UI Architecture

All UI components map directly to the 6 normalized entities defined for both `localStorage` (`js/data.js`) and MySQL 8.0 / MariaDB (`database.sql` + `config/db.php` PDO):

```text
categories (1) ──────< (N) attractions (1) ──────< (N) photos
                                │
                                └── Displayed on Home, Directory, Details & Leaflet Map

nearby_places ──> Filtered by place_type ENUM on Nearby Page
contact_messages ──> Submitted via Contact Page ──> Reviewed/Deleted in Admin Dashboard
admin ──> Secures Admin Login & CRUD Operations
```

---

## 6. Media & Local Asset Specification

All photography lives in a single `images/` directory (with uploaded admin photos stored in `assets/uploads/` for the PHP edition). Non-ASCII Burmese filenames are normalized to lowercase ASCII slugs to prevent URL-encoding issues across servers and operating systems. Every `<img>` element must implement an `onerror` fallback handler to avoid broken media frames.

| Original Source File | Normalized Recommended Path | UI Placement & Landmark Role |
| :--- | :--- | :--- |
| `sn.jpg` | `images/sn.jpg` | Home Hero Banner & Meiktila Lake Causeway |
| `view.jpg` | `images/view.jpg` | Home Intro / About Page — Aerial View of Meiktila Lake & Peninsula |
| `ငှက်.jpg` | `images/karaweik.jpg` | Attraction Card & Details — Golden Karaweik Barge Landmark (Close-up) |
| `ငှက်view.jpg` | `images/karaweik-view.jpg` | Attraction Gallery — Causeway Bridge & Karaweik Panorama |
| `ည.jpg` | `images/night-festival.jpg` | Attraction / About Showcase — Meiktila Causeway Night Festival & Ferris Wheel |
| `ဓမ္မသုခ.webp` | `images/dhamma-thukha.webp` | Attraction Card & Details — Shwe Su Pan Dhamma Thukha Pagoda Entrance |
| `နဂါးရုံ.jpg` | `images/nagarayon.jpg` | Attraction Card & Details — Nagarayon Pagoda Exterior |
| `နဂါးရုံအထဲ.jpg` | `images/nagarayon-interior.jpg` | Attraction Gallery Lightbox — Nagarayon Pagoda Interior Shrine |
| `နာရီစင်.jpg` | `images/clock-tower.jpg` | Attraction / About Showcase — Meiktila Clock Tower |
| `ရွှေမြင်တင်.jpg` | `images/shwe-myin-tin.jpg` | Attraction Card & Details — Shwe Myin Tin Pagoda Courtyard & Bell |

---

## 7. Responsive Behavior & Design QA Checklist

### Breakpoint Strategy
- **Mobile (`< 768px`):** Collapsible Bootstrap hamburger navbar; single-column attraction and nearby cards; full-width stacked filter controls; touch-friendly category pills; stacked map and gallery sections on details view.
- **Tablet (`768px – 991px`):** 2-column card grids; compact KPI row (2×2); side-by-side search + category controls.
- **Desktop (`>= 992px`):** Full horizontal navbar; 3-column featured & directory grids; 4-column Admin KPI strip; multi-column detail and contact layouts.

### Verification Criteria (Phase 4 Alignment)
- [ ] All local image paths resolve using ASCII slugs and degrade gracefully via `onerror` fallbacks.
- [ ] Responsive layouts render without horizontal overflow across mobile (`< 768px`), tablet, and desktop viewports.
- [ ] Leaflet.js 1.9.4 map pins and Google Maps direction URLs (`https://www.google.com/maps/dir/?api=1&destination={lat},{lng}`) accurately target Meiktila (`20.8768° N, 95.8585° E`).
- [ ] Submitting an inquiry on `contact.html` / `contact.php` triggers confirmation feedback and appears in the Admin Dashboard for inspection and deletion.
