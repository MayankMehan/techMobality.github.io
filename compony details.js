let currentSlide = 0;
    const totalSlides = 3;
    const slider = document.getElementById('slider');
    let slideInterval;

function showSlide(index) {
    currentSlide = index;
    slider.style.transform = `translateX(-${currentSlide * 100}vw)`;
}

function moveSlide(direction) {
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    showSlide(currentSlide);
    resetAutoSlide();
}

function autoSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    slideInterval = setInterval(autoSlide, 5000);
}


window.onload = function() {
    slideInterval = setInterval(autoSlide, 5000);
};


