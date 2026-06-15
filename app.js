// Al Muhtaram Restaurant - Core Interactive Script

// 1. Signature Dishes Database
const DISHES_DATABASE = [
    {
        id: 1,
        name: "Royal Mutton Mughlai Biryani",
        category: "biryani",
        price: "SAR 75",
        rating: "4.8",
        reviews: "245 reviews",
        image: "assets/images/biryani.png",
        description: "Aromatic basmati rice layered with tender mutton, steeped in Iranian saffron, fresh mint, and caramelized pearl onions.",
        fullDescription: "Inspired by the royal kitchens of the Mughal Empire, this Biryani uses grade-A long-grain basmati rice and fresh local mutton. Layered sequentially and cooked in a sealed copper pot (Dum Pukht method) with high-quality Kashmiri saffron, fresh chopped mint leaves, hand-picked spices, and organic rosewater steam. Served with traditional cucumber mint raita.",
        prepTime: "20 Mins",
        spiceLevel: "Medium-High",
        chefNote: "Our spices are whole-ground fresh daily. Saffron is sourced directly from Iran's finest fields.",
        allergens: "Dairy, Nuts"
    },
    {
        id: 2,
        name: "Kabuli Mutton Pulao",
        category: "pulao",
        price: "SAR 80",
        rating: "4.9",
        reviews: "192 reviews",
        image: "assets/images/pulao.jpeg",
        description: "Steamed long-grain rice topped with sweet caramelized carrots, black raisins, and a slow-cooked tender mutton shank.",
        fullDescription: "A legendary Afghan and Northern Pakistani delicacy. Aromatic basmati rice is cooked in rich mutton broth and crowned with sweet, caramelized carrot juliennes, premium black raisins, and a massive, ultra-tender slow-cooked mutton shank that slides off the bone. Prepared with subtle spices to emphasize the natural flavors of the meat.",
        prepTime: "25 Mins",
        spiceLevel: "Mild",
        chefNote: "Crowned with slivered almonds and roasted pistachios for a crunchy texture contrast.",
        allergens: "Nuts, Gluten (traces)"
    },
    {
        id: 3,
        name: "Peshawari Chicken Handi",
        category: "karahi",
        price: "SAR 65",
        rating: "4.9",
        reviews: "196 reviews",
        image: "assets/images/handi.jpeg",
        description: "Traditional Pakistani chicken handi cooked in a clay pot, garnished with ginger juliennes, green chilies, and fresh coriander.",
        fullDescription: "A legendary Pakistani specialty slow-cooked in a clay handi over high flames. Bone-in tender chicken chunks are simmered in a rich, reduction base of ripe tomatoes, green chilies, garlic, ginger, and black pepper. We use no onions, keeping the gravy pure, thick, and highly concentrated. Garnished with matchstick ginger juliennes and fresh coriander, served sizzling.",
        prepTime: "25 Mins",
        spiceLevel: "High",
        chefNote: "Cooked inside authentic clay handis to lock in maximum moisture and clay flavor. Best eaten with butter naan.",
        allergens: "Dairy"
    },
    {
        id: 4,
        name: "Al Muhtaram Grand BBQ Platter",
        category: "bbq",
        price: "SAR 145",
        rating: "4.9",
        reviews: "312 reviews",
        image: "assets/images/bbq_platter.png",
        description: "A selection of grilled beef kebabs, shish taouk, lamb chops, served sizzling on slate with flatbread and mezze dips.",
        fullDescription: "The ultimate gathering platter showcasing the pinnacle of Arabic fire-grilling. Features two skewers of melt-in-your-mouth beef seekh kebabs, two skewers of saffron-marinated chicken shish taouk, three double-cut premium Australian lamb chops grilled over active wood embers, and grilled seasonal vegetables. Plated on artisanal black slate, served alongside wood-fired flatbread, garlic toum, and creamy hummus.",
        prepTime: "25 Mins",
        spiceLevel: "Medium",
        chefNote: "Grilled over imported olive wood logs for a distinct sweet-smoky aroma and perfect sear.",
        allergens: "Dairy, Gluten"
    },
    {
        id: 5,
        name: "Royal Mint Lemonade",
        category: "drinks",
        price: "SAR 22",
        rating: "4.7",
        reviews: "98 reviews",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600",
        description: "Chilled sparkling lemonade infused with freshly muddled organic mint leaves and crushed ice.",
        fullDescription: "A highly refreshing signature beverage designed to cleanse the palate. Features freshly squeezed local limes muddled with organic spearmint leaves, pure sugar cane syrup, sparkling water, and double-crushed crystal ice. Garnished with a fresh lime wheel and a sprig of mint.",
        prepTime: "5 Mins",
        spiceLevel: "None",
        chefNote: "We add a micro-drop of rose water to enhance the refreshing aroma.",
        allergens: "None"
    },
    {
        id: 6,
        name: "Premium Saffron Cardamom Chai",
        category: "drinks",
        price: "SAR 18",
        rating: "4.8",
        reviews: "142 reviews",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600",
        description: "Slow-brewed black tea infused with premium saffron threads, crushed cardamom pods, and condensed milk.",
        fullDescription: "A warm, comforting Karak-style luxury tea. High-quality black tea leaves are slow-simmered for 30 minutes with fresh cardamom pods, whole cinnamon, and a generous pinch of premium saffron threads. Sweetened with creamy evaporated milk, providing a velvety, rich, and aromatic finish.",
        prepTime: "8 Mins",
        spiceLevel: "None",
        chefNote: "Brewed on a hot sand bed to distribute heat evenly and capture the full aromatic oils of the cardamom.",
        allergens: "Dairy"
    }
];

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initScrollEffects();
    initMobileNav();
    initHeroParticles();
    initHeroSlideshow();
    initSignatureMenu();
    initReservationForm();
    initCounters();
    initBestSeller();
    initGallery();
    initReviewsCarousel();
    initCart();
    initFabMenu();
});

