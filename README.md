# BOSS CAFÉ ☕ — 3D Animated Café Experience

**"Every Craving Has A Story." · Sip Bold. Love Deep. Create Memories.**

BOSS CAFÉ is an immersive, interactive 3D culinary storytelling café website upgraded from the original BOSS CAFÉ codebase while preserving all existing menu, reservation, couple corner, interior, table experience, gallery, and shopping cart features.

---

## ✨ Visitor Experience Flow

1. **Scene One — Coffee Spiral Intro** (`animations/coffee-spiral-scroll.html`)
   - Fullscreen original Coffee Spiral animation with Oat & Ember spiral pour, WebGL chroma-keyed video scrub, and 3D ring reveal.
2. **Oat & Ember Radial Transition**
   - Seamless animated transition into the 3D cravings constellation.
3. **Scene Two — Floating 3D Food Constellation** (`js/scene-3d-food.js`)
   - Seven realistic GLB 3D food models (`cake.glb`, `chocolate.glb`, `pie.glb`, `milkshake.glb`, `brownie.glb`, `pasta.glb`, `burger.glb`) floating in Three.js with studio lighting, soft ground shadows, mouse parallax, hover scale/spin/highlight, and category tooltips.
4. **Scene Three — Original Food Animations & Collections**
   - **Cake** → `animations/rubelle-strawberry-melt.html` → **RUBELLE CAKE COLLECTION**
   - **Chocolate** → `animations/cherry-chocolate.html` → **CHERRY CHOCOLATE COLLECTION**
   - **Pie** → `animations/orchard-pie-scroll.html` → **ORCHARD PIE COLLECTION**
   - **Milkshake** → `animations/smoothie-slider.html` → **BLENDY MILKSHAKE COLLECTION** (with Regular / Large / Jumbo size selector)
   - **Brownie** → `animations/waffle-layer-scroll.html` → **MIDNIGHT BROWNIE COLLECTION**
   - **Pasta** → `animations/peanut-pasta.html` → **PASTA COLLECTION**
   - **Burger** → `animations/burger-stack.html` → **BURGER COLLECTION**
5. **Full BOSS CAFÉ Website & Cart**
   - Sticky navigation, search & category filters, Couple Corner packages, Interior showcase, Interactive Table Experience, Masonry Gallery + Lightbox, Table Reservation form, Shopping Cart drawer with INR (₹) subtotal + 10% GST/Service calculation, and honest Counter Order Request checkout review modal.

---

## 📂 Project Structure

```text
cafe-website/
├── index.html                          # Main BOSS CAFÉ experience & sections
├── server.js                           # Zero-dependency Node HTTP server
├── package.json                        # npm start / dev script
├── css/
│   ├── style.css                       # Refined international cafe theme & sections
│   └── experience.css                  # Cinema stage, Oat & Ember transition, 3D scene & collections
├── js/
│   ├── collections-data.js             # 7 food collections + editable sample INR (₹) prices
│   ├── scene-3d-food.js                # Three.js 7-model floating 3D food stage
│   ├── experience-controller.js        # Scene sequence, cleanup & navigation controller
│   ├── animation-bridge.js             # Non-destructive runtime bridge for all 8 animations
│   └── script.js                       # Menu filtering, favorites, cart, lightbox & reservations
├── animations/                         # All 8 original extracted HTML animations
│   ├── coffee-spiral-scroll.html
│   ├── orchard-pie-scroll.html
│   ├── cherry-chocolate.html
│   ├── rubelle-strawberry-melt.html
│   ├── waffle-layer-scroll.html
│   ├── peanut-pasta.html
│   ├── burger-stack.html
│   └── smoothie-slider.html
├── assets/models/                      # Realistic CC0 3D GLB models for the 7 floating foods
│   ├── cake.glb
│   ├── chocolate.glb
│   ├── pie.glb
│   ├── milkshake.glb
│   ├── brownie.glb
│   ├── pasta.glb
│   └── burger.glb
└── image/                              # Local cafe photography
```

---

## 🚀 Running the Project

Because the 3D scene uses ES modules and loads `.glb` models via `fetch`, run the project over HTTP (rather than opening `file://` directly):

```bash
npm start
# or:
node server.js
```

Then open: **http://127.0.0.1:5508/**

*(Alternatively, right-click `index.html` in VS Code and choose **Open with Live Server**.)*

---

## 💰 Updating Sample Prices

All prices displayed across the 7 collections and menu are **editable sample prices in Indian Rupees (₹)**.
Edit the `price` fields inside `js/collections-data.js` and `MENU_DATA` in `js/script.js` before publishing live menu pricing.
