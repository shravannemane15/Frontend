# Rasoi Kitchen — Pune

Live Frontend = https://shravannemane15.github.io/Frontend/

A clean, responsive static website for **Rasoi Kitchen** (Koregaon Park, Pune), built with semantic HTML, modern CSS Grid, and vanilla JavaScript with zero external frameworks or UI libraries.

## Responsive Layout

- **Desktop (`> 768px`)**: Fixed top header with brand mark, quick-filter pills, and live hours badge; fixed left sidebar navigation; and a 3-column, 2-row asymmetric CSS Grid (`1.35fr 0.9fr 1.15fr`) displaying all 6 content containers within a single desktop viewport.
- **Mobile (`<= 768px`)**: Left hamburger toggle (`☰`) opens the slide-out sidebar drawer with a dark backdrop overlay (dismissible via toggle button, backdrop tap, navigation click, or `Escape` key), while Containers 1–6 stack cleanly in a single vertical column with touch-friendly (`>= 40px`) controls.

## Interactive Components

1. **Container 1 — Featured Dishes Carousel**: 3-slide auto-playing showcase (*Homestyle Indian Thali*, *Spiced Dum Biryani*, *Charcoal Tandoori Platter*) with smooth slide transitions, pause-on-hover/focus, and clickable pagination dots.
2. **Container 2 — Kitchen Craft**: Editorial card highlighting *Fresh House Spices* with subtle image zoom on hover.
3. **Container 3 — Popular Dishes Slider**: Left/right arrow slider cycling through *Masala Dosa*, *Paneer Tikka*, and *Butter Chicken* with fade transitions.
4. **Container 4 — Visit Rasoi Kitchen**: Static dining room card displaying timings (`11 AM – 11 PM`), dine-in/takeaway availability, and kitchen details.
5. **Container 5 — A/B Specials Switcher**: Interactive `A` / `B` tab toggle switching between curated dish lists and `₹` pricing, synced dynamically with the header course filter pills (`All`, `Starters`, `Mains`, `Desserts`).
6. **Container 6 — Guest Reviews Slider**: Interactive arrow slider cycling through diner reviews, star ratings, and reviewer names.
7. **Sidebar & Header Navigation**: Clicking sidebar links (`Home`, `Menu`, `Specials`, `Reviews`, `Contact`) updates the active state, closes the mobile drawer, scrolls smoothly to the corresponding container, and applies a brief highlight ring.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css` — CSS Custom Properties, CSS Grid, Flexbox, Media Queries)
- **Vanilla JavaScript** (`script.js` — DOM state management, timers, transitions, accessible ARIA updates)
- **Typography**: `Plus Jakarta Sans` and `Inter` via Google Fonts

## Usage

Open `index.html` directly in any modern web browser, or serve the folder locally:

```bash
python -m http.server 8000
```