// 2. Loader Logic
function initLoader() {
    const loader = document.getElementById("page-loader");
    const progressBar = document.getElementById("loader-progress-bar");
    let progress = 0;
    
    // Simulate loading progress
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add("fade-out");
                // Trigger scroll triggers check
                checkScrollTriggers();
            }, 500);
        }
        progressBar.style.width = `${progress}%`;
    }, 100);
}

// 3. Scroll Progress and Header Sticky States
function initScrollEffects() {
    const header = document.getElementById("main-header");
    const progressBar = document.getElementById("scroll-progress");
    const scrollTriggers = document.querySelectorAll(".scroll-trigger-up");
    
    // Update scroll progress bar width
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
        
        // Sticky Header Check
        if (scrollTop > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
        
        // Check triggers on scroll
        checkScrollTriggers();
        updateActiveNav();
    });
}

// Check if element is in view to trigger scroll animations
function checkScrollTriggers() {
    const scrollTriggers = document.querySelectorAll(".scroll-trigger-up");
    const triggerBottom = window.innerHeight * 0.85;
    
    scrollTriggers.forEach(trigger => {
        const triggerTop = trigger.getBoundingClientRect().top;
        if (triggerTop < triggerBottom) {
            trigger.classList.add("in-view");
        }
    });
}

// Highlight Navigation Menu based on Scroll Position
function updateActiveNav() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    let currentSectionId = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute("id");
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}` || 
            (currentSectionId === "hero" && link.getAttribute("href") === "#")) {
            link.classList.add("active");
        }
    });
}

// 4. Mobile Drawer Navigation
function initMobileNav() {
    const mobileToggle = document.getElementById("mobile-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerClose = document.getElementById("drawer-close");
    const drawerLinks = document.querySelectorAll(".drawer-link");
    
    mobileToggle.addEventListener("click", () => {
        mobileDrawer.classList.add("open");
    });
    
    drawerClose.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
    });
    
    // Close drawer when link clicked
    drawerLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            mobileDrawer.classList.remove("open");
            
            // Smooth scroll overrides for mobile drawer links
            const targetId = link.getAttribute("href");
            if (targetId === "#") {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const offsetPosition = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 5. Floating Particles Canvas effect on Hero
function initHeroParticles() {
    const canvas = document.getElementById("hero-particles");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    
    // Set Canvas Size
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener("resize", setCanvasSize);
    
    // Particle Blueprints
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * -0.5 - 0.2; // Move upwards
            this.alpha = Math.random() * 0.5 + 0.1;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Loop particles back to bottom if they go off screen
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x < 0 || this.x > canvas.width) {
                this.speedX = -this.speedX;
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            // Luxury Golden Glow Particle
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = "#D4AF37";
            ctx.shadowColor = "#D4AF37";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Initialize Particle array
    function init() {
        particlesArray = [];
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 20000); // Responsive amount
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    
    // Loop animation
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
}

// 6. Signature Menu Dynamism and Category Filtering
function initSignatureMenu() {
    const grid = document.getElementById("dishes-grid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    
    if (!grid) return;
    
    // Initially render all dishes
    renderDishes("all");
    
    // Setup Filter Clicks
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-category");
            
            // Smooth exit animation before filter
            grid.style.opacity = 0;
            grid.style.transform = "translateY(15px)";
            
            setTimeout(() => {
                renderDishes(category);
                grid.style.opacity = 1;
                grid.style.transform = "translateY(0)";
            }, 350);
        });
    });
}

// Render dynamic card templates
function renderDishes(categoryFilter) {
    const grid = document.getElementById("dishes-grid");
    grid.innerHTML = "";
    
    const filteredDishes = categoryFilter === "all" 
        ? DISHES_DATABASE 
        : DISHES_DATABASE.filter(dish => dish.category === categoryFilter);
        
    filteredDishes.forEach(dish => {
        const starsHtml = Array(5).fill("").map((_, idx) => {
            const val = parseFloat(dish.rating);
            if (idx + 1 <= Math.floor(val)) {
                return '<i class="fa-solid fa-star"></i>';
            } else if (idx < val) {
                return '<i class="fa-solid fa-star-half-stroke"></i>';
            } else {
                return '<i class="fa-regular fa-star"></i>';
            }
        }).join("");

        const card = document.createElement("div");
        card.className = "food-card scroll-trigger-up in-view";
        card.setAttribute("data-dish-id", dish.id);
        
        card.innerHTML = `
            <div class="food-card-img-box">
                <img src="${dish.image}" alt="${dish.name}" class="food-card-img" onerror="this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'">
                <div class="food-card-overlay">
                    <button class="btn btn-gold modal-trigger" onclick="openDishModal(${dish.id})">Discover Details</button>
                </div>
                <div class="food-card-price-badge">${dish.price}</div>
            </div>
            <div class="food-card-content">
                <span class="food-card-cat">${dish.category.replace("-", " & ")}</span>
                <div class="food-card-header">
                    <h3 class="food-card-title">${dish.name}</h3>
                </div>
                <div class="food-card-rating">
                    ${starsHtml}
                    <span>(${dish.rating})</span>
                </div>
                <p class="food-card-desc">${dish.description}</p>
                <div class="food-card-footer">
                    <div class="food-card-specs">
                        <span><i class="fa-regular fa-clock"></i> ${dish.prepTime}</span>
                        <span><i class="fa-solid fa-pepper-hot"></i> ${dish.spiceLevel}</span>
                    </div>
                    <button class="btn-card-action" onclick="orderDish(${dish.id})">
                        <span>Add</span>
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 7. Modal Control Actions
const modal = document.getElementById("dish-modal");
const closeBtn = document.getElementById("modal-close");
const backdrop = document.getElementById("modal-backdrop");

