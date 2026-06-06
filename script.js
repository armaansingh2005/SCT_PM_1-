/* ==========================================
   SMARTPARK UX RESEARCH PROJECT
   SCRIPT.JS PART 1
========================================== */

/* ==========================================
   DARK MODE TOGGLE
========================================== */

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    body.classList.add("dark");

    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';

} else {

    themeToggle.innerHTML =
        '<i class="fas fa-moon"></i>';
}

// Toggle Theme

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';
    }
});

/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.innerHTML =
            '<i class="fas fa-xmark"></i>';

    } else {

        menuBtn.innerHTML =
            '<i class="fas fa-bars"></i>';
    }
});

// Close menu when clicking nav item

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.innerHTML =
                '<i class="fas fa-bars"></i>';
        });

    });

/* ==========================================
   HERO EXPLORE BUTTON
========================================== */

const exploreBtn =
    document.getElementById("exploreBtn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", () => {

        const target =
            document.getElementById("problem");

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

}

/* ==========================================
   PERSONA EXPAND / COLLAPSE
========================================== */

const expandButtons =
    document.querySelectorAll(".expand-btn");

expandButtons.forEach(button => {

    button.addEventListener("click", () => {

        const details =
            button.nextElementSibling;

        details.classList.toggle("active");

        if (
            details.classList.contains("active")
        ) {

            button.textContent =
                "Hide Details";

        } else {

            button.textContent =
                "View Details";
        }

    });

});

/* ==========================================
   PERSONA SEARCH
========================================== */

const searchInput =
    document.getElementById("personaSearch");

const personaCards =
    document.querySelectorAll(".persona-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const searchValue =
            searchInput.value.toLowerCase();

        personaCards.forEach(card => {

            const cardText =
                card.textContent.toLowerCase();

            if (
                cardText.includes(searchValue)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";
            }

        });

    });

}

/* ==========================================
   SCROLL TO TOP BUTTON
========================================== */

const scrollTopBtn =
    document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.style.display =
            "flex";

        scrollTopBtn.style.alignItems =
            "center";

        scrollTopBtn.style.justifyContent =
            "center";

    } else {

        scrollTopBtn.style.display =
            "none";
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/* ==========================================
   ACTIVE NAVBAR LINKS
========================================== */

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
            &&
            pageYOffset <
            sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === `#${current}`
        ) {

            link.classList.add("active");
        }

    });

});

/* ==========================================
   NAVBAR SHADOW ON SCROLL
========================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 8px 25px rgba(0,0,0,0.12)";

    } else {

        navbar.style.boxShadow = "none";
    }

});

/* ==========================================
   SECTION BUTTON SMOOTH SCROLL
========================================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (target) {

                    target.scrollIntoView({

                        behavior: "smooth"

                    });
                }

            }
        );

    });

/* ==========================================
   END OF PART 1
========================================== */

/* ==========================================
   SMARTPARK UX RESEARCH PROJECT
   SCRIPT.JS PART 2
========================================== */

/* ==========================================
   ANIMATED COUNTERS
========================================== */

const counters =
    document.querySelectorAll(".counter");

const counterObserver =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target =
                    parseInt(
                        counter.getAttribute(
                            "data-target"
                        )
                    );

                let current = 0;

                const increment =
                    target / 100;

                const updateCounter = () => {

                    if (current < target) {

                        current += increment;

                        counter.textContent =
                            Math.ceil(current);

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.textContent =
                            target;
                    }
                };

                updateCounter();

                counterObserver.unobserve(
                    counter
                );

            }

        });

    }, {
        threshold: 0.5
    });

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ==========================================
   REVEAL ON SCROLL ANIMATION
========================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add(
                    "active"
                );

            }

        });

    }, {
        threshold: 0.15
    });

revealElements.forEach(element => {

    revealObserver.observe(element);

});

/* ==========================================
   PROGRESS BAR ANIMATION
========================================== */

const progressFill =
    document.querySelector(
        ".progress-fill"
    );

