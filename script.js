/* ==========================================================================
   FLAMEHOUSE — Main Script
   ========================================================================== */

/* ---------------- DATA ---------------- */
const categories = [
  { name: "Burger", desc: "Flame-grilled, juicy, iconic.", price: "$6.99", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=70" },
  { name: "Pizza", desc: "Stone-baked, stretchy cheese.", price: "$9.99", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=70" },
  { name: "Fried Chicken", desc: "Crispy crunch, spiced coating.", price: "$7.49", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=500&q=70" },
  { name: "Sandwich", desc: "Stacked, fresh, filling.", price: "$5.49", img: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=500&q=70" },
  { name: "French Fries", desc: "Golden, salted, crispy.", price: "$3.49", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=70" },
  { name: "Cold Drinks", desc: "Chilled, fizzy, refreshing.", price: "$1.99", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=70" },
];

const menuItems = [
  { name: "Smoky BBQ Burger", price: 8.99, rating: 5, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=70" },
  { name: "Pepperoni Pizza", price: 10.99, rating: 4, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=70" },
  { name: "Spicy Fried Wings", price: 7.99, rating: 5, img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=500&q=70" },
  { name: "Club Sandwich", price: 6.49, rating: 4, img: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=500&q=70" },
  { name: "Cheesy Fries", price: 4.49, rating: 5, img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=500&q=70" },
  { name: "Classic Cheeseburger", price: 7.49, rating: 4, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=70" },
  { name: "Veggie Wrap", price: 5.99, rating: 4, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=70" },
  { name: "Iced Cola Float", price: 2.99, rating: 5, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=500&q=70" },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=70",
];

const testimonials = [
  { name: "Amelia Ross", review: "Fastest delivery I've ever seen, and the burger was still piping hot!", rating: 5, img: "https://randomuser.me/api/portraits/women/32.jpg" },
  { name: "Daniel Kim", review: "The flame-grilled flavor is unreal. FlameHouse is my weekly go-to now.", rating: 5, img: "https://randomuser.me/api/portraits/men/45.jpg" },
  { name: "Priya Nair", review: "Crispy fries, great prices, and the app makes ordering effortless.", rating: 4, img: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Marcus Lee", review: "Best fried chicken in town, hands down. Never disappoints.", rating: 5, img: "https://randomuser.me/api/portraits/men/22.jpg" },
];

/* ---------------- UTILITIES ---------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

/* ==========================================================================
   1. LOADING SCREEN
   ========================================================================== */
window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("hidden"), 600);
});

/* ==========================================================================
   2. RENDER DYNAMIC CONTENT
   ========================================================================== */
function renderCategories() {
  const grid = $("#categoryGrid");
  grid.innerHTML = categories.map((c, i) => `
    <div class="cat-card glass reveal-up" style="transition-delay:${i * 0.05}s">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
      <span class="cat-price">${c.price}</span>
      <button class="add-btn ripple" data-name="${c.name}" data-price="${c.price}">Add to Cart</button>
    </div>`).join("");
}

function renderMenu() {
  const grid = $("#menuGrid");
  grid.innerHTML = menuItems.map((m, i) => `
    <div class="menu-card glass reveal-up" style="transition-delay:${i * 0.05}s">
      <div class="menu-card-img">
        <img src="${m.img}" alt="${m.name}" loading="lazy">
        <button class="fav-heart" aria-label="Add to favorites">♡</button>
      </div>
      <div class="menu-card-body">
        <h3>${m.name}</h3>
        <div class="stars">${stars(m.rating)}</div>
        <div class="menu-card-footer">
          <span class="price">$${m.price.toFixed(2)}</span>
          <button class="add-btn ripple" data-name="${m.name}" data-price="$${m.price.toFixed(2)}">Add to Cart</button>
        </div>
      </div>
    </div>`).join("");
}

function renderGallery() {
  const grid = $("#galleryGrid");
  grid.innerHTML = galleryImages.map((src, i) => `
    <div class="gallery-item reveal-up" style="transition-delay:${i * 0.04}s">
      <img src="${src}" alt="Gallery image ${i + 1}" loading="lazy">
    </div>`).join("");
}

function renderTestimonials() {
  const slider = $("#testimonialSlider");
  const dots = $("#sliderDots");
  slider.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card glass ${i === 0 ? "active" : ""}" data-index="${i}">
      <img src="${t.img}" alt="${t.name}">
      <p>"${t.review}"</p>
      <div class="stars">${stars(t.rating)}</div>
      <h4>${t.name}</h4>
    </div>`).join("");
  dots.innerHTML = testimonials.map((_, i) => `<span class="dot ${i === 0 ? "active" : ""}" data-index="${i}"></span>`).join("");
}

renderCategories();
renderMenu();
renderGallery();
renderTestimonials();

/* ==========================================================================
   3. NAVBAR: sticky background + mobile toggle + active link highlight
   ========================================================================== */
const navbar = $("#navbar");
const hamburger = $("#hamburger");
const navLinks = $("#navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  toggleBackToTop();
  highlightActiveLink();
  revealOnScroll();
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});
$$(".nav-link").forEach(link => link.addEventListener("click", () => {
  hamburger.classList.remove("active");
  navLinks.classList.remove("active");
}));

function highlightActiveLink() {
  const sections = $$("section[id]");
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  $$(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

/* ==========================================================================
   4. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function revealOnScroll() {
  $$(".reveal, .reveal-up").forEach(el => {
    const trigger = window.innerHeight - 100;
    if (el.getBoundingClientRect().top < trigger) el.classList.add("visible");
  });
}
document.addEventListener("DOMContentLoaded", revealOnScroll);

/* ==========================================================================
   5. TYPING TEXT EFFECT (Hero heading)
   ========================================================================== */
const typedEl = $("#typedText");
const typedPhrase = "Delicious Food Delivered Fast";
let typeIndex = 0;
function typeWriter() {
  if (typeIndex <= typedPhrase.length) {
    typedEl.textContent = typedPhrase.slice(0, typeIndex);
    typeIndex++;
    setTimeout(typeWriter, 70);
  }
}
setTimeout(typeWriter, 900);

/* ==========================================================================
   6. COUNTER ANIMATION (About stats)
   ========================================================================== */
let countersStarted = false;
function runCounters() {
  const statsSection = $("#about");
  if (!statsSection || countersStarted) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.75) {
    countersStarted = true;
    $$(".counter").forEach(counter => {
      const target = +counter.dataset.target;
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 100));
      const tick = () => {
        count += step;
        if (count >= target) { counter.textContent = target.toLocaleString(); return; }
        counter.textContent = count.toLocaleString();
        requestAnimationFrame(tick);
      };
      tick();
    });
  }
}
window.addEventListener("scroll", runCounters);

/* ==========================================================================
   7. COUNTDOWN TIMERS (Special Offers)
   ========================================================================== */
function startCountdown(elId, hoursFromNow) {
  const target = new Date().getTime() + hoursFromNow * 60 * 60 * 1000;
  const el = $(`#${elId}`);
  const nums = el.querySelectorAll(".cd-num");
  function update() {
    const diff = target - new Date().getTime();
    if (diff <= 0) { nums.forEach(n => n.textContent = "00"); return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    [d, h, m, s].forEach((v, i) => nums[i].textContent = String(v).padStart(2, "0"));
  }
  update();
  setInterval(update, 1000);
}
startCountdown("countdown1", 26);
startCountdown("countdown2", 68);
startCountdown("countdown3", 120);

/* ==========================================================================
   8. GALLERY LIGHTBOX
   ========================================================================== */
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
document.addEventListener("click", (e) => {
  const item = e.target.closest(".gallery-item img");
  if (item) {
    lightboxImg.src = item.src;
    lightbox.classList.add("active");
  }
});
$("#lightboxClose").addEventListener("click", () => lightbox.classList.remove("active"));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("active"); });

/* ==========================================================================
   9. TESTIMONIAL AUTO-SLIDING CAROUSEL
   ========================================================================== */
let currentTestimonial = 0;
function showTestimonial(index) {
  $$(".testimonial-card").forEach(c => c.classList.remove("active"));
  $$(".dot").forEach(d => d.classList.remove("active"));
  $(`.testimonial-card[data-index="${index}"]`).classList.add("active");
  $(`.dot[data-index="${index}"]`).classList.add("active");
  currentTestimonial = index;
}
$("#sliderDots").addEventListener("click", (e) => {
  if (e.target.classList.contains("dot")) showTestimonial(+e.target.dataset.index);
});
setInterval(() => showTestimonial((currentTestimonial + 1) % testimonials.length), 5000);

/* ==========================================================================
   10. ADD TO CART + TOAST NOTIFICATION
   ========================================================================== */
let cartCount = 0;
const toast = $("#toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  cartCount++;
  $("#cartCount").textContent = cartCount;
  showToast(`✔ ${btn.dataset.name} added to cart — ${btn.dataset.price}`);
});

/* ==========================================================================
   11. FAVORITE HEART TOGGLE
   ========================================================================== */
document.addEventListener("click", (e) => {
  const heart = e.target.closest(".fav-heart");
  if (!heart) return;
  heart.classList.toggle("active");
  heart.textContent = heart.classList.contains("active") ? "♥" : "♡";
});

/* ==========================================================================
   12. RIPPLE BUTTON EFFECT
   ========================================================================== */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".ripple");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  btn.style.setProperty("--rx", `${e.clientX - rect.left}px`);
  btn.style.setProperty("--ry", `${e.clientY - rect.top}px`);
  btn.classList.remove("animate");
  void btn.offsetWidth; // restart animation
  btn.classList.add("animate");
});

/* ==========================================================================
   13. BACK TO TOP
   ========================================================================== */
const backToTop = $("#backToTop");
function toggleBackToTop() { backToTop.classList.toggle("show", window.scrollY > 500); }
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ==========================================================================
   14. CONTACT FORM VALIDATION
   ========================================================================== */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  const fields = {
    cName: { val: $("#cName").value.trim(), rule: v => v.length >= 2, msg: "Please enter your name." },
    cEmail: { val: $("#cEmail").value.trim(), rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Enter a valid email." },
    cPhone: { val: $("#cPhone").value.trim(), rule: v => /^[0-9+\-\s()]{7,}$/.test(v), msg: "Enter a valid phone number." },
    cMessage: { val: $("#cMessage").value.trim(), rule: v => v.length >= 10, msg: "Message should be at least 10 characters." },
  };
  Object.entries(fields).forEach(([id, f]) => {
    const errEl = $(`#err-${id}`);
    if (!f.rule(f.val)) { errEl.textContent = f.msg; valid = false; }
    else errEl.textContent = "";
  });
  if (valid) {
    showToast("✔ Message sent! We'll get back to you soon.");
    e.target.reset();
  }
});

/* Newsletter form */
$("#newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("✔ Subscribed! Deals are on their way.");
  e.target.reset();
});

/* ==========================================================================
   15. DARK / LIGHT MODE TOGGLE (localStorage persisted)
   ========================================================================== */
const themeToggle = $("#themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("light-mode", theme === "light");
  themeToggle.textContent = theme === "light" ? "☀️" : "🌙";
}
applyTheme(localStorage.getItem("flamehouse-theme") || "dark");
themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light-mode") ? "dark" : "light";
  applyTheme(next);
  localStorage.setItem("flamehouse-theme", next);
});

/* ==========================================================================
   16. SMOOTH SCROLL for internal anchor links
   ========================================================================== */
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId.length > 1) {
      const target = $(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
      }
    }
  });
});

/* Initial run in case content is already in view on load */
revealOnScroll();
runCounters();