function openDishModal(dishId) {
    const dish = DISHES_DATABASE.find(d => d.id === dishId);
    if (!dish) return;
    
    // Fill details
    document.getElementById("modal-dish-img").src = dish.image;
    document.getElementById("modal-dish-img").alt = dish.name;
    document.getElementById("modal-dish-price").innerText = dish.price;
    document.getElementById("modal-dish-cat").innerText = dish.category.replace("-", " & ");
    document.getElementById("modal-dish-title").innerText = dish.name;
    document.getElementById("modal-dish-desc").innerText = dish.fullDescription;
    document.getElementById("modal-dish-time").innerText = dish.prepTime;
    document.getElementById("modal-dish-spice").innerText = dish.spiceLevel;
    document.getElementById("modal-dish-chef").innerText = dish.chefNote;
    document.getElementById("modal-dish-rating-val").innerText = `(${dish.rating})`;
    
    // Allergens control
    const allergensText = document.getElementById("modal-dish-allergens");
    allergensText.innerText = dish.allergens || "None";
    
    // Stars in Modal
    const starsContainer = document.getElementById("modal-dish-stars");
    starsContainer.innerHTML = "";
    const val = parseFloat(dish.rating);
    for (let i = 0; i < 5; i++) {
        const star = document.createElement("i");
        if (i + 1 <= Math.floor(val)) {
            star.className = "fa-solid fa-star";
        } else if (i < val) {
            star.className = "fa-solid fa-star-half-stroke";
        } else {
            star.className = "fa-regular fa-star";
        }
        starsContainer.appendChild(star);
    }
    
    // Setup buy button inside modal
    const orderBtn = document.getElementById("modal-order-btn");
    orderBtn.onclick = () => {
        orderDish(dish.id);
        closeDishModal();
    };

    modal.classList.add("open");
    document.body.style.overflow = "hidden"; // Disable scroll when modal active
}

function closeDishModal() {
    modal.classList.remove("open");
    document.body.style.overflow = ""; // Restore scroll
}

if (closeBtn) closeBtn.addEventListener("click", closeDishModal);
if (backdrop) backdrop.addEventListener("click", closeDishModal);

// Close modal on ESC key
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
        closeDishModal();
    }
});

// Expose modal trigger to global window for HTML inline onclick
window.openDishModal = openDishModal;

// 8. Order / Experience addition simulator
function orderDish(dishId) {
    const dish = DISHES_DATABASE.find(d => d.id === dishId);
    if (!dish) return;
    
    showToast(`Added ${dish.name} to your Culinary Experience!`);
}
window.orderDish = orderDish;

// 9. Reservation Form Booking simulator
function initReservationForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;
    
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById("booking-date");
    if (dateInput) {
        dateInput.min = tomorrow.toISOString().split("T")[0];
        dateInput.value = tomorrow.toISOString().split("T")[0];
    }
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById("submit-booking");
        const originalText = submitBtn.innerHTML;
        
        // Simulating booking request transmission
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Verifying Table availability...</span>';
        
        setTimeout(() => {
            const guestName = document.getElementById("booking-name").value;
            const guestCount = document.getElementById("booking-guests").value;
            const area = document.getElementById("dining-area").value.replace("-", " ");
            
            showToast(`Table reserved successfully for ${guestName} (${guestCount} guests in ${area})!`);
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            form.reset();
            
            // Set date back to default tomorrow
            if (dateInput) {
                dateInput.value = tomorrow.toISOString().split("T")[0];
            }
        }, 1800);
    });
}

// 10. Luxury Toast Notifications
function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Automatically fade out after 4 seconds
    setTimeout(() => {
        toast.style.animation = "toastFadeOut 0.5s forwards ease-in-out";
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 4000);
}

