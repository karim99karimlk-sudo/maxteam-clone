
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

/* SCROLL EFFECT */
window.addEventListener("scroll", () => {
    const isMobile = window.innerWidth <= MOBILE_WIDTH;

  if (isMobile) {
    // On small screens: always remove scrolled
    header.classList.remove("scrolled");
    header.classList.add("transparent");
    return;
  }
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
    header.classList.remove("transparent");
  } else {
    header.classList.add("transparent");
    header.classList.remove("scrolled");
  }
});

/* MOBILE MENU */
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});



    // Scroll Text Animation
  const line1 = document.querySelector(".line-1");
  const line2 = document.querySelector(".line-2");

  let lastScrollY = window.scrollY;
  let pos = 0;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;

    const speed = delta * 0.3; // adjust smoothness

    pos += speed;

    // line 1 → left on scroll down
    line1.style.transform = `translateX(${-pos}px)`;

    // line 2 → right on scroll down (opposite)
    line2.style.transform = `translateX(${pos}px)`;

    lastScrollY = currentScrollY;
  });


  // Custom Cursor Implementation
const cursor = document.querySelector(".cursor");

const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!isTouchDevice && !prefersReducedMotion && cursor) {
  // Show our custom cursor
  cursor.style.display = "block";

  // Inject CSS to hide the default cursor
  const style = document.createElement("style");
  style.textContent = `
    * {
      cursor: none;
    }
  `;
  document.head.appendChild(style);

  // Position cursor div to cursor position
  document.addEventListener("mousemove", (e) => {
    let x = e.clientX;
    let y = e.clientY;
    cursor.style.left = x + "px";
    cursor.style.top = y + "px";
  });

  // Add 'click' class to cursor on mousedown and remove on mouseup
  document.addEventListener("mousedown", (e) => cursor.classList.add("click"));
  document.addEventListener("mouseup", (e) => cursor.classList.remove("click"));

  // Add 'pressable' class to cursor when hovering certain elements
  const items = document.querySelectorAll("a, button");
  items.forEach((item) => {
    item.addEventListener("mouseover", () => {
      cursor.classList.add("pressable");
    });

    item.addEventListener("mouseleave", () => {
      cursor.classList.remove("pressable");
    });
  });
  
}



  const container = document.querySelector(".scroll-div");
  const lined1 = document.querySelector(".line-d1");
  const lined2 = document.querySelector(".line-d2");

  let pos1 = 0;
  let pos2 = 0;
  let speed = 0.4;
  let rafId = null;

  // Duplicate content for seamless loop
  function duplicate(line) {
    line.innerHTML += line.innerHTML;
  }
  duplicate(lined1);
  duplicate(lined2);

  function animate() {
    pos1 -= speed;
    pos2 += speed;

    const w1 = lined1.scrollWidth / 2;
    const w2 = lined2.scrollWidth / 2;

    // Infinite reset
    if (Math.abs(pos1) >= w1) pos1 = 0;
    if (Math.abs(pos2) >= w2) pos2 = 0;

    lined1.style.transform = `translateX(${pos1}px)`;
    lined2.style.transform = `translateX(${pos2}px)`;

    rafId = requestAnimationFrame(animate);
  }

  function start() {
    if (!rafId) animate();
  }

  function stop() {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  // Desktop hover
  container.addEventListener("mouseenter", stop);
  container.addEventListener("mouseleave", start);

  // Mobile touch (drag)
  let lastX = 0;
  container.addEventListener("touchstart", e => {
    lastX = e.touches[0].clientX;
    stop();
  });

  container.addEventListener("touchmove", e => {
    const currentX = e.touches[0].clientX;
    const delta = currentX - lastX;

    pos1 += delta;
    pos2 -= delta;

    line1.style.transform = `translateX(${pos1}px)`;
    line2.style.transform = `translateX(${pos2}px)`;

    lastX = currentX;
  });

  start();






