/* ==========================================
   BOSS CAFÉ - INTERACTIVE WEB APP SCRIPT
   ========================================== */

// 1. CENTRALIZED DATABASE ARRAY OF FOOD ITEMS
const MENU_DATA = [
    // HOT COFFEE CATEGORY
   
    {
        id: "hc-2",
        name: "Double Espresso",
        category: "coffee",
        price: 160,
        description: "Double strength, double richness. A double shot pulled to perfection.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "hc-3",
        name: "Americano",
        category: "coffee",
        price: 140,
        description: "Espresso shots topped with hot water, yielding a light layer of crema.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "hc-4",
        name: "Cappuccino",
        category: "coffee",
        price: 180,
        description: "Classic blend of espresso, steamed milk, and a thick layer of velvet microfoam.",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    
   
   
    // TEA & CHAI CATEGORY
   
   
   
    {
        id: "tc-4",
        name: "Lemon Tea",
        category: "tea",
        price: 90,
        description: "Refreshing hot black tea infused with real lemon juice and a hint of honey.",
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   
    {
        id: "tc-6",
        name: "Black Tea",
        category: "tea",
        price: 80,
        description: "Strong, deep brewed Assam black tea leaves served without milk.",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
   
    // COLD COFFEE CATEGORY
    {
        id: "cc-1",
        name: "Classic Cold Coffee",
        category: "cold-drinks",
        price: 160,
        description: "Perfectly blended chilled milk, espresso shot, sugar, and rich vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "cc-2",
        name: "Iced Latte",
        category: "cold-drinks",
        price: 170,
        description: "Espresso shots poured over ice and cold milk, unsweetened and refreshing.",
        image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   
    {
        id: "cc-4",
        name: "Cold Cappuccino",
        category: "cold-drinks",
        price: 180,
        description: "Chilled espresso and milk blended with ice and crowned with thick, cold milk foam.",
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "cc-5",
        name: "Caramel Cold Coffee",
        category: "cold-drinks",
        price: 200,
        description: "Our classic cold coffee elevated with rich golden caramel syrup.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "cc-6",
        name: "Chocolate Cold Coffee",
        category: "cold-drinks",
        price: 195,
        description: "A rich combination of chocolate ice cream, syrup, and cold espresso.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },

    // MILKSHAKES CATEGORY
    {
        id: "ms-1",
        name: "Chocolate Milkshake",
        category: "milkshakes",
        price: 180,
        description: "Thick frothed milkshake prepared with premium Dutch cocoa powder and chocolate fudge.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "ms-2",
        name: "Oreo Milkshake",
        category: "milkshakes",
        price: 190,
        description: "Creamy milkshake loaded with crushed Oreo cookies and vanilla extract.",
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
   
    {
        id: "ms-4",
        name: "Strawberry Milkshake",
        category: "milkshakes",
        price: 180,
        description: "Made with sweet garden strawberry compote and whipped dairy cream.",
        image: "https://images.unsplash.com/photo-1553787499-6f9133860278?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
    {
        id: "ms-6",
        name: "Brownie Milkshake",
        category: "milkshakes",
        price: 220,
        description: "Dense, heavy chocolate milkshake blended with an entire fudge brownie.",
        image: "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },

    // MOCKTAILS CATEGORY
    {
        id: "mt-1",
        name: "Blue Lagoon",
        category: "cold-drinks",
        price: 150,
        description: "Chilled mocktail made with Blue Curacao syrup, fresh lemon, mint, and soda.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   
    {
        id: "mt-3",
        name: "Strawberry Mojito",
        category: "cold-drinks",
        price: 155,
        description: "Our signature virgin mojito variant elevated with sweet crushed strawberries.",
        image: "https://images.unsplash.com/photo-1587888637140-849b25d80ef9?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "mt-4",
        name: "Passion Fruit Cooler",
        category: "cold-drinks",
        price: 160,
        description: "Exotic passion fruit syrup shaken with mint, lime, and crushed ice.",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "mt-5",
        name: "Watermelon Cooler",
        category: "cold-drinks",
        price: 150,
        description: "Freshly pressed sweet watermelon juice layered with lime and mint sprinkles.",
        image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   

    // CAKES CATEGORY
    {
        id: "ck-1",
        name: "Chocolate Truffle Cake",
        category: "cakes",
        price: 180,
        description: "Decadent dark chocolate sponge layered with rich truffle ganache glaze.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "ck-2",
        name: "Red Velvet Cake",
        category: "cakes",
        price: 190,
        description: "Classic red velvet sponge crumbs separated by premium cream cheese frosting.",
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
   
    {
        id: "ck-4",
        name: "White Forest Cake",
        category: "cakes",
        price: 160,
        description: "Vanilla sponge layers with white chocolate flakes, cherries, and fresh cream.",
        image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
    {
        id: "ck-6",
        name: "Lotus Biscoff Cheesecake",
        category: "cakes",
        price: 240,
        description: "Velvety cheesecake loaded with Lotus Biscoff spread and biscuit crumbles.",
        image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "ck-7",
        name: "Chocolate Brownie",
        category: "cakes",
        price: 120,
        description: "Fudgy, dense chocolate brownie topped with walnuts and chocolate fudge drizzle.",
        image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
    {
        id: "ck-9",
        name: "Tiramisu",
        category: "cakes",
        price: 230,
        description: "Classic Italian dessert made with espresso-soaked ladyfingers and whipped mascarpone cream.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },

    // DESSERTS CATEGORY
    {
        id: "ds-1",
        name: "Brownie with Ice Cream",
        category: "desserts",
        price: 180,
        description: "A warm walnut fudge brownie served with a scoop of vanilla ice cream and hot chocolate fudge.",
        image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    
    {
        id: "ds-3",
        name: "Pancakes",
        category: "desserts",
        price: 160,
        description: "Fluffy stacked buttermilk pancakes topped with butter and organic honey.",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "ds-4",
        name: "Chocolate Sundae",
        category: "desserts",
        price: 190,
        description: "Two scoops of chocolate ice cream, brownie bits, roasted nuts, whipped cream, and cherry toppings.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   
    

    // SNACKS CATEGORY
    {
        id: "sk-1",
        name: "French Fries",
        category: "snacks",
        price: 110,
        description: "Crispy golden salted classic potato fries served with tomato ketchup.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "sk-2",
        name: "Peri Peri Fries",
        category: "snacks",
        price: 130,
        description: "Spicy crusted fries tossed in hot African peri-peri spice mix.",
        image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    
    {
        id: "sk-4",
        name: "Veg Sandwich",
        category: "snacks",
        price: 120,
        description: "Fresh white bread slices filled with sliced cucumber, tomato, potato, and green mint chutney.",
        image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "sk-5",
        name: "Grilled Club Sandwich",
        category: "snacks",
        price: 160,
        description: "Double layered toasted bread loaded with cheese, grilled vegetables, and house mayo sauce.",
        image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "sk-6",
        name: "Paneer Tikka Sandwich",
        category: "snacks",
        price: 180,
        description: "Spicy marinated cottage cheese cubes with onions and capsicum, grilled to crispiness.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "sk-7",
        name: "Veg Burger",
        category: "snacks",
        price: 130,
        description: "Crispy potato-vegetable patty in a toasted sesame bun with lettuce, onion, and mayonnaise.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
   
    {
        id: "sk-9",
        name: "Margherita Pizza",
        category: "snacks",
        price: 240,
        description: "Thin crust hand-stretched base topped with classic marinara sauce, fresh basil, and mozzarella.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "sk-10",
        name: "White Sauce Pasta",
        category: "snacks",
        price: 220,
        description: "Penne pasta tossed in rich, creamy butter and flour roux sauce with capsicum and sweet corn.",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    {
        id: "sk-11",
        name: "Cheese Loaded Nachos",
        category: "snacks",
        price: 180,
        description: "Crispy tortilla chips smothered in warm cheese sauce, fresh tomato salsa, and black olives.",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },

    // INDIAN SPECIALS CATEGORY
   
    {
        id: "is-2",
        name: "Paneer Kathi Roll",
        category: "specials",
        price: 150,
        description: "Tandoori spiced paneer cubes rolled in flat paratha bread with mint dressing.",
        image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "is-3",
        name: "Vada Pav (2 Pcs)",
        category: "specials",
        price: 80,
        description: "The classic Mumbai street burger. Spicy potato dumpling inside fanned-out pav buns with dry red garlic powder.",
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: true
    },
    {
        id: "is-4",
        name: "Aloo Tikki Chaat",
        category: "specials",
        price: 110,
        description: "Pan-fried crisp potato patties topped with sweet yogurt, mint chutney, tamarind sauce, and sev.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
    {
        id: "is-6",
        name: "Cheese Paneer Maggi",
        category: "specials",
        price: 130,
        description: "Our classic masala Maggi elevated with sautéed paneer cubes and shredded mozzarella melt.",
        image: "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?q=80&w=600&auto=format&fit=crop",
        veg: true,
        popular: false
    },
    
];

// Merge the 7 signature collections into MENU_DATA without duplicating existing titles
(() => {
    if (!window.BOSS_COLLECTIONS) return;
    const catMap = {
        cake: "cakes",
        chocolate: "chocolate",
        pie: "pies",
        milkshake: "milkshakes",
        brownie: "brownies",
        pasta: "pasta",
        burger: "burgers"
    };
    const existingNames = new Set(MENU_DATA.map(m => m.name.toLowerCase()));
    Object.values(window.BOSS_COLLECTIONS).forEach(col => {
        const mappedCat = catMap[col.id] || col.id;
        col.items.forEach(item => {
            if (existingNames.has(item.name.toLowerCase())) return;
            existingNames.add(item.name.toLowerCase());
            MENU_DATA.push({
                id: item.id,
                name: item.name,
                category: mappedCat,
                price: item.price,
                description: item.description,
                image: item.image,
                veg: item.veg !== false,
                popular: !!item.popular
            });
        });
    });
})();

// STATE MANAGEMENT (with localStorage persistence)
const CART_STORAGE_KEY = 'boss_cafe_cart_v1';
const FAV_STORAGE_KEY = 'boss_cafe_favs_v1';
let cart = (() => {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        return Array.isArray(saved) ? saved : [];
    } catch (_) { return []; }
})();
let favorites = (() => {
    try {
        const saved = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || '[]');
        return Array.isArray(saved) ? saved : [];
    } catch (_) { return []; }
})();
let activeFilter = "all";
let currentSort = "popular";
let searchQuery = "";

// DOM ELEMENTS
const preloader = document.getElementById("preloader");
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("nav-links");
const hamburger = document.getElementById("hamburger");
const searchTrigger = document.getElementById("search-trigger");
const searchOverlay = document.getElementById("search-overlay");
const searchCloseBtn = document.getElementById("search-close-btn");
const navbarSearchInput = document.getElementById("navbar-search-input");
const menuSearchInput = document.getElementById("menu-search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("menu-sort-select");
const menuGrid = document.getElementById("menu-items-grid");
const favBadge = document.getElementById("fav-count");
const cartBadge = document.getElementById("cart-count");

// CART SIDEBAR DOM
const cartDrawer = document.getElementById("cart-drawer");
const cartTrigger = document.getElementById("cart-trigger");
const cartClose = document.getElementById("cart-close");
const drawerOverlay = document.getElementById("drawer-overlay");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTax = document.getElementById("cart-tax");
const cartTotal = document.getElementById("cart-total");
const proceedOrderBtn = document.getElementById("proceed-order-btn");

// TESTIMONIAL SLIDER DOM
const testimonialSlider = document.getElementById("testimonial-slider");
const prevTestimonialBtn = document.getElementById("prev-test");
const nextTestimonialBtn = document.getElementById("next-test");
const sliderDotsContainer = document.getElementById("slider-dots");
let activeTestimonialIndex = 0;
let testimonialAutoPlay;

// RESERVATION DOM
const reservationForm = document.getElementById("reservation-form");
const confirmOverlay = document.getElementById("confirm-overlay");
const confirmCloseBtn = document.getElementById("confirm-close-btn");
const confName = document.getElementById("conf-name");
const confDatetime = document.getElementById("conf-datetime");
const confSeat = document.getElementById("conf-seat");

// TABLE EXPERIENCE DOM
const tableObjects = document.querySelectorAll(".table-object");
const tableInfoBox = document.getElementById("table-info-box");

// 2. CREATIVE WEBSITE PRELOADER FADE OUT
// Scene One (Coffee Spiral Intro) owns the opening splash, so keep legacy preloader hidden immediately
window.addEventListener("DOMContentLoaded", () => {
    if (preloader) {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.style.display = "none";
    }

    // Initial setup
    renderMenu();
    updateCart();
    updateFavoritesBadge();
    initCountdown();
});

// 3. STICKY NAVBAR ACTION & ACTIVE LINK TRACKING ON SCROLL
(() => {
    const navItems = [...document.querySelectorAll(".nav-menu .nav-item")];
    const trackedSections = navItems
        .map(link => {
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return null;
            const target = document.querySelector(href);
            return target ? { link, target } : null;
        })
        .filter(Boolean);

    const setActiveNav = (activeLink) => {
        navItems.forEach(item => item.classList.toggle("active", item === activeLink));
    };

    navItems.forEach(link => {
        link.addEventListener("click", () => setActiveNav(link));
    });

    const updateActiveNavOnScroll = () => {
        const probeY = window.scrollY + 140;
        let current = null;
        for (const entry of trackedSections) {
            if (entry.target.hidden || entry.target.offsetParent === null) continue;
            if (entry.target.offsetTop <= probeY) {
                current = entry;
            }
        }
        if (current) setActiveNav(current.link);
    };

    let scrollTicking = false;
    const onScroll = () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            navbar?.classList.toggle("scrolled", window.scrollY > 50);
            updateActiveNavOnScroll();
            scrollTicking = false;
        });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(updateActiveNavOnScroll, 350);
})();

const pendingReveals = () => [...document.querySelectorAll(".scroll-reveal:not(.active)")];
let revealObserver = null;

function observeScrollReveals() {
    const items = pendingReveals();
    if (!items.length) return;
    if ("IntersectionObserver" in window) {
        if (!revealObserver) {
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "0px 0px -80px 0px", threshold: 0.01 });
        }
        items.forEach(el => revealObserver.observe(el));
    } else {
        items.forEach(el => el.classList.add("active"));
    }
}

function triggerScrollReveals() {
    observeScrollReveals();
}
setTimeout(triggerScrollReveals, 300);
window.triggerBossReveals = triggerScrollReveals;

// 4. HEADER SEARCH & HAMBURGER DRAWER ACTION
// Mobile hamburger trigger
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Close mobile links on click
document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

// Toggle search overlay
searchTrigger.addEventListener("click", () => {
    searchOverlay.classList.toggle("active");
    if (searchOverlay.classList.contains("active")) {
        navbarSearchInput.focus();
    }
});

searchCloseBtn.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    navbarSearchInput.value = "";
});

// Press ESC to close search overlay
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        searchOverlay.classList.remove("active");
        closeLightbox();
    }
});

// Handle navbar search input
navbarSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    menuSearchInput.value = e.target.value; // Sync with menu search
    renderMenu();
    
    // Auto scroll to menu section if searching
    if (searchQuery.length > 0) {
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    }
});

// Sync menu search to navbar search
menuSearchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    navbarSearchInput.value = e.target.value;
    renderMenu();
});

// 5. INTERACTIVE MENU FILTERING & SORTING
// Category Buttons filtering
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.getAttribute("data-filter");
        renderMenu();
    });
});

// Sorting selector
sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderMenu();
});

