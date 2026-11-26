// Анимация появления блоков при прокрутке
const revealElements = document.querySelectorAll(
    '.destinations, .eco-guide, .eco-sos, .eco-pulse, .map-section'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});