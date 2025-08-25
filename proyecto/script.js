document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    const respuesta = document.getElementById('respuesta');
    respuesta.textContent = `Gracias, ${nombre}. Hemos recibido tu mensaje. Te responderemos pronto.`;

    this.reset();
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

setInterval(nextSlide, 3000); // Cambia cada 3 segundos

//sub paginas

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnEvaluar').addEventListener('click', () => {
        const interes = document.getElementById('pregunta1').value;
        const presupuesto = document.getElementById('pregunta2').value;
        const resultado = document.getElementById('resultado');

        if (!interes || !presupuesto) {
            resultado.textContent = "Por favor, selecciona todas las opciones.";
            resultado.style.color = "orange";
            return;
        }

        let mensaje = "";

        if (interes === "web") {
            if (presupuesto === "bajo") mensaje = "Recomendamos un sitio web básico y funcional.";
            else if (presupuesto === "medio") mensaje = "Un sitio web con diseño personalizado y funcionalidades extra sería ideal.";
            else mensaje = "Podemos crear una plataforma web completa a tu medida.";
        } else if (interes === "grafico") {
            if (presupuesto === "bajo") mensaje = "Te ofrecemos diseños sencillos y profesionales.";
            else if (presupuesto === "medio") mensaje = "Diseños personalizados con más opciones y revisiones.";
            else mensaje = "Diseños exclusivos y branding completo para tu empresa.";
        } else if (interes === "marketing") {
            if (presupuesto === "bajo") mensaje = "Campañas básicas para redes sociales y asesoría inicial.";
            else if (presupuesto === "medio") mensaje = "Marketing digital completo con seguimiento y optimización.";
            else mensaje = "Estrategias avanzadas, publicidad pagada y análisis detallado.";
        }

        resultado.textContent = mensaje;
        resultado.style.color = "#03DAC6";
    });
});


