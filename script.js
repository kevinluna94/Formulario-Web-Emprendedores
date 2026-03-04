gsap.registerPlugin(ScrollTrigger);

// Asegurar que todo se vea incluso si hay errores de animación
window.addEventListener('load', () => {
    // Animaciones suaves
    gsap.from('.hero-content', { opacity: 0, y: 80, duration: 1.2, ease: 'power3.out' });
    gsap.from('.hero-overlay', { opacity: 0, duration: 1.5 });

    gsap.from('.intro', {
        scrollTrigger: { trigger: '.intro', start: 'top 85%' },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power2.out'
    });

    gsap.from('.form-parallax', {
        scrollTrigger: { trigger: '.form-parallax', start: 'top 80%' },
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: 'power2.out'
    });

    // Parallax effect for form background
    gsap.to('.form-parallax', {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.form-parallax',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.from('.portfolio h2', {
        scrollTrigger: { trigger: '.portfolio', start: 'top 85%' },
        opacity: 0,
        y: 30,
        duration: 0.8
    });

    gsap.from('.project-card', {
        scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%' },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'backOut(1.2)'
    });
});

// Campo condicional "Sí (link)" para página web
const radioSi = document.querySelector('input[name="hasWebsite"][value="yes"]');
const radioNo = document.querySelector('input[name="hasWebsite"][value="no"]');
const linkGroup = document.getElementById('websiteLinkGroup');
const linkInput = document.getElementById('websiteLink');

function toggleWebsiteLink() {
    if (radioSi?.checked) {
        linkGroup.style.display = 'block';
        linkInput.setAttribute('required', 'required');
    } else {
        linkGroup.style.display = 'none';
        linkInput.removeAttribute('required');
        if (linkInput) linkInput.value = '';
    }
}

if (radioSi && radioNo) {
    radioSi.addEventListener('change', toggleWebsiteLink);
    radioNo.addEventListener('change', toggleWebsiteLink);
    toggleWebsiteLink(); // ejecutar al inicio
}

// ------------------------------------------------------------
// ENVÍO A GOOGLE SHEETS CON FEEDBACK INMEDIATO
// ------------------------------------------------------------
const form = document.getElementById('appForm');
const confirmDiv = document.getElementById('confirmationMessage');
const submitBtn = document.getElementById('submitBtn');
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzky2pgHpHyL1iB4Tk4cmspcfeyeZmqWKIpmdddX6-1Sp9Hf1izUXdT_WWH1ufEh5viTA/exec'; // <-- REEMPLAZAR CON TU URL

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Deshabilitar el botón para evitar múltiples envíos
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    // Recopilar datos
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
        if (data[key]) {
            data[key] = Array.isArray(data[key]) ? [...data[key], value] : [data[key], value];
        } else {
            data[key] = value;
        }
    });

    if (Array.isArray(data.objetivo)) data.objetivo = data.objetivo.join(', ');

    // Mostrar confirmación después de 2 segundos
    setTimeout(() => {
        mostrarConfirmacion();
    }, 2000);

    // Enviar a Google Sheets en segundo plano (sin esperar respuesta)
    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).catch(error => {
        console.error('Error en segundo plano:', error);
        // No mostramos error al usuario porque ya vio el mensaje de éxito
    });
});

function mostrarConfirmacion() {
    // Ocultar el formulario y mostrar mensaje
    document.querySelector('.form-parallax').style.display = 'none';
    confirmDiv.classList.remove('hidden');
    gsap.fromTo(confirmDiv,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'backOut(1.5)' }
    );
    confirmDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}