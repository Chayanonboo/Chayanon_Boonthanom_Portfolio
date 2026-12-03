document.addEventListener('DOMContentLoaded', () => {
    // Smooth reveal effect for project cards (class-based, so hover effects keep working)
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.add('reveal');
        observer.observe(card);
    });
});
