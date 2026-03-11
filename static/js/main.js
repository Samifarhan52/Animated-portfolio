gsap.registerPlugin(ScrollTrigger);

// Animate sections as they scroll into view
gsap.utils.toArray('.glass-card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 80%",
        },
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power4.out"
    });
});