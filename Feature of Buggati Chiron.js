const parts = [
{
    name: "W16 Quad-Turbo Engine",
    img: "Engine of bugati chiron.png",
    desc: "8.0L W16 engine producing 1,479 hp with four turbochargers. The heart of the Chiron."
},
{
    name: "Carbon Ceramic Brakes",
    img: "Carbon Ceramic Brakes for buggati Chiron.png",
    desc: "Ultra-high-performance carbon ceramic brakes ensure unmatched stopping power."
},
{
    name: "Michelin Pilot Sport Cup 2 Tires",
    img: "Michelin Pilot Sport Cup 2.png",
    desc: "Custom-built high-speed tires to withstand 420+ km/h speeds."
},
{
    name: "Titanium Exhaust System",
    img: "Titanium Exhaust System.png",
    desc: "Lightweight titanium exhaust with quad outlets for peak performance."
},
{
    name: "LED Matrix Headlights",
    img: "LED Matrix Headlights.png",
    desc: "Adaptive headlights with signature Bugatti LED design."
},
{
    name: "Carbon Fiber Body",
    img: "carbonbody.png",
    desc: "A full carbon fiber monocoque chassis, strong yet ultra-light."
},
{
    name: "Active Rear Wing",
    img: "spoiler.png",
    desc: "Adjustable spoiler for optimal downforce at high speeds."
},
{
    name: "Luxury Leather Interior",
    img: "Luxury Leather Interior.png",
    desc: "Hand-stitched Italian leather with personalized detailing."
},
{
    name: "Digital Instrument Cluster",
    img: "dashboard.webp",
    desc: "High-res digital dash showing speed, G-force, and navigation."
},
{
    name: "Precision Steering System",
    img: "steering.webp",
    desc: "Responsive, accurate, and engineered for total control."
}
];

const slideContainer = document.getElementById('slide-container');
let currentIndex = 0;


function renderSlides() {
slideContainer.innerHTML = '';
parts.forEach(part => {
    const slide = document.createElement('div');
    slide.classList.add('slide');
    slide.innerHTML = `
        <img src="${part.img}" alt="${part.name}">
        <h2>${part.name}</h2>
        <p>${part.desc}</p>
    `;
    slideContainer.appendChild(slide);
});
}


function updateSlidePosition() {
  slideContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}


document.querySelector('.left-arrow').addEventListener('click', () => {
    currentIndex = (currentIndex === 0) ? parts.length - 1 : currentIndex - 1;
    updateSlidePosition();
});

document.querySelector('.right-arrow').addEventListener('click', () => {
    currentIndex = (currentIndex === parts.length - 1) ? 0 : currentIndex + 1;
    updateSlidePosition();
});


renderSlides();
updateSlidePosition();