// 6. RENDER MENU ITEMS FUNCTION
function renderMenu() {
    menuGrid.innerHTML = "";
    
    // Filter items
    let filteredItems = MENU_DATA.filter(item => {
        const matchesCategory = activeFilter === "all" || item.category === activeFilter;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery) || 
                              item.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Sort items
    if (currentSort === "price-low") {
        filteredItems.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        filteredItems.sort((a, b) => b.price - a.price);
    } else if (currentSort === "popular") {
        filteredItems.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    // Check if empty
    if (filteredItems.length === 0) {
        menuGrid.innerHTML = `
            <div class="empty-menu-box" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--color-beige); margin-bottom: 15px; display: block;"></i>
                <h4 style="margin-bottom: 8px;">No Craving Found</h4>
                <p>We couldn't find any item matching "${searchQuery}". Please check your spelling or search terms!</p>
            </div>
        `;
        return;
    }

    // Render cards
    filteredItems.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "menu-item-card";
        card.style.animationDelay = `${index * 0.05}s`;

        const isFav = favorites.includes(item.id) ? "active" : "";

        card.innerHTML = `
            <div class="item-img-container">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='image/peakcake.jpg';">
                <div class="item-badge-container">
                    <div class="veg-badge ${item.veg ? '' : 'non-veg'}">
                        <span class="veg-dot"></span>
                    </div>
                    ${item.popular ? '<span class="item-cat-badge">POPULAR</span>' : ''}
                </div>
                <button class="fav-btn ${isFav}" data-id="${item.id}" aria-label="Add to Favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="item-info">
                <div class="item-title-row">
                    <h4>${item.name}</h4>
                </div>
                <p class="item-desc">${item.description}</p>
                <div class="item-footer-row">
                    <span class="item-price" title="Editable sample price">₹${item.price}</span>
                    <button class="btn btn-add-cart" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });

    // Attach click listeners to new buttons
    attachCardListeners();
}

function attachCardListeners() {
    // Add to cart buttons
    document.querySelectorAll(".btn-add-cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const itemId = e.target.getAttribute("data-id");
            addToCart(itemId);
        });
    });

    // Favorites heart toggle buttons
    document.querySelectorAll(".fav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const targetBtn = e.target.closest(".fav-btn");
            const itemId = targetBtn.getAttribute("data-id");
            toggleFavorite(itemId, targetBtn);
        });
    });
}

// 7. FAVORITE HOOKS & STATES
function toggleFavorite(id, btnElement) {
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
        btnElement.classList.add("active");
        triggerBadgeAnimation(favBadge);
    } else {
        favorites.splice(index, 1);
        btnElement.classList.remove("active");
    }
    updateFavoritesBadge();
}

function updateFavoritesBadge() {
    favBadge.textContent = favorites.length;
    try { localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites)); } catch (_) {}
}

function triggerBadgeAnimation(badge) {
    badge.style.transform = "scale(1.4)";
    setTimeout(() => {
        badge.style.transform = "scale(1)";
    }, 300);
}

// 8. SHOPPING CART OPERATION SYSTEMS
// Toggle cart drawer visibility
cartTrigger.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);
document.querySelectorAll(".btn-close-cart-link").forEach(btn => {
    btn.addEventListener("click", closeCart);
});

function openCart() {
    cartDrawer.classList.add("active");
    drawerOverlay.classList.add("active");
}

function closeCart() {
    cartDrawer.classList.remove("active");
    drawerOverlay.classList.remove("active");
}

// Add menu item to cart
function addToCart(id) {
    const menuItem = MENU_DATA.find(item => item.id === id);
    if (!menuItem) return;

    const existingCartItem = cart.find(item => item.id === id);
    if (existingCartItem) {
        existingCartItem.quantity++;
    } else {
        cart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            quantity: 1
        });
    }

    updateCart();
    triggerBadgeAnimation(cartBadge);
    openCart();
}

// Unified helper so the 7 3D Food Collections add items into the same BOSS CAFE cart
function addExternalItem(item) {
    if (!item || !item.id) return;
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: Number(item.price) || 0,
            image: item.image || "image/peakcake.jpg",
            quantity: 1
        });
    }
    updateCart();
    triggerBadgeAnimation(cartBadge);
    openCart();
}

window.BossCafeCart = {
    addExternalItem,
    openCart,
    closeCart,
    getCart: () => cart.slice()
};

// Add special combos to cart
document.querySelectorAll(".add-combo-to-cart").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const comboId = e.target.getAttribute("data-combo-id");
        let comboItem = {
            id: comboId,
            quantity: 1
        };

        if (comboId === "combo-1") {
            comboItem.name = "Coffee & Cake Combo Offer";
            comboItem.price = 315;
            comboItem.image = "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop";
        } else if (comboId === "combo-2") {
            comboItem.name = "Evening Chai Combo Offer";
            comboItem.price = 238;
            comboItem.image = "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?q=80&w=600&auto=format&fit=crop";
        }

        const existingCombo = cart.find(item => item.id === comboId);
        if (existingCombo) {
            existingCombo.quantity++;
        } else {
            cart.push(comboItem);
        }

        updateCart();
        triggerBadgeAnimation(cartBadge);
        openCart();
    });
});

// Add Couple Package to Cart
document.querySelectorAll(".add-package-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const pkg = e.target.getAttribute("data-package");
        let pkgItem = {
            id: `pkg-${pkg}`,
            quantity: 1
        };

        if (pkg === "perfect-date") {
            pkgItem.name = "❤️ The Perfect Date Package";
            pkgItem.price = 499;
            pkgItem.image = "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop";
        } else if (pkg === "coffee-love") {
            pkgItem.name = "❤️ Coffee & Love Couple Package";
            pkgItem.price = 649;
            pkgItem.image = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400&auto=format&fit=crop";
        } else if (pkg === "chai-date") {
            pkgItem.name = "❤️ Chai Date Package";
            pkgItem.price = 399;
            pkgItem.image = "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?q=80&w=400&auto=format&fit=crop";
        }

        const existingPkg = cart.find(item => item.id === pkgItem.id);
        if (existingPkg) {
            existingPkg.quantity++;
        } else {
            cart.push(pkgItem);
        }

        updateCart();
        triggerBadgeAnimation(cartBadge);
        openCart();
    });
});

// Update cart calculations and redrawing elements
function updateCart() {
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch (_) {}
    // Redraw list
    renderCartItems();

    // Calculate totals
    let subtotal = 0;
    let itemCount = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        itemCount += item.quantity;
    });

    const taxAmount = Math.round(subtotal * 0.1); // 10%
    const totalAmount = subtotal + taxAmount;

    cartSubtotal.textContent = `₹${subtotal}`;
    cartTax.textContent = `₹${taxAmount}`;
    cartTotal.textContent = `₹${totalAmount}`;
    cartBadge.textContent = itemCount;

    // Show/hide subtotal box depending on whether cart is empty
    const summaryBox = document.getElementById("cart-summary-box");
    if (cart.length === 0) {
        summaryBox.style.display = "none";
    } else {
        summaryBox.style.display = "block";
    }
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-coffee"></i>
                <p>Your cart is empty. Let's brew something!</p>
                <a href="#menu" class="btn btn-primary btn-sm btn-close-cart-link" onclick="closeCart()">Browse Menu</a>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = "";
    cart.forEach(item => {
        const itemRow = document.createElement("div");
        itemRow.className = "cart-item-row";
        itemRow.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h5>${item.name}</h5>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-cart-item" data-id="${item.id}">
                        <i class="fas fa-trash-alt"></i> Remove
                    </button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    // Attach row button controllers
    document.querySelectorAll(".inc-qty").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const itemId = e.target.getAttribute("data-id");
            changeQty(itemId, 1);
        });
    });

    document.querySelectorAll(".dec-qty").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const itemId = e.target.getAttribute("data-id");
            changeQty(itemId, -1);
        });
    });

    document.querySelectorAll(".remove-cart-item").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const targetBtn = e.target.closest(".remove-cart-item");
            const itemId = targetBtn.getAttribute("data-id");
            removeCartItem(itemId);
        });
    });
}

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeCartItem(id);
    } else {
        updateCart();
    }
}

function removeCartItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Proceed to Checkout Review Modal (does not fake payment success)
const checkoutModal = document.getElementById("checkout-modal");
const checkoutCloseBtn = document.getElementById("checkout-close-btn");
const checkoutItemsList = document.getElementById("checkout-items-list");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutTaxEl = document.getElementById("checkout-tax");
const checkoutTotalEl = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");
const checkoutSlipResult = document.getElementById("checkout-slip-result");

function openCheckoutModal() {
    if (!checkoutModal || cart.length === 0) return;
    closeCart();
    let subtotal = 0;
    checkoutItemsList.innerHTML = "";
    cart.forEach(item => {
        const lineTotal = item.price * item.quantity;
        subtotal += lineTotal;
        const row = document.createElement("div");
        row.className = "checkout-item-line";
        row.innerHTML = `<span>${item.name} × ${item.quantity}</span><strong>₹${lineTotal}</strong>`;
        checkoutItemsList.appendChild(row);
    });
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;
    checkoutSubtotalEl.textContent = `₹${subtotal}`;
    checkoutTaxEl.textContent = `₹${tax}`;
    checkoutTotalEl.textContent = `₹${total}`;
    if (checkoutSlipResult) checkoutSlipResult.hidden = true;
    if (checkoutForm) checkoutForm.hidden = false;
    checkoutModal.classList.add("active");
}

function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.classList.remove("active");
}

proceedOrderBtn.addEventListener("click", openCheckoutModal);
checkoutCloseBtn?.addEventListener("click", closeCheckoutModal);
checkoutModal?.addEventListener("click", (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
});

checkoutForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("chk-name")?.value.trim() || "Guest";
    const mode = document.getElementById("chk-mode")?.value || "Dine-In";
    const refCode = "BOSS-" + String(Math.floor(100000 + Math.random() * 900000));
    checkoutForm.hidden = true;
    if (checkoutSlipResult) {
        checkoutSlipResult.hidden = false;
        checkoutSlipResult.innerHTML = `
            <div class="checkout-notice">
                <strong>Order Request Recorded (${refCode})</strong><br>
                Thank you, ${guestName}! Your ${mode} order summary is saved locally for counter confirmation.
                <br><em>Note: Online payment processing is not connected in this preview; pay directly at the BOSS CAFÉ counter.</em>
            </div>
            <button type="button" class="btn btn-primary btn-block" id="chk-done-btn">Done & Clear Sample Cart</button>
        `;
        document.getElementById("chk-done-btn")?.addEventListener("click", () => {
            cart = [];
            updateCart();
            closeCheckoutModal();
        });
    }
});

// Favorites Modal
const favModal = document.getElementById("favorites-modal");
const favCloseBtn = document.getElementById("fav-close-btn");
const favListBox = document.getElementById("favorites-list");
const favsTriggerBtn = document.getElementById("favs-trigger");

function renderFavoritesModal() {
    if (!favListBox) return;
    if (favorites.length === 0) {
        favListBox.innerHTML = `<p style="color:#bba996;">No favorites saved yet. Tap the heart icon on any menu item to save it here.</p>`;
        return;
    }
    favListBox.innerHTML = "";
    favorites.forEach(fid => {
        const item = MENU_DATA.find(m => m.id === fid);
        if (!item) return;
        const row = document.createElement("div");
        row.className = "fav-item-card";
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="fav-item-info">
                <h5>${item.name}</h5>
                <span>₹${item.price}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-fav-add="${item.id}">Add</button>
            <button type="button" class="boss-modal-close" data-fav-rm="${item.id}" aria-label="Remove">&times;</button>
        `;
        favListBox.appendChild(row);
    });
    favListBox.querySelectorAll("[data-fav-add]").forEach(btn => {
        btn.addEventListener("click", () => {
            favModal?.classList.remove("active");
            addToCart(btn.getAttribute("data-fav-add"));
        });
    });
    favListBox.querySelectorAll("[data-fav-rm]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-fav-rm");
            favorites = favorites.filter(x => x !== id);
            updateFavoritesBadge();
            renderMenu();
            renderFavoritesModal();
        });
    });
}

