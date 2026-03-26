window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("preloader").style.opacity = "0";
        setTimeout(function () {
            document.getElementById("preloader").style.display = "none";
        }, 500);
    }, 800);
});

// Mobile menu toggle
document.getElementById("mobileMenuBtn").addEventListener("click", function () {
    document.querySelector(".nav-links").classList.toggle("active");
});

// Close mobile menu when clicking outside
document.addEventListener("click", function (event) {
    const navLinks = document.querySelector(".nav-links");
    const mobileBtn = document.getElementById("mobileMenuBtn");

    if (
        navLinks.classList.contains("active") &&
        !navLinks.contains(event.target) &&
        !mobileBtn.contains(event.target)
    ) {
        navLinks.classList.remove("active");
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            // Close mobile menu if open
            document.querySelector(".nav-links").classList.remove("active");

            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    });
});

// Active navigation on scroll
window.addEventListener("scroll", function () {
    let sections = document.querySelectorAll("section[id]");
    let scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute("id");
        const navLink = document.querySelector(
            `.nav-links a[href="#${sectionId}"]`,
        );

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLink?.classList.add("active");
        } else {
            navLink?.classList.remove("active");
        }
    });
});

// PARTICLES BACKGROUND (optimized)
(function initParticles() {
    const canvas = document.getElementById("particles");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Optimized number of particles
    const N = Math.min(Math.floor((w * h) / 80000), 80);
    const pts = [];

    for (let i = 0; i < N; i++) {
        pts.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.6 + Math.random() * 1.6,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            alpha: 0.2 + Math.random() * 0.6,
        });
    }

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    window.addEventListener("resize", function () {
        // Update particles on resize
        pts.forEach((p) => {
            if (p.x > w) p.x = w;
            if (p.y > h) p.y = h;
        });
    });

    function draw() {
        ctx.clearRect(0, 0, w, h);

        // Draw particles
        for (let p of pts) {
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around screen
            if (p.x < -20) p.x = w + 20;
            if (p.x > w + 20) p.x = -20;
            if (p.y < -20) p.y = h + 20;
            if (p.y > h + 20) p.y = -20;

            ctx.beginPath();
            ctx.fillStyle = `rgba(34,211,238,${p.alpha * 0.6})`;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        requestAnimationFrame(draw);
    }

    draw();
})();

// Typing / rotating hero heading
(function typing() {
    const el = document.getElementById("typedHeading");
    const texts = ["Hi — I'm Ya Ra", "Front-End Developer", "I build responsive"];
    let ti = 0,
        ci = 0,
        dir = 1,
        delay = 60;

    function step() {
        const txt = texts[ti];
        el.innerHTML = txt.slice(0, ci) + '<span style="opacity:.6">|</span>';
        ci += dir;

        if (ci > txt.length) {
            dir = -1;
            setTimeout(step, 900);
            return;
        }

        if (ci < 0) {
            dir = 1;
            ti = (ti + 1) % texts.length;
            ci = 0;
        }

        setTimeout(step, delay);
    }

    step();
})();

// reveal on scroll (once)
function revealOnce() {
    document.querySelectorAll(".reveal").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnce);

window.addEventListener("load", () => {
    setTimeout(() => {
        document
            .querySelectorAll(".reveal")
            .forEach((el) => el.classList.add("show"));
        animateSkillBars();
    }, 120);
});

// skill bars animation
function animateSkillBars() {
    document.querySelectorAll(".skill-bar > i").forEach((el, idx) => {
        const target = el.getAttribute("data-w") || "70";
        el.style.width = "0%";
        setTimeout(
            () => {
                el.style.transition = "width 900ms cubic-bezier(.2,.9,.2,1)";
                el.style.width = target + "%";
            },
            120 + idx * 90,
        );
    });
}

// Project modal content
function openProj(id) {
    const modal = document.getElementById("modal");
    const content = document.getElementById("modalContent");
    const templates = {
        1: {
            title: "Responsive Portfolio",
            body: "A portfolio built with HTML, CSS and JavaScript. Features responsive grids, animations, a contact form and project modals.",
            tech: "HTML5, CSS, JavaScript, Responsive Design",
            link: "#",
        },
        2: {
            title: "Task Manager",
            body: "React based task manager with localStorage persistence, filters and clean UI.",
            tech: "  CSS Modules",
            link: "#",
        },
        3: {
            title: "Pocket Notes PWA",
            body: "Offline-first notes application with service worker and IndexedDB support.",
            tech: "PWA, IndexedDB, Service Workers",
            link: "#",
        },
        4: {
            title: "Design Showcase",
            body: "Photoshop and Illustrator works — mockups, icon sets and branding assets.",
            tech: "Adobe Photoshop, Adobe Illustrator",
            link: "#",
        },
    };

    const t = templates[id] || {
        title: "Project",
        body: "Details coming soon",
        tech: "",
        link: "#",
    };

    content.innerHTML = `
        <h3 id="modal-title" style="margin:0 0 8px;color:#fff">${t.title}</h3>
        <p style="color:var(--muted); margin-bottom: 15px;">${t.body}</p>
        <div style="margin-bottom: 15px;">
          <strong style="color: var(--accent-a);">Technologies:</strong>
          <span style="color: var(--muted);"> ${t.tech}</span>
        </div>
        ${t.link !== "#" ? `<a href="${t.link}" class="btn" target="_blank" rel="noopener">View Project</a>` : ""}
      `;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal(e) {
    if (
        e &&
        e.target &&
        e.target.classList &&
        e.target.classList.contains("modal")
    ) {
        document.getElementById("modal").classList.remove("show");
        document.getElementById("modal").setAttribute("aria-hidden", "true");
        return;
    }
    document.getElementById("modal").classList.remove("show");
    document.getElementById("modal").setAttribute("aria-hidden", "true");
}

// Form validation
function validateForm(form) {
    const email = form.email.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }

    if (form.message.value.length < 10) {
        alert("Message should be at least 10 characters long");
        return false;
    }

    return true;
}

