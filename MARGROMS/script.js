document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Advanced Console Greeting
    console.log("%c MARGROMS Portfolio Loaded Successfully! ", "color: #3b82f6; font-weight: bold; font-size: 1.2rem;");
});