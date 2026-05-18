
document.addEventListener('DOMContentLoaded', () => {
    const selectBtn = document.querySelector('.btn.btn-red');
    const colorSection = document.querySelector('.color-selector-container');

    if (!selectBtn || !colorSection) return;

    selectBtn.addEventListener('click', (e) => {
    e.preventDefault();


    const headerOffset = 20;
    const targetY = colorSection.getBoundingClientRect().top + window.pageYOffset - headerOffset;

    window.scrollTo({ top: targetY, behavior: 'smooth' });

    const firstColor = colorSection.querySelector('.color-box');
    if (firstColor) firstColor.setAttribute('tabindex', '-1'), firstColor.focus({ preventScroll: true });
});
});



const techSection = document.getElementById('tech-section');
    const glowCard = document.getElementById('glow-card');

    window.addEventListener('scroll', () => {
    const rect = techSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        techSection.classList.add('visible');
        glowCard.classList.add('active');
    }
    });


document.querySelectorAll('.card-block').forEach(card => {
    card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 40px rgba(255, 255, 255, 0.08)';
});

    card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '0 0 30px rgba(0, 0, 0, 0.3)';
});
});

function selectColor(el) {
    document.querySelectorAll('.color-box').forEach(box => {
        box.classList.remove('selected');
    });

    el.classList.add('selected');

    const color = el.getAttribute('data-color');
    const carImage = document.getElementById('carImage');

    // Map each color name to its specific image filename
    const colorImageMap = {
        "red": "Rosso Corsa FERRARI  SF90 STRADALE.png",
        "white": "Bianco Avus FERRARI  SF90 STRADALE.png",
        "blue": "blu-tour-de-france.png",
        "black": "nero-daytona.png",
        "silver": "grigio-silverstone.png",
        "yellow": "giallo-modena.png"
    };

    // Set image if mapping exists
    if (colorImageMap[color]) {
        carImage.src = colorImageMap[color];
    } else {
        console.warn("No image mapped for this color:", color);
    }
}

