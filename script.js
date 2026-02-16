
// Initialize Lenis
const lenis = new Lenis({
    duration: 1.7,
    smooth: true,
});

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger)
    // gsap code here!

    gsap.from('#title', {
        y: -100,
        opacity: 0,
        ease: 'expo.inOut',
    })

    gsap.from('.bounce', {
        delay: 0.5,
        y: -100,
        opacity: 0,
        ease: 'bounce',
        stagger: 0.5,
        repeat: -1,
        repeatDelay: 2
    })

    gsap.from('.fadeup', {
        y: 100,
        opacity: 0,
        ease: 'expo.inOut',
        stagger: 0.05,
    })

    gsap.to('.sramble-text', {
        scrollTrigger: {
            trigger: "#sec-2",
            start: '10% center',
            delay: 1,
            duration: 3,
            // markers: true,
        },
        scrambleText: "Embark on a journey of discovery and excitement with Traverse Tours. We are not just another travel agency — we are your trusted partners in exploration, committed to crafting unforgettable travel experiences that leave you inspired, refreshed, and enriched.Traverse Tours is dedicated to setting clear goals, prioritizing customer needs, and organizing every travel detail with precision and care. We help you discover new destinations, explore diverse cultures, and create memories that last a lifetime. With a strong focus on quality service and customer satisfaction, we transform every journey into a remarkable adventure.Our travel company provides comprehensive travel solutions for both leisure and corporate clients. From customized holiday tour packages to complete business travel management including MICE (Meetings, Incentives, Conferences, and Events), we deliver seamless services at competitive and affordable prices. Whether domestic or international, Traverse Tours ensures every trip is thoughtfully planned and professionally executed."
    })

    // Plane animation timeline
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: '#plane',
            start: 'center center',
            end: 'bottom+=180% top',
            scrub: true,
            pin: true,
            // markers: true,
        }
    });

    // Section 1 to Section 2: Move right (50vw)
    tl.to('#plane', {
        x: '50vw',
        duration: 1
    })
        // Section 2 to Section 3: Move left (-50vw)
        .to('#plane', {
            x: '-5vw',
            duration: 1
        })
        // Section 3 to Section 4: Move right (50vw)
        .to('#plane', {
            x: '50vw',
            duration: 1
        });

    // ================= NAVIGATION SMOOTH SCROLL =================

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            lenis.scrollTo(targetSection, {
                offset: 0,
                duration: 1.5,
                easing: (t) => 1 - Math.pow(1 - t, 3)
            });
        });
    });


});


// ================= CAPTCHA =================

function generateCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("captchaText").innerText = captcha;
}

generateCaptcha();

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const entered = document.getElementById("captchaInput").value;
    const actual = document.getElementById("captchaText").innerText;

    if (entered === actual) {
        alert("Form Submitted Successfully ✈️");
        this.reset();
        generateCaptcha();
    } else {
        alert("Invalid Captcha ❌");
        generateCaptcha();
    }
});