const progressObserver =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                progressFill.style.width =
                    "100%";

            }

        });

    }, {
        threshold: 0.5
    });

if (progressFill) {

    progressObserver.observe(
        progressFill.parentElement
    );

}

/* ==========================================
   FLOATING CARD PARALLAX EFFECT
========================================== */

const floatingCard =
    document.querySelector(
        ".floating-card"
    );

window.addEventListener(
    "mousemove",
    (e) => {

        if (!floatingCard) return;

        const x =
            (window.innerWidth / 2 - e.pageX)
            / 40;

        const y =
            (window.innerHeight / 2 - e.pageY)
            / 40;

        floatingCard.style.transform =
            `rotateY(${x}deg)
             rotateX(${-y}deg)`;

    }
);

/* ==========================================
   PERSONA CARD HOVER GLOW
========================================== */

const personaCardsHover =
    document.querySelectorAll(
        ".persona-card"
    );

personaCardsHover.forEach(card => {

    card.addEventListener(
        "mousemove",
        (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            card.style.background =
                `radial-gradient(
                circle at ${x}px ${y}px,
                rgba(37,99,235,0.15),
                transparent 45%
                ),
                var(--card)`;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.background =
                "var(--card)";
        }
    );

});

/* ==========================================
   EMPATHY BOX RIPPLE EFFECT
========================================== */

const empathyBoxes =
    document.querySelectorAll(
        ".empathy-box"
    );

empathyBoxes.forEach(box => {

    box.addEventListener(
        "mouseenter",
        () => {

            box.style.transform =
                "translateY(-12px) scale(1.03)";
        }
    );

    box.addEventListener(
        "mouseleave",
        () => {

            box.style.transform =
                "translateY(0) scale(1)";
        }
    );

});

/* ==========================================
   RANDOM INSIGHT CARD STAGGER EFFECT
========================================== */

const insightCards =
    document.querySelectorAll(
        ".insight-card"
    );

insightCards.forEach(
    (card, index) => {

        card.style.animationDelay =
            `${index * 0.15}s`;
    }
);

/* ==========================================
   HERO BUTTON PULSE
========================================== */

const primaryBtn =
    document.querySelector(
        ".primary-btn"
    );

if (primaryBtn) {

    setInterval(() => {

        primaryBtn.classList.add(
            "pulse"
        );

        setTimeout(() => {

            primaryBtn.classList.remove(
                "pulse"
            );

        }, 1000);

    }, 5000);

}

/* ==========================================
   DYNAMIC CURRENT YEAR
========================================== */

const footerParagraphs =
    document.querySelectorAll("footer p");

const currentYear =
    new Date().getFullYear();

footerParagraphs.forEach(p => {

    if (
        p.textContent.includes("©")
    ) {

        p.textContent =
            `Internship Showcase Project © ${currentYear}`;
    }

});

/* ==========================================
   KEYBOARD SHORTCUTS
========================================== */
/*
   D = Toggle Dark Mode
   T = Scroll To Top
*/

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key.toLowerCase() === "d"
        ) {

            const themeBtn =
                document.getElementById(
                    "themeToggle"
                );

            if (themeBtn) {

                themeBtn.click();
            }

        }

        if (
            event.key.toLowerCase() === "t"
        ) {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        }

    }
);

/* ==========================================
   PAGE LOADER EFFECT
========================================== */

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity =
            "0";

        setTimeout(() => {

            document.body.style.transition =
                "opacity 0.8s ease";

            document.body.style.opacity =
                "1";

        }, 100);

    }
);

/* ==========================================
   PERFORMANCE LOG
========================================== */

console.log(
`
🚗 SmartPark Premium UX Research Project

Features Loaded:
✔ Dark Mode
✔ Animated Counters
✔ Search Personas
✔ Expand Persona Cards
✔ Reveal Animations
✔ Progress Tracking
✔ Scroll To Top
✔ Responsive Design
✔ Premium UI Effects

Ready for Internship Showcase
`
);

/* ==========================================
   END OF SCRIPT
========================================== */