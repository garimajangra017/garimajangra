// 1. Interactive Mouse Aura
const cursorGlow = document.getElementById("cursor-glow");
window.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
});

// 2. High-Performance Stars & Shooting Stars Canvas Engine
const canvas = document.getElementById("stars-canvas");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStars = [];
const numStars = 150;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.8 + 0.3;
        this.alpha = Math.random();
        this.speed = Math.random() * 0.015 + 0.005;
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.color = Math.random() < 0.35 ? "#f3d49b" : "#ffffff";
    }

    update() {
        this.alpha += this.speed * this.dir;
        if (this.alpha >= 1) {
            this.alpha = 1;
            this.dir = -1;
        } else if (this.alpha <= 0.1) {
            this.dir = 1;
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        if (this.size > 1.3) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color;
        } else {
            ctx.shadowBlur = 0;
        }
    }
}

class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * (canvas.height / 2);
        this.len = Math.random() * 80 + 40;
        this.speed = Math.random() * 10 + 6;
        this.size = Math.random() * 1 + 0.1;
        this.active = false;
    }

    trigger() {
        this.reset();
        this.active = true;
    }

    update() {
        if (!this.active) return;
        this.x -= this.speed;
        this.y += this.speed;

        if (this.x < 0 || this.y > canvas.height) {
            this.active = false;
        }
    }

    draw() {
        if (!this.active) return;
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#f3d49b";
        ctx.lineWidth = this.size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.len, this.y - this.len);
        ctx.stroke();
    }
}

// Instantiate Stars
for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
}

for (let i = 0; i < 3; i++) {
    shootingStars.push(new ShootingStar());
}

// Periodically trigger shooting stars
setInterval(() => {
    const star = shootingStars.find(s => !s.active);
    if (star) star.trigger();
}, 3500);

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach(star => {
        star.update();
        star.draw();
    });

    shootingStars.forEach(sStar => {
        sStar.update();
        sStar.draw();
    });

    requestAnimationFrame(animateCanvas);
}

animateCanvas();

// 3. Scroll Animations (Reveal Elements)
const revealElements = document.querySelectorAll(".reveal-on-scroll");

function handleScrollReveal() {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.85) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", handleScrollReveal);
handleScrollReveal();

// 4. Light/Dark Theme Switcher
const themeToggleBtn = document.getElementById("theme-toggle");
const bodyElement = document.body;
const themeIcon = themeToggleBtn.querySelector("i");

const currentTheme = localStorage.getItem("theme");
if (currentTheme === "light") {
    bodyElement.classList.add("light-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggleBtn.addEventListener("click", () => {
    bodyElement.classList.toggle("light-theme");

    if (bodyElement.classList.contains("light-theme")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "light");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "dark");
    }
});

// 5. Dynamic Active Link Highlighting
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 250) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});