// Add toast fade-out animation dynamically if not in css
if (!document.getElementById("toast-animation-style")) {
    const style = document.createElement("style");
    style.id = "toast-animation-style";
    style.innerHTML = `
        @keyframes toastFadeOut {
            to {
                opacity: 0;
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// 11. Counters Counting Up Animation
function initCounters() {
    const counterNumbers = document.querySelectorAll(".counter-number");
    if (counterNumbers.length === 0) return;
    
    const countUp = (element) => {
        const target = parseInt(element.getAttribute("data-target"), 10);
        let current = 0;
        const duration = 2000; // 2 seconds total animation duration
        const stepTime = 15; // 15ms interval
        const steps = duration / stepTime;
        const increment = Math.ceil(target / steps);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.innerText = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.innerText = current.toLocaleString();
            }
        }, stepTime);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                if (!number.classList.contains("counted")) {
                    number.classList.add("counted");
                    countUp(number);
                }
            }
        });
    }, { threshold: 0.2 });
    
    counterNumbers.forEach(num => observer.observe(num));
}

// 12. Best-Seller Spotlight & Parallax
const BBQ_DATABASE = [
    {
        id: 1,
        name: "Melt-In-Mouth Malai Boti",
        category: "Charcoal BBQ",
        price: "SAR 48",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800",
        recommendation: "Melt-in-your-mouth texture. Prepared with fresh double cream, raw papaya, and mild green cardamoms. Pairing recommendation: Garlic Naan & Mint Chutney.",
        description: "Boneless chicken cubes slow-marinated in thick curd, heavy dairy cream, white pepper, and mace powder, charcoal-grilled to golden perfection on iron skewers."
    },
    {
        id: 2,
        name: "Charcoal Chicken Tikka",
        category: "Charcoal BBQ",
        price: "SAR 42",
        image: "assets/images/chicken tandoori boti.jpeg",
        recommendation: "Classic Lahori hot blend. Charcoal-charred for authentic taste. Searing recommendation: Squeeze fresh lemon juice on top immediately before eating.",
        description: "Quarter chicken (leg or beef) marinated in spicy red yogurt marinade, infused with garlic paste, ginger pulp, vinegar, and hot red peppers, grilled over glowing embers."
    },
    {
        id: 3,
        name: "Silky Reshmi Kebab",
        category: "Charcoal BBQ",
        price: "SAR 45",
        image: "assets/images/rashmi kebab.jpeg",
        recommendation: "Silky, delicate texture. Best paired with fresh mint salad and cold cucumber yogurt dip.",
        description: "Minced chicken breast mixed with eggs, cream, green chilies, cilantro, and fresh cardamom seeds, pressed onto wide skewers and flame-kissed to a velvet texture."
    },
    {
        id: 4,
        name: "Royal Beef Seekh Kabab",
        category: "Charcoal BBQ",
        price: "SAR 52",
        image: "https://images.unsplash.com/photo-1628294895522-63fc34a83617?auto=format&fit=crop&q=80&w=800",
        recommendation: "Spicy and robust. Wood-fire smoked for intense depth. Chef Tip: Eat hot off the grill with butter-brushed flatbread.",
        description: "Gourmet minced beef combined with grated onions, fresh mint leaves, green coriander, and fresh-ground warm spices, grilled over active olive wood charcoal."
    },
    {
        id: 5,
        name: "Tender Bihari Boti",
        category: "Charcoal BBQ",
        price: "SAR 55",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
        recommendation: "Slow-marinated for 36 hours. Ultra-tender melt-in-mouth cuts. Pairing recommendation: Paratha & sliced raw onions.",
        description: "Paper-thin ribbons of beef tenderloin marinated in raw papaya, heavy mustard oil, roasted chickpea flour, and traditional Bihari warm spice seasoning, cooked on slow coals."
    }
];

function initBestSeller() {
    const spotlightItems = document.querySelectorAll(".spotlight-item");
    const displayPanel = document.getElementById("spotlight-display-panel");
    const bgParallax = document.getElementById("best-seller-bg");
    const orderBtn = document.getElementById("spotlight-order-btn");
    
    if (spotlightItems.length === 0) return;
    
    // Selection Clicks
    spotlightItems.forEach(item => {
        item.addEventListener("click", () => {
            if (item.classList.contains("active")) return;
            
            spotlightItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            const bbqId = parseInt(item.getAttribute("data-bbq-id"), 10);
            const data = BBQ_DATABASE.find(b => b.id === bbqId);
            
            if (data) {
                // Trigger flash/spotlight reveal animation on panel
                displayPanel.style.opacity = 0;
                displayPanel.style.transform = "scale(0.98) translateY(10px)";
                
                setTimeout(() => {
                    // Update content
                    document.getElementById("spotlight-active-img").src = data.image;
                    document.getElementById("spotlight-active-img").alt = data.name;
                    document.getElementById("spotlight-active-cat").innerText = data.category;
                    document.getElementById("spotlight-active-title").innerText = data.name;
                    document.getElementById("spotlight-active-rec").innerText = `"${data.recommendation}"`;
                    document.getElementById("spotlight-active-desc").innerText = data.description;
                    document.getElementById("spotlight-active-price").innerText = data.price;
                    
                    // Reveal panel
                    displayPanel.style.opacity = 1;
                    displayPanel.style.transform = "scale(1) translateY(0)";
                }, 300);
            }
        });
    });
    
    // Parallax background scroll effect
    window.addEventListener("scroll", () => {
        if (!bgParallax) return;
        const section = document.getElementById("best-seller");
        if (!section) return;
        
        const rect = section.getBoundingClientRect();
        const scrollOffset = window.scrollY;
        const sectionTop = section.offsetTop;
        const windowHeight = window.innerHeight;
        
        // Only calculate parallax if section is in viewport
        if (rect.top < windowHeight && rect.bottom > 0) {
            const relativeScroll = scrollOffset - sectionTop;
            const yPos = -(relativeScroll * 0.12); // Adjust multiplier for strength
            bgParallax.style.transform = `translateY(${yPos}px)`;
        }
    });

    // Add to Experience action
    if (orderBtn) {
        orderBtn.addEventListener("click", () => {
            const activeItem = document.querySelector(".spotlight-item.active");
            if (activeItem) {
                const bbqId = parseInt(activeItem.getAttribute("data-bbq-id"), 10);
                orderBbq(bbqId);
            } else {
                const activeTitle = document.getElementById("spotlight-active-title").innerText;
                const bbq = BBQ_DATABASE.find(b => b.name === activeTitle);
                if (bbq) {
                    orderBbq(bbq.id);
                } else {
                    showToast(`Added ${activeTitle} to your Culinary Experience!`);
                }
            }
        });
    }
}

// 13. Luxury Gallery Masonry and Lightbox
const GALLERY_DATABASE = [
    {
        id: 1,
        category: "bbq",
        image: "assets/images/bbq_platter.png",
        title: "The Grand Grill Platter",
        caption: "A royal selection of Australian lamb chops, beef seekh kebabs, and shish taouk skewered over active wood embers."
    },
    {
        id: 2,
        category: "bbq",
        image: "assets/images/chicken tandoori boti.jpeg",
        title: "Wood-Fired Chicken Tikka",
        caption: "Succulent chicken chunks marinated in a spicy red yogurt blend, skewered and seared over natural flames."
    },
    {
        id: 3,
        category: "bbq",
        image: "assets/images/authentic rashmi kebab.jpeg",
        title: "Silky Reshmi Kebab",
        caption: "Delicate skewered chicken mince mixed with cardamom, cream, and green chilies, flame-kissed to a velvet texture."
    },
    {
        id: 4,
        category: "biryani",
        image: "assets/images/biryani.png",
        title: "Royal Mughlai Biryani",
        caption: "Heirloom basmati rice infused with Iranian saffron threads and organic rosewater steam, layered with spiced lamb."
    },
    {
        id: 5,
        category: "biryani",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800",
        title: "Pakistani Chicken Biryani",
        caption: "Aromatic basmati rice cooked with spicy chicken curry, dried plums, and garnished with fresh lemon."
    },
    {
        id: 6,
        category: "biryani",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800",
        title: "Saffron Dum Biryani",
        caption: "Slow-cooked saffron rice layered with tender marinated meat, sealed under a dough cover for ultimate steam infusion."
    },
    {
        id: 7,
        category: "pulao",
        image: "assets/images/pulao.jpeg",
        title: "Kabuli Mutton Pulao",
        caption: "Steamed seasoned long-grain rice topped with sweet carrot strips, dark raisins, and slow-cooked mutton shanks."
    },
    {
        id: 8,
        category: "pulao",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800",
        title: "Royal Lamb Mandi Rice",
        caption: "Traditional pit-cooked tender lamb served over a bed of fragrant yellow rice, loaded with roasted nuts."
    },
    {
        id: 9,
        category: "pulao",
        image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800",
        title: "Yakhni Pulao Feast",
        caption: "Rice boiled in a concentrated bone-marrow mutton stock with whole spices, creating a delicate, aromatic dish."
    },
    {
        id: 10,
        category: "interior",
        image: "assets/images/interior.png",
        title: "The Royal Dining Hall",
        caption: "Upscale interior design featuring emerald green velvet seating, custom geometric brass chandeliers, and warm candlelight."
    },
    {
        id: 11,
        category: "interior",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
        title: "Modern Arabic Archways",
        caption: "Elegant geometric pillars, warm golden wall sconces, and private luxury family cabins built for discretion."
    },
    {
        id: 12,
        category: "interior",
        image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800",
        title: "Candlelit Luxury Lounge",
        caption: "Soft amber lighting, marble table surfaces, and customized seating, creating a tranquil 5-star atmosphere."
    },
    {
        id: 13,
        category: "family",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
        title: "Private Family Cabin Dining",
        caption: "Beautifully decorated closed cabins styled with traditional carpets, low seating options, and ambient golden glow."
    },
    {
        id: 14,
        category: "family",
        image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&q=80&w=800",
        title: "The Family Banquet Table",
        caption: "A long luxury dining arrangement set for large family gatherings, complete with linen napkins and bronze plates."
    },
    {
        id: 15,
        category: "family",
        image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800",
        title: "Grand Gathering Feast",
        caption: "Celebrating togetherness with family platters spread across a premium, spacious dining layout."
    },
    {
        id: 16,
        category: "kitchen",
        image: "assets/images/chef.png",
        title: "The Art of Plating",
        caption: "Executive Chef Al-Muhtaram assembling a fine-dining creation using hand-plucked microgreens and edible petals."
    },
    {
        id: 17,
        category: "kitchen",
        image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=800",
        title: "Open Pit Fire Grill Station",
        caption: "Our master grillers searing skewered kebabs over red-hot charcoal, infusing distinct smoky notes."
    },
    {
        id: 18,
        category: "kitchen",
        image: "assets/images/handi.jpeg",
        title: "Artisanal Handi Preparation",
        caption: "Traditional Peshawari Chicken Handi slow-simmering inside custom hand-carved clay vessels."
    }
];

function initGallery() {
    const masonry = document.getElementById("gallery-masonry-grid");
    const filterButtons = document.querySelectorAll(".gallery-filter-btn");
    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const backdrop = document.getElementById("lightbox-backdrop");
    
    if (!masonry) return;
    
    let activeCategory = "all";
    let filteredImages = [...GALLERY_DATABASE];
    let activeIndex = 0;
    
    // Initial Render
    renderGallery();
    
    // Render Function
    function renderGallery() {
        masonry.innerHTML = "";
        filteredImages = activeCategory === "all"
            ? GALLERY_DATABASE
            : GALLERY_DATABASE.filter(item => item.category === activeCategory);
            
        filteredImages.forEach((item, idx) => {
            const galleryItem = document.createElement("div");
            // Set masonry aspect ratio classes based on index to create offset layout
            // item heights: short (ratio 1:1), tall (ratio 4:5), medium (ratio 3:2)
            let heightClass = "masonry-medium";
            if (idx % 3 === 0) heightClass = "masonry-tall";
            else if (idx % 3 === 1) heightClass = "masonry-short";
            
            galleryItem.className = `gallery-masonry-item ${heightClass} reveal`;
            galleryItem.style.animationDelay = `${idx * 0.06}s`;
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="gallery-masonry-img" onerror="this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'">
                <div class="gallery-masonry-hover">
                    <div class="gallery-item-details">
                        <span class="gallery-item-tag">${item.category === 'interior' ? 'Restaurant Interior' : item.category.toUpperCase()}</span>
                        <h4>${item.title}</h4>
                        <p>${item.caption}</p>
                    </div>
                </div>
            `;
            
            // Click to trigger Lightbox
            galleryItem.addEventListener("click", () => {
                openLightbox(idx);
            });
            
            masonry.appendChild(galleryItem);
        });
    }
    
    // Filter Clicks
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            activeCategory = btn.getAttribute("data-gallery-cat");
            
            masonry.style.opacity = 0;
            masonry.style.transform = "translateY(15px)";
            
            setTimeout(() => {
                renderGallery();
                masonry.style.opacity = 1;
                masonry.style.transform = "translateY(0)";
            }, 350);
        });
    });
    
    // Lightbox Control Functions
    function openLightbox(index) {
        activeIndex = index;
        updateLightboxImage();
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden"; // disable scroll
    }
    
    function closeLightbox() {
        lightbox.classList.remove("open");
        document.body.style.overflow = ""; // restore scroll
    }
    
    function updateLightboxImage() {
        const data = filteredImages[activeIndex];
        if (data) {
            lightboxImg.style.opacity = 0;
            lightboxImg.style.transform = "scale(0.95)";
            
            setTimeout(() => {
                lightboxImg.src = data.image;
                lightboxImg.alt = data.title;
                lightboxCaption.innerHTML = `<h4>${data.title}</h4><p>${data.caption}</p>`;
                lightboxImg.style.opacity = 1;
                lightboxImg.style.transform = "scale(1)";
            }, 200);
        }
    }
    
    function showNextImage() {
        activeIndex = (activeIndex + 1) % filteredImages.length;
        updateLightboxImage();
    }
    
    function showPrevImage() {
        activeIndex = (activeIndex - 1 + filteredImages.length) % filteredImages.length;
        updateLightboxImage();
    }
    
    // Event listeners
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    if (nextBtn) nextBtn.addEventListener("click", showNextImage);
    if (prevBtn) prevBtn.addEventListener("click", showPrevImage);
    // Key bindings
    window.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("open")) return;
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowRight") showNextImage();
        else if (e.key === "ArrowLeft") showPrevImage();
    });
}