favsTriggerBtn?.addEventListener("click", () => {
    renderFavoritesModal();
    favModal?.classList.add("active");
});
favCloseBtn?.addEventListener("click", () => favModal?.classList.remove("active"));
favModal?.addEventListener("click", (e) => {
    if (e.target === favModal) favModal.classList.remove("active");
});

// Newsletter & Social / Policy Modal handlers (no dead links)
document.querySelector(".footer-sub-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input[type='email']");
    const msg = document.getElementById("newsletter-feedback");
    if (msg) {
        msg.textContent = `Subscribed ${input?.value || ''} — Watch your inbox for weekend couple specials!`;
        msg.hidden = false;
    }
    e.target.reset();
});

const infoModal = document.getElementById("info-modal");
const infoTitle = document.getElementById("info-modal-title");
const infoBody = document.getElementById("info-modal-body");
const infoCloseBtn = document.getElementById("info-close-btn");

document.querySelectorAll("[data-info-title]").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        if (infoTitle) infoTitle.textContent = link.getAttribute("data-info-title");
        if (infoBody) infoBody.textContent = link.getAttribute("data-info-body");
        infoModal?.classList.add("active");
    });
});
infoCloseBtn?.addEventListener("click", () => infoModal?.classList.remove("active"));
infoModal?.addEventListener("click", (e) => {
    if (e.target === infoModal) infoModal.classList.remove("active");
});

