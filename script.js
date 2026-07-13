// ===============================
// ECO-LUXE Cleaning Services
// script.js
// ===============================

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// Sticky Header + Progress Bar + Scroll Top Button
const header = document.querySelector("header");
const progress = document.getElementById("progress");
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    // Header shadow
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    // Scroll progress
    const winScroll = document.documentElement.scrollTop;
    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;
    progress.style.width = scrolled + "%";

    // Scroll-to-top button
    if (window.scrollY > 500) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

// Scroll to Top
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Reveal Animation
const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {
            item.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// Counter Animation
const counters = document.querySelectorAll(".counter");

let started = false;

function startCounters() {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    const top = stats.getBoundingClientRect().top;

    if (top < window.innerHeight && !started) {

        started = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 120;

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", startCounters);
window.addEventListener("load", startCounters);

// Smooth Active Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// Floating Hero Card Animation
const card = document.querySelector(".glass-card");

if (card) {

    let direction = 1;

    setInterval(() => {

        card.style.transform =
            direction === 1
                ? "translateY(-8px)"
                : "translateY(8px)";

        direction *= -1;

    }, 1800);

}

// Fade in page
window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const WHATSAPP_NUMBER = "917356071695";

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("cfName").value.trim();
        const phone = document.getElementById("cfPhone").value.trim();
        const message = document.getElementById("cfMessage").value.trim();

        const text =
            "New Enquiry - ECO-LUXE Cleaning\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Message: " + message;

        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(() => {});
        }

        const waUrl =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodeURIComponent(text);

        window.open(waUrl, "_blank");

        contactForm.reset();

    });

}

// Before & After Slider
const baTrack = document.getElementById("baTrack");
const baDotsWrap = document.getElementById("baDots");

if (baTrack && baDotsWrap) {

    const baSlides = Array.from(baTrack.children);

    baSlides.forEach((_, i) => {

        const dot = document.createElement("span");
        if (i === 0) dot.classList.add("is-active");

        dot.addEventListener("click", () => {
            baTrack.scrollTo({
                left: baSlides[i].offsetLeft,
                behavior: "smooth"
            });
        });

        baDotsWrap.appendChild(dot);

    });

    const baDots = Array.from(baDotsWrap.children);
    let baTicking = false;

    baTrack.addEventListener("scroll", () => {

        if (baTicking) return;
        baTicking = true;

        requestAnimationFrame(() => {

            const center = baTrack.scrollLeft + baTrack.clientWidth / 2;
            let closest = 0;
            let closestDist = Infinity;

            baSlides.forEach((slide, i) => {
                const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
                const dist = Math.abs(slideCenter - center);
                if (dist < closestDist) {
                    closestDist = dist;
                    closest = i;
                }
            });

            baDots.forEach((d, i) => d.classList.toggle("is-active", i === closest));
            baTicking = false;

        });

    }, { passive: true });

}