// contact form submission
function submitForm(e) {
    e.preventDefault();

    if (!validateForm(e.target)) return;

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const data = {
            name: e.target.name.value,
            email: e.target.email.value,
            subject: e.target.subject.value,
            message: e.target.message.value,
        };

        // Success message
        alert(
            "Thank you! Your message has been sent successfully.\n\nI will get back to you soon!",
        );

        // Reset form
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

function fillFake() {
    const fm = document.getElementById("contactForm");
    fm.name.value = "Test User";
    fm.email.value = "test.user@example.com";
    fm.subject.value = "Project inquiry";
    fm.message.value = "Hello Ya Ra, I would like to discuss a frontend project.";
}

// theme toggle (light/dark)
const themeBtn = document.getElementById("toggleTheme");

themeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");

    // Change icon
    themeBtn.textContent = isLight ? "🌙" : "☀";

    // Update aria-pressed
    themeBtn.setAttribute("aria-pressed", String(isLight));

    // Save preference to localStorage
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
    themeBtn.setAttribute("aria-pressed", "true");
}

// quick modal
function openModal(id) {
    if (id === "quickContact") {
        const content = document.getElementById("modalContent");
        content.innerHTML = `
          <h3 style="margin:0 0 8px;color:#fff">Quick message</h3>
          <p style="color:var(--muted)">Demo quick message modal. Use the form to send a message.</p>
          <div style="margin-top: 15px;">
            <a href="#contact" class="btn" onclick="closeModal()">Go to Contact Form</a>
          </div>
        `;
        document.getElementById("modal").classList.add("show");
    }
}

// avatar replay animations
document.getElementById("avatar").addEventListener("click", () => {
    // replay typing
    const el = document.getElementById("typedHeading");
    el.textContent = "";

    (function replay() {
        const texts = [
            "Hi — I'm Ya Ra",
            "Front-End Developer",
            "I build responsive",
        ];
        let ti = 0,
            ci = 0,
            dir = 1;

        function step() {
            const txt = texts[ti];
            el.innerHTML = txt.slice(0, ci) + '<span style="opacity:.6">|</span>';
            ci += dir;

            if (ci > txt.length) {
                dir = -1;
                setTimeout(step, 700);
                return;
            }

            if (ci < 0) {
                dir = 1;
                ti = (ti + 1) % texts.length;
                ci = 0;
            }

            setTimeout(step, 60);
        }

        step();
    })();

    animateSkillBars();
});

// keyboard support for modal close
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

// Initial animations after load
window.addEventListener("load", () => {
    setTimeout(() => {
        document
            .querySelectorAll(".reveal")
            .forEach((el) => el.classList.add("show"));
        animateSkillBars();
    }, 120);
});

// Service Worker Registration (optional PWA feature)
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").then(
            (registration) => {
                console.log("ServiceWorker registration successful");
            },
            (err) => {
                console.log("ServiceWorker registration failed: ", err);
            },
        );
    });
}
// cursor
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 15) + 'px';
    cursor.style.top = (e.clientY - 15) + 'px';
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // 1. مسك العناصر بالـ IDs
    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const messageInput = document.getElementById('userMessage');
    
    let isFormValid = true;

    // 2. التحقق من الاسم
    if (nameInput.value.trim().length < 3) {
        setFieldError(nameInput, "Enter a valid name (min 3 chars)");
        isFormValid = false;
    } else {
        setFieldSuccess(nameInput);
    }

    // 3. التحقق من الإيميل
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        setFieldError(emailInput, "Please enter a valid email address");
        isFormValid = false;
    } else {
        setFieldSuccess(emailInput);
    }

    // 4. التحقق من الرسالة
    if (messageInput.value.trim() === "") {
        setFieldError(messageInput, "Message cannot be empty");
        isFormValid = false;
    } else {
        setFieldSuccess(messageInput);
    }

    // 5. النتيجة النهائية
    if (isFormValid) {
        alert("Awesome Yara! Your message is sent successfully. ✨");
        this.reset(); // تصفير الفورم بعد النجاح
    }
});

// وظائف مساعدة (Helpers)
function setFieldError(input, message) {
    const group = input.parentElement;
    group.classList.add('error-active');
    group.querySelector('.error-msg').innerText = message;
}

function setFieldSuccess(input) {
    const group = input.parentElement;
    group.classList.remove('error-active');
    group.querySelector('.error-msg').innerText = "";
}


document.getElementById('goHomeBtn').addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // دي اللي بتخلي الطلعة ناعمة وتحفة
    });
});


document.getElementById('goHomeBtn').addEventListener('click', function(e) {
    e.preventDefault(); // بيمنع الـ Reload
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // الطلعة الناعمة اللي بتحبيها
    });
    
    // لو المنيو بتاعة الموبايل مفتوحة يقفلها
    document.querySelector(".nav-links").classList.remove("active");
});