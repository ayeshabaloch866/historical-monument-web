// ------------------- PRELOADER -------------------
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');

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
        "The Blue Mosque of Turkey": "The mosque has a classical Ottoman layout with a central dome surrounded by four semi-domes over the prayer hall. It is fronted by a large courtyard and flanked by six minarets.",
        "The Forbidden City of China": "The Forbidden City was constructed from 1406 to 1420, and was the imperial palace and winter residence of the Emperor of China from the Ming dynasty (since the Yongle Emperor) to the end of the Qing dynasty, between 1420 and 1924.",
        "The Colosseum": "It is the largest ancient amphitheatre ever built, and is the largest standing amphitheatre in the world. Construction began under the Emperor Vespasian ",
        "Shwedagon Pagoda": "Legend holds that the Shwedagon Pagoda was constructed more than 2,500 years ago — while the Buddha was still alive — which would make it the oldest Buddhist stupa in the world.",
        "Mosque Cathedral of Córdoba": "The Great Mosque was constructed in 785 on the orders of Abd al-Rahman I, founder of the Islamic Umayyad Emirate of Córdoba.",
        "Al-Aqsa Mosque": "According to Islamic tradition, a small prayer hall (musalla), what would later become the Al-Aqsa Mosque, was built by Umar, the second caliph of the Rashidun Caliphate.",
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
;

// ------------------- FEEDBACK FORM -------------------
const feedbackForm = document.getElementById('feedbackForm');
// ------------------- AOS ANIMATIONS -------------------
AOS.init({
    duration: 1000,
    once: true
});