// 14. Luxury Customer Reviews Carousel
function initReviewsCarousel() {
    const track = document.getElementById("reviews-track");
    const cards = document.querySelectorAll("#reviews-track .review-card");
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");
    const dotsContainer = document.getElementById("reviews-dots");

    if (!track || cards.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

    let currentIndex = 0;
    let itemsPerView = getItemsPerView();
    let maxIndex = Math.max(0, cards.length - itemsPerView);
    let autoSlideInterval;
    const slideDuration = 5000; // Auto slide every 5 seconds

    // Initialize dots and position
    renderDots();
    updateCarousel();

    // Event listeners
    prevBtn.addEventListener("click", () => {
        slidePrev();
        resetAutoSlide();
    });

    nextBtn.addEventListener("click", () => {
        slideNext();
        resetAutoSlide();
    });

    // Auto-sliding loop
    startAutoSlide();

    // Pause on hover
    const carouselContainer = document.querySelector(".reviews-carousel-container");
    if (carouselContainer) {
        carouselContainer.addEventListener("mouseenter", stopAutoSlide);
        carouselContainer.addEventListener("mouseleave", startAutoSlide);
    }

    // Handle window resize dynamically
    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const prevItems = itemsPerView;
            itemsPerView = getItemsPerView();
            
            if (prevItems !== itemsPerView) {
                maxIndex = Math.max(0, cards.length - itemsPerView);
                if (currentIndex > maxIndex) {
                    currentIndex = maxIndex;
                }
                renderDots();
                updateCarousel();
            } else {
                updateCarousel();
            }
        }, 100);
    });

    // Helper: get visible items per viewport
    function getItemsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    // Helper: render navigation dots
    function renderDots() {
        dotsContainer.innerHTML = "";
        const dotsCount = cards.length - itemsPerView + 1;
        if (dotsCount <= 1) return; // No need for dots if all items fit

        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement("div");
            dot.className = "reviews-dot";
            if (i === currentIndex) dot.classList.add("active");
            
            dot.addEventListener("click", () => {
                currentIndex = i;
                updateCarousel();
                resetAutoSlide();
            });
            dotsContainer.appendChild(dot);
        }
    }

    // Helper: update carousel offset and active dot
    function updateCarousel() {
        const cardStyle = window.getComputedStyle(cards[0]);
        const cardWidth = cards[0].getBoundingClientRect().width;
        const marginRight = parseFloat(cardStyle.marginRight) || 0;
        
        // Calculate offset (width + spacing)
        const offset = currentIndex * (cardWidth + marginRight);
        track.style.transform = `translateX(-${offset}px)`;

        // Update active dot
        const dots = dotsContainer.querySelectorAll(".reviews-dot");
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    function slideNext() {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Wrap around to start
        }
        updateCarousel();
    }

    function slidePrev() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Wrap around to end
        }
        updateCarousel();
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(slideNext, slideDuration);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }
    function resetAutoSlide() {
        startAutoSlide();
    }
}

