// ------------------- PRELOADER -------------------
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    preloader.style.display = 'none';
});

// ------------------- SCROLL TO TOP BUTTON -------------------
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// ------------------- MONUMENT DETAILS MODAL -------------------
function showMonumentDetails(title, description) {
    const modalTitle = document.getElementById('monumentModalTitle');
    const modalBody = document.getElementById('monumentModalBody');
    modalTitle.textContent = title;
    modalBody.textContent = description;
    const modal = new bootstrap.Modal(document.getElementById('monumentModal'));
    modal.show();
}

// ------------------- DOWNLOAD DESCRIPTION -------------------
function downloadDescription(title) {
    const descriptions = {
        "Taj Mahal": "The Taj Mahal is an ivory-white marble mausoleum located in Agra, India...",
        "Golden Temple": "The Golden Temple, also known as Harmandir Sahib, is the holiest shrine of Sikhism...",
        "Red Fort": "The Red Fort is a historic fort in Delhi, India, that served as the main residence of Mughal emperors...",
        "Meenakshi Temple": "Meenakshi Temple is a historic Hindu temple located in Madurai, Tamil Nadu...",
        "Hampi Ruins": "Hampi is an ancient village in Karnataka, India, known for the ruins of Vijayanagara Empire...",
        "Mysore Palace": "The Mysore Palace is a historical palace and royal residence in Mysore, Karnataka...",
        "Konark Sun Temple": "The Konark Sun Temple is a 13th-century CE Sun Temple at Konark in Odisha, India...",
        "Victoria Memorial": "The Victoria Memorial is a large marble building in Kolkata, India, dedicated to Queen Victoria...",
        "Jagannath Temple": "The Jagannath Temple is an important Hindu temple dedicated to Lord Jagannath in Puri, Odisha...",
        "Gateway of India": "The Gateway of India is an arch-monument built in the 20th century in Mumbai...",
        "Ajanta Caves": "The Ajanta Caves are approximately 30 rock-cut Buddhist monuments dating from the 2nd century BCE in Maharashtra...",
        "Ellora Caves": "Ellora is a UNESCO World Heritage Site featuring Hindu, Buddhist, and Jain monuments..."
    };

    const text = descriptions[title] || "Description not available.";
    const blob = new Blob([text], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title}.txt`;
    link.click();
}

// ------------------- LIGHTBOX GALLERY -------------------
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');

function openLightbox(element) {
    const img = element.querySelector('img');
    lightboxContent.innerHTML = `<img src="${img.src}" alt="${img.alt}" style="width:100%; border-radius:8px;">`;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// ------------------- CONTACT FORM -------------------
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('contactSuccess').style.display = 'block';
    contactForm.reset();
});

// ------------------- FEEDBACK FORM -------------------
const feedbackForm = document.getElementById('feedbackForm');
feedbackForm.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('feedbackSuccess').style.display = 'block';
    feedbackForm.reset();
});

// ------------------- AOS ANIMATIONS -------------------
AOS.init({
    duration: 1000,
    once: true
});