// 9. TABLE EXPERIENCE INTERACTIVE ACTIONS (guarded if removed)
if (tableInfoBox && tableObjects.length) {
    tableObjects.forEach(obj => {
        obj.addEventListener("mouseover", () => {
            const tip = obj.getAttribute("data-tip");
            tableInfoBox.textContent = tip;
            tableInfoBox.classList.add("highlight");
        });

        obj.addEventListener("mouseout", () => {
            tableInfoBox.textContent = "Hover over any item on the table to explore!";
            tableInfoBox.classList.remove("highlight");
        });
    });
}

// 10. MASONRY GALLERY LIGHTBOX ACTIONS
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let activeGalleryIndex = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        activeGalleryIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    const item = galleryItems[activeGalleryIndex];
    const src = item.getAttribute("data-src");
    const caption = item.querySelector(".gallery-hover span").textContent;

    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
}

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    activeGalleryIndex = (activeGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox();
});

lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    activeGalleryIndex = (activeGalleryIndex + 1) % galleryItems.length;
    openLightbox();
});

// 11. TABLE RESERVATION FORM HANDLING
reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("res-name").value;
    const phone = document.getElementById("res-phone").value;
    const date = document.getElementById("res-date").value;
    const time = document.getElementById("res-time").value;
    const seatingSelect = document.getElementById("res-seating");
    const seating = seatingSelect.options[seatingSelect.selectedIndex].text;

    // Populating confirmation values
    confName.textContent = name;
    confDatetime.textContent = `${date} at ${time}`;
    confSeat.textContent = seating;

    // Show confirm dialog modal
    confirmOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
    
    // Clear form inputs
    reservationForm.reset();
});