// 15. Luxury Hero Background Slideshow with PNG/JPG Fallback
function initHeroSlideshow() {
    const slidesContainer = document.getElementById("hero-slides");
    if (!slidesContainer) return;

    const images = ["mybackground1", "mybackground2", "mybackground3"];
    const verifiedUrls = [];
    let loadCounter = 0;

    function resolveImage(imageName, callback) {
        const webpUrl = `assets/images/${imageName}.webp`;
        const pngUrl = `assets/images/${imageName}.png`;
        const jpgUrl = `assets/images/${imageName}.jpg`;
        
        // Try WebP first (since user uploaded hero1.webp, hero2.webp, hero3.webp)
        const img = new Image();
        img.src = webpUrl;
        
        img.onload = () => {
            callback(webpUrl);
        };
        
        img.onerror = () => {
            // WebP failed, try PNG
            const imgPng = new Image();
            imgPng.src = pngUrl;
            
            imgPng.onload = () => {
                callback(pngUrl);
            };
            
            imgPng.onerror = () => {
                // PNG failed, try JPG
                const imgFallback = new Image();
                imgFallback.src = jpgUrl;
                
                imgFallback.onload = () => {
                    callback(jpgUrl);
                };
                
                imgFallback.onerror = () => {
                    callback(`https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920`);
                };
            };
        };
    }

    images.forEach((name, index) => {
        resolveImage(name, (resolvedUrl) => {
            verifiedUrls[index] = resolvedUrl;
            loadCounter++;
            
            if (loadCounter === images.length) {
                createSlides();
            }
        });
    });

    function createSlides() {
        slidesContainer.innerHTML = "";
        const slideNodes = [];
        
        verifiedUrls.forEach((url, index) => {
            const slide = document.createElement("div");
            slide.className = "hero-slide";
            slide.style.backgroundImage = `url('${url}')`;
            
            if (index === 0) {
                slide.classList.add("active");
            }
            
            slidesContainer.appendChild(slide);
            slideNodes.push(slide);
        });

        let activeIdx = 0;
        setInterval(() => {
            const currentSlide = slideNodes[activeIdx];
            currentSlide.classList.remove("active");
            currentSlide.classList.add("prev");

            activeIdx = (activeIdx + 1) % slideNodes.length;
            const nextSlide = slideNodes[activeIdx];
            
            nextSlide.classList.remove("prev");
            nextSlide.classList.add("active");

            setTimeout(() => {
                slideNodes.forEach((slide, idx) => {
                    if (idx !== activeIdx) {
                        slide.classList.remove("prev");
                    }
                });
            }, 1500);
        }, 3000);
    }
}

