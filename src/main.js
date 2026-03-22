import './scss/styles.scss';

import 'bootstrap/dist/js/bootstrap.bundle.min.js';

console.log("¡Web de la boda lista!");

//Contador

const weddingDate = new Date('April 25, 2026 17:00:00').getTime();
const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Cálculos de tiempo
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    // Inyectar en el HTML
    document.getElementById('days').innerText = d.toString().padStart(2, '0');
    document.getElementById('hours').innerText = h.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
};
// Ejecutar cada segundo
setInterval(updateCountdown, 1000);
updateCountdown(); // Ejecución inicial

// Manejo del formulario de asistencia
const guestForm = document.getElementById('guestForm');
const confirmationMessage = document.getElementById('confirmationMessage');
const newGuestBtn = document.getElementById('newGuestBtn');

// ⚠️ REEMPLAZA ESTO CON TU URL DE GOOGLE APPS SCRIPT
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbycIlufS1nMEgr-rRnoJ-FVfc-sHXQlore8GMZmxKjcr0vZUJDrFbyjADnV5RB16M_ctA/exec';

guestForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    
    try {
        const response = await fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            body: JSON.stringify({
                firstName: firstName,
                lastName: lastName
            })
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            guestForm.classList.add('d-none');
            confirmationMessage.classList.remove('d-none');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('No se pudo cargar, favor de avisarnos!');
    }
});

newGuestBtn.addEventListener('click', () => {
    guestForm.reset();
    guestForm.classList.remove('d-none');
    confirmationMessage.classList.add('d-none');
});

// Copiar alias al portapapeles
const copyButtons = document.querySelectorAll('.copy-btn');
copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const alias = button.getAttribute('data-alias');

        const copyText = async (text) => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }

            const tmpInput = document.createElement('input');
            tmpInput.style.position = 'absolute';
            tmpInput.style.left = '-9999px';
            tmpInput.value = text;
            document.body.appendChild(tmpInput);
            tmpInput.select();

            try {
                document.execCommand('copy');
                return true;
            } finally {
                document.body.removeChild(tmpInput);
            }
        };

        try {
            const ok = await copyText(alias);
            if (ok) {
                button.textContent = 'Copiado!';
                setTimeout(() => {
                    button.textContent = 'Copiar';
                }, 1500);
            } else {
                throw new Error('fallback copy failure');
            }
        } catch (err) {
            console.error('Error al copiar:', err);
            alert('No se pudo copiar automáticamente; selecciónalo y copia manualmente.');
        }
    });
});