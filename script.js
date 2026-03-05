const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Cursor Movement Logic
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows exactly immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay using animate for smooth lerping
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Cursor Hover Effects for static elements
const applyHoverEffect = (element) => {
    element.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.background = 'rgba(187, 134, 252, 0.1)';
        cursorOutline.style.borderColor = '#03dac6';
    });
    element.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.background = 'transparent';
        cursorOutline.style.borderColor = 'rgba(187, 134, 252, 0.6)';
    });
};

document.querySelectorAll('a, button').forEach(applyHoverEffect);

// Dummy Images generated (using relative path as they will be copied to local directory)
const images = [
    'neon_sneaker_1772736040517.png',
    'smart_watch_1772736057899.png',
    'vr_headset_1772736074651.png',
    'neon_headphones_1772736090529.png'
];

const productNames = [
    "Cyber Sneaker",
    "Neon Chrono Watch",
    "Aero VR Headset PRO",
    "Quantum Audio Cans",
    "Holo Step Kicks",
    "Matrix Wrist Link",
    "Neural Vision Goggles",
    "Sonic Pulse Headphones",
    "Titan Smart Link",
    "Void Walker Shoes",
    "Echo Dot Pro",
    "Neo Cyber Shades"
];

const grid = document.getElementById('product-grid');

// Generate exactly 50 products
for(let i = 0; i < 50; i++) {
    // Select image sequentially to make sure all 4 are well distributed
    const randomImage = images[i % images.length];
    
    // Pick a random prefix name and add a fake version number
    const randomName = productNames[Math.floor(Math.random() * productNames.length)] + ` V${Math.floor(Math.random()*10) + 1}`;
    
    // Random price between $49 and $449
    const randomPrice = (Math.random() * 400 + 49).toFixed(2);

    // Create the card
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div class="card-img-wrapper">
            <img src="${randomImage}" alt="${randomName}" class="card-img" loading="lazy">
        </div>
        <div class="card-content">
            <h3 class="card-title">${randomName}</h3>
            <p class="card-price">$${randomPrice}</p>
            <button class="add-to-cart">Add to Cart</button>
        </div>
    `;
    
    // Connect custom cursor hover effect to this newly created card
    applyHoverEffect(card);

    grid.appendChild(card);
}