// 16. Shopping Cart State and Logic
let cart = [];

function initCart() {
    const cartBtn = document.getElementById("floating-cart-btn");
    const cartDrawer = document.getElementById("cart-drawer");
    const closeBtn = document.getElementById("cart-drawer-close");
    
    if (cartBtn && cartDrawer) {
        cartBtn.addEventListener("click", () => {
            cartDrawer.classList.add("open");
        });
    }
    
    if (closeBtn && cartDrawer) {
        closeBtn.addEventListener("click", () => {
            cartDrawer.classList.remove("open");
        });
    }
    
    // Close cart drawer if clicking outside of it
    document.addEventListener("click", (e) => {
        if (cartDrawer && cartDrawer.classList.contains("open")) {
            if (!cartDrawer.contains(e.target) && 
                !cartBtn.contains(e.target) && 
                !e.target.closest(".food-card") && 
                !e.target.closest(".modal-content") && 
                !e.target.closest("#spotlight-order-btn")) {
                cartDrawer.classList.remove("open");
            }
        }
    });

    // Delivery / Pickup toggle tabs
    const deliveryBtn = document.getElementById("type-delivery");
    const pickupBtn = document.getElementById("type-pickup");
    const addressWrapper = document.getElementById("cart-address-wrapper");
    const deliveryFeeRow = document.getElementById("delivery-fee-row");
    
    if (deliveryBtn && pickupBtn) {
        deliveryBtn.addEventListener("click", () => {
            deliveryBtn.classList.add("active");
            pickupBtn.classList.remove("active");
            if (addressWrapper) addressWrapper.style.display = "flex";
            if (deliveryFeeRow) deliveryFeeRow.style.display = "flex";
            updateCartTotals();
        });
        
        pickupBtn.addEventListener("click", () => {
            pickupBtn.classList.add("active");
            deliveryBtn.classList.remove("active");
            if (addressWrapper) addressWrapper.style.display = "none";
            if (deliveryFeeRow) deliveryFeeRow.style.display = "none";
            updateCartTotals();
        });
    }
    
    // WhatsApp checkout
    const whatsappBtn = document.getElementById("whatsapp-checkout-btn");
    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", handleWhatsAppCheckout);
    }
    
    // Place order mock button
    const placeOrderBtn = document.getElementById("checkout-place-order-btn");
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener("click", handleMockCheckout);
    }
    
    // Initial render
    renderCart();
}

function getPriceNumber(priceStr) {
    return parseFloat(priceStr.replace(/[^\d.]/g, '')) || 0;
}

function addItemToCart(item, key) {
    const existing = cart.find(i => i.key === key);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            key: key,
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }
    renderCart();
    
    // Open cart drawer
    const cartDrawer = document.getElementById("cart-drawer");
    if (cartDrawer) {
        cartDrawer.classList.add("open");
    }
}

function renderCart() {
    const listContainer = document.getElementById("cart-items-list");
    const cartBadge = document.getElementById("cart-badge");
    
    if (!listContainer) return;
    
    if (cart.length === 0) {
        listContainer.innerHTML = `
            <div class="cart-empty-message">
                <i class="fa-solid fa-cookie-bite"></i>
                <p>Your cart is empty.</p>
                <span>Begin your culinary experience by adding items from our menu.</span>
            </div>
        `;
        if (cartBadge) cartBadge.innerText = "0";
        updateCartTotals();
        return;
    }
    
    listContainer.innerHTML = "";
    let totalQty = 0;
    
    cart.forEach(item => {
        totalQty += item.quantity;
        
        const card = document.createElement("div");
        card.className = "cart-item";
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'">
            <div class="cart-item-meta">
                <h4>${item.name}</h4>
                <span>${item.price}</span>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn minus-btn" onclick="updateCartQuantity('${item.key}', -1)">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn plus-btn" onclick="updateCartQuantity('${item.key}', 1)">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.key}')" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        listContainer.appendChild(card);
    });
    
    if (cartBadge) {
        cartBadge.innerText = totalQty;
    }
    
    updateCartTotals();
}