confirmCloseBtn.addEventListener("click", () => {
    confirmOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
});

// 12. TODAY'S OFFERS COUNTDOWN TIMER
function initCountdown() {
    // Target is end of today (midnight)
    const target = new Date();
    target.setHours(23, 59, 59, 999);

    const hoursEl = document.getElementById("hours");
    const minsEl = document.getElementById("minutes");
    const secsEl = document.getElementById("seconds");

    function updateTimer() {
        const now = new Date();
        const diff = target - now;

        if (diff <= 0) {
            // Reset to tomorrow
            target.setDate(target.getDate() + 1);
            target.setHours(23, 59, 59, 999);
            return;
        }

        const hrs = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        hoursEl.textContent = String(hrs).padStart(2, '0');
        minsEl.textContent = String(mins).padStart(2, '0');
        secsEl.textContent = String(secs).padStart(2, '0');
    }

    updateTimer(); // Immediate run
    setInterval(updateTimer, 1000);
}

// 13. TESTIMONIAL CAROUSEL SLIDER LOGIC (guarded if removed from DOM)
function initTestimonials() {
    const slides = document.querySelectorAll(".testimonial-slide");
    if (!testimonialSlider || !sliderDotsContainer || !slides.length) return;
    sliderDotsContainer.innerHTML = "";

    // Generate dots
    slides.forEach((_, index) => {
        const dot = document.createElement("span");
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute("data-index", index);
        sliderDotsContainer.appendChild(dot);
        
        dot.addEventListener("click", () => {
            activeTestimonialIndex = index;
            showTestimonialSlide();
            resetTestimonialAutoPlay();
        });
    });

    prevTestimonialBtn.addEventListener("click", () => {
        activeTestimonialIndex = (activeTestimonialIndex - 1 + slides.length) % slides.length;
        showTestimonialSlide();
        resetTestimonialAutoPlay();
    });

    nextTestimonialBtn.addEventListener("click", () => {
        activeTestimonialIndex = (activeTestimonialIndex + 1) % slides.length;
        showTestimonialSlide();
        resetTestimonialAutoPlay();
    });

    // Start auto slide
    startTestimonialAutoPlay();
}

function showTestimonialSlide() {
    const slides = document.querySelectorAll(".testimonial-slide");
    const dots = document.querySelectorAll(".dot");
    
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    
    slides[activeTestimonialIndex].classList.add("active");
    dots[activeTestimonialIndex].classList.add("active");
    
    // Shift slider block
    testimonialSlider.style.transform = `translateX(-${activeTestimonialIndex * 100}%)`;
}

function startTestimonialAutoPlay() {
    testimonialAutoPlay = setInterval(() => {
        const slides = document.querySelectorAll(".testimonial-slide");
        activeTestimonialIndex = (activeTestimonialIndex + 1) % slides.length;
        showTestimonialSlide();
    }, 5500);
}

function resetTestimonialAutoPlay() {
    clearInterval(testimonialAutoPlay);
    startTestimonialAutoPlay();
}
