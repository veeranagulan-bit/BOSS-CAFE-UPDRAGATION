# BOSS CAFÉ ☕

Welcome to the codebase of **BOSS CAFÉ**, a highly premium, modern, romantic, and colorful Indian-themed couple café website. This project features full responsive design, custom preloading loaders, parallax effects, a working shopping cart, instant search & sorting menu, interactive dining table hover effects, and a table reservation platform.

## 📂 Project Structure

```text
boss-cafe/
│
├── index.html          # Main HTML markup
├── css/
│   └── style.css       # Premium color palettes, custom animations, and layout
├── js/
│   └── script.js       # Centralized menu dataset, cart operations, sorting, and forms
└── README.md           # Configuration & running guide
```

---

## 🚀 Setup Instructions (VS Code)

To run the BOSS CAFÉ website locally on your computer using **VS Code**:

1. **Install VS Code**: Make sure you have [Visual Studio Code](https://code.visualstudio.com/) installed.
2. **Open Project Folder**: Open VS Code, select **File > Open Folder...**, and navigate to the `/boss-cafe` folder.
3. **Install Live Server Extension**:
   - Go to the Extensions view on the left bar (or press `Ctrl+Shift+X` / `Cmd+Shift+X`).
   - Search for **"Live Server"** by *Ritwick Dey*.
   - Click **Install**.
4. **Launch Live Server**:
   - Right-click on the [index.html](file:///index.html) file in your VS Code Explorer.
   - Select **"Open with Live Server"** (or click the **"Go Live"** button in the bottom status bar).
   - The website will automatically boot in your default browser at `http://127.0.0.1:5500/index.html`.

*Alternatively: You can simply double-click the `index.html` file to open it directly in any modern browser.*

---

## ✍️ Customizing the Website

### 1. Replacing Food & Ambience Images
All images are managed centrally through CDN links from Unsplash. To swap them with your own local images or custom photography:
- Save your images inside folders under an `images/` directory (e.g. `images/coffee/`, `images/cakes/`).
- Open `js/script.js` and locate the `MENU_DATA` array.
- Find the item you want to modify (e.g. *South Indian Filter Coffee*) and edit the `"image"` property:
  ```javascript
  {
      id: "hc-9",
      name: "South Indian Filter Coffee",
      category: "coffee",
      price: 130,
      description: "...",
      image: "images/coffee/filter-coffee.jpg", // Swap this line
      veg: true,
      popular: true
  }
  ```

### 2. Changing Menu Prices
To change any menu price or discount:
- Open `js/script.js`.
- Locate the item in the `MENU_DATA` array or special combo packages section.
- Modify the `price` field value. *Note: Use numbers only, do not include currency symbols here as the UI appends the rupee symbol (₹) automatically.*
  ```javascript
  price: 150, // Change this number to update the menu price instantly
  ```

### 3. Modifying Café Address, Contact & Hours
To update the street address, telephone, email address, or open timings:
1. Open `index.html`.
2. Scroll to the **CONTACT AND LOCATION** section (around line 520).
3. Update the text elements under the `<div class="info-list">` tags:
   - **Address**: Replace `Plot 45, Galleria Market...`
   - **Phone**: Replace `+91 98765 09876`
   - **Email**: Replace `love@bosscafe.in`
   - **Opening Hours**: Replace `Mon - Sun: 09:00 AM - 11:30 PM`
4. Update the `src` attribute of the map `<iframe>` tag to point to your new shop's Google Maps share URL link.

---

## 🎨 UI/UX Color Design System

The layout runs on a custom CSS design system using the following values:
- **Coffee Brown (`#4A2C2A`)**: Primary rich headers and logo typography.
- **Espresso Black (`#1E1312`)**: Dark background segments, preloader, and footer base.
- **Cream (`#FDFBF7`)**: Main section background.
- **Warm Beige (`#F5EBE0`)**: Secondary section background.
- **Orange (`#E76F51`)** & **Yellow (`#F4A261`)**: Bold buttons, badges, highlights, and micro-animations.
- **Terracotta Red (`#BC4749`)**: Special package details and reservation warning accents.
- **Sage Green (`#A8C3A0`)**: Welcome icons and vegetation signals.