function updateCartQuantity(key, change) {
    const item = cart.find(i => i.key === key);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(key);
    } else {
        renderCart();
    }
}

function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    renderCart();
}

function updateCartTotals() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += getPriceNumber(item.price) * item.quantity;
    });
    
    const deliveryBtn = document.getElementById("type-delivery");
    const isDelivery = deliveryBtn ? deliveryBtn.classList.contains("active") : true;
    const deliveryFee = isDelivery ? 15 : 0;
    const grandTotal = subtotal > 0 ? (subtotal + deliveryFee) : 0;
    
    const subtotalEl = document.getElementById("cart-subtotal");
    const grandTotalEl = document.getElementById("cart-grand-total");
    const deliveryFeeEl = document.getElementById("cart-delivery-fee");
    
    if (subtotalEl) subtotalEl.innerText = `SAR ${subtotal}`;
    if (deliveryFeeEl) deliveryFeeEl.innerText = isDelivery ? "SAR 15" : "SAR 0";
    if (grandTotalEl) grandTotalEl.innerText = `SAR ${grandTotal}`;
}

function handleWhatsAppCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty. Please add some dishes first!");
        return;
    }
    
    const deliveryBtn = document.getElementById("type-delivery");
    const isDelivery = deliveryBtn ? deliveryBtn.classList.contains("active") : true;
    const addressInput = document.getElementById("cart-address");
    
    let addressVal = "";
    if (isDelivery) {
        if (addressInput) {
            addressVal = addressInput.value.trim();
        }
        if (!addressVal) {
            showToast("Please enter a delivery address!");
            if (addressInput) addressInput.focus();
            return;
        }
    }
    
    // Compile order message
    let message = `*AL MUHTARAM ORDER*\n`;
    message += `=========================\n\n`;
    
    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemTotal = getPriceNumber(item.price) * item.quantity;
        subtotal += itemTotal;
        message += `${index + 1}. *${item.name}* x ${item.quantity} (${item.price})\n`;
    });
    
    message += `\n=========================\n`;
    message += `*Subtotal:* SAR ${subtotal}\n`;
    
    if (isDelivery) {
        message += `*Method:* Delivery\n`;
        message += `*Delivery Fee:* SAR 15\n`;
        message += `*Address:* ${addressVal}\n`;
        message += `*Total Amount:* SAR ${subtotal + 15}\n`;
    } else {
        message += `*Method:* Pickup (Self-Collection)\n`;
        message += `*Total Amount:* SAR ${subtotal}\n`;
    }
    
    message += `\nThank you for choosing Al Muhtaram!`;
    
    // URL encode and redirect
    const phoneNumber = "923306666332"; // Hostess contact
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
}

function handleMockCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    
    const deliveryBtn = document.getElementById("type-delivery");
    const isDelivery = deliveryBtn ? deliveryBtn.classList.contains("active") : true;
    const addressInput = document.getElementById("cart-address");
    
    if (isDelivery) {
        const addressVal = addressInput ? addressInput.value.trim() : "";
        if (!addressVal) {
            showToast("Please enter a delivery address!");
            if (addressInput) addressInput.focus();
            return;
        }
    }
    
    showToast("Processing your order... Thank you!");
    
    setTimeout(() => {
        showToast("Order placed successfully! (Mock Demo)");
        cart = [];
        renderCart();
        
        // Reset address
        if (addressInput) addressInput.value = "";
        
        // Close drawer
        const cartDrawer = document.getElementById("cart-drawer");
        if (cartDrawer) {
            cartDrawer.classList.remove("open");
        }
    }, 1500);
}

// Modify orderDish simulator to use cart
function orderDish(dishId) {
    const dish = DISHES_DATABASE.find(d => d.id === dishId);
    if (!dish) return;
    
    addItemToCart(dish, "dish_" + dish.id);
    showToast(`Added ${dish.name} to your Culinary Experience!`);
}

function orderBbq(bbqId) {
    const bbq = BBQ_DATABASE.find(b => b.id === bbqId);
    if (!bbq) return;
    
    addItemToCart(bbq, "bbq_" + bbq.id);
    showToast(`Added ${bbq.name} to your Culinary Experience!`);
}

// 17. Floating Action Buttons Interactivity
function initFabMenu() {
    const fabMenu = document.getElementById("fab-menu");
    const fabTrigger = document.getElementById("fab-trigger");
    
    if (fabTrigger && fabMenu) {
        fabTrigger.addEventListener("click", (e) => {
            e.stopPropagation();
            fabMenu.classList.toggle("open");
        });
        
        // Close fab menu when clicking anywhere else on page
        document.addEventListener("click", () => {
            fabMenu.classList.remove("open");
        });
        
        // Close fab menu when clicking a child option
        const fabOptions = fabMenu.querySelectorAll(".fab-option-btn");
        fabOptions.forEach(opt => {
            opt.addEventListener("click", () => {
                fabMenu.classList.remove("open");
            });
        });
    }
}

function triggerOrderNowFab() {
    const cartDrawer = document.getElementById("cart-drawer");
    if (cart.length > 0) {
        if (cartDrawer) cartDrawer.classList.add("open");
    } else {
        const menuSection = document.getElementById("signature-dishes");
        if (menuSection) {
            const offsetPosition = menuSection.offsetTop - 80;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            showToast("Explore our Signature Menu to add items!");
        }
    }
}

// Global exports
window.orderDish = orderDish;
window.orderBbq = orderBbq;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.initCart = initCart;
window.initFabMenu = initFabMenu;
window.triggerOrderNowFab = triggerOrderNowFab;
