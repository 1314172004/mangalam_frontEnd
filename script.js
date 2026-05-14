// Catalogue Modal Interactivity
const modal = document.getElementById('catalogueModal');
const btn = document.getElementById('requestCatalogueBtn');
const closeBtn = document.querySelector('#catalogueModal .close');
const form = document.getElementById('catalogueForm');

// Open modal
btn.addEventListener('click', () => {
    modal.style.display = 'block';
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    if (email.trim() === '') {
        alert('Please enter your email.');
        return;
    }
    alert('Catalogue request submitted! We will email you shortly.');
    modal.style.display = 'none';
    form.reset();
});

// Expert Modal Interactivity
const expertModal = document.getElementById('expertModal');
const expertBtn = document.getElementById('expertBtn');
const closeExpert = document.querySelector('#expertModal .close');
const expertForm = document.getElementById('expertForm');

// Open modal
expertBtn.addEventListener('click', () => {
    expertModal.style.display = 'block';
});

// Close modal
closeExpert.addEventListener('click', () => {
    expertModal.style.display = 'none';
});

// Close when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === expertModal) {
        expertModal.style.display = 'none';
    }
});

// Form submission
expertForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
        alert('Please fill in required fields.');
        return;
    }

    alert('Thank you! Our expert will contact you soon.');
    expertModal.style.display = 'none';
    expertForm.reset();
});
