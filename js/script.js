function updateClock() {
    const clockElement = document.getElementById('clockTime');
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    if (clockElement) {
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

setInterval(updateClock, 1000);
updateClock();

// --- BOTÓN INTERACTIVO DE FOTOS ---
const toggleBtn = document.getElementById('togglePortraitBtn');
const portraitImg = document.getElementById('portraitImg');

const fotoIlustrada = "../imagenes/retrato-animado.png.png";
const fotoReal = "../imagenes/retratoreal.png";

let esIlustracion = true;

if (toggleBtn && portraitImg) {
    toggleBtn.addEventListener('click', () => {
        if (esIlustracion) {
            portraitImg.src = fotoReal;
            toggleBtn.textContent = "VER RETRATO ILUSTRADO";
            esIlustracion = false;
        } else {
            portraitImg.src = fotoIlustrada;
            toggleBtn.textContent = "VER RETRATO REAL";
            esIlustracion = true;
        }
    });
}

// --- MENÚ HAMBURGUESA ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });
});

const portfolioData = [
    {
        categoria: "Ilustraciones",
        titulo: "Ilustraciones Digitales",
        descripcion: "Creación de ilustraciones digitales, personajes y composiciones visuales.",
        imagen: "../imagenes/ilustracionportafolio.png",
        tipo: "imagen",
        extras: [
            "../imagenes/ilustramaray1.jpg",
            "../imagenes/ilustramaray2.jpg",
            "../imagenes/clorimetria personaje2.jpg" // Asegúrate de que este nombre coincida con tu archivo real
        ]
    },
    {
        categoria: "Animación 2D",
        titulo: "Animación 2D",
        descripcion: "Creación de personajes y escenas animadas mediante técnicas de animación 2D.",
        imagen: "../imagenes/animacionportafolio.png",
        tipo: "video",
        extras: [
            "../imagenes/animacion1.mp4",
            "../imagenes/animacion2.mp4",
            "../imagenes/animacion3.mp4",
            "../imagenes/animacion4.mp4",
            "../imagenes/animacion5.mp4",
            "../imagenes/animacion6.mp4"
        ]
    },
    {
        categoria: "Stop Motion",
        titulo: "Stop Motion",
        descripcion: "Producción de videos stop motion cuadro a cuadro con objetos y escenografías físicas.",
        imagen: "../imagenes/stopmotionportafolio.png",
        tipo: "video",
        extras: [
            "../imagenes/stopmotion1.mp4",
            "../imagenes/stopmotion2.mp4"
        ],
        rotaciones: [270, 0]
    },
    {
        categoria: "Fotografias",
        titulo: "Fotografia",
        descripcion: "Fotografias tomadas por mi e editadas.",
        imagen: "../imagenes/fotografiasportafolio.png",
        tipo: "imagen",
        extras: [
            "../imagenes/_SNY5204.jpg",
            "../imagenes/_SNY5210.jpg",
            "../imagenes/_DSC6208.jpg",
            "../imagenes/_DSC6436.jpg",
            "../imagenes/_SNY4757.jpg",
            "../imagenes/_SNY5112.jpg",
            "../imagenes/cepillos1.png",
            "../imagenes/cepillos2.jpg",
            "../imagenes/ellayyo.jpg",
            "../imagenes/estacion.jpg",
            "../imagenes/farolsena.jpg",
            "../imagenes/gatoamarillo.jpg",
            "../imagenes/mariapose.jpg",
            "../imagenes/murillo1.jpg",
            "../imagenes/NS+Daya.png",
            "../imagenes/ns400solita.jpg",
            "../imagenes/nscarretera.jpg",
            "../imagenes/paisaje1.jpg",
            "../imagenes/bartolobn.jpg",
            "../imagenes/cepilloecologico.jpg"
        ]
    },
    {
        categoria: "Posters",
        titulo: "Diseño de Posters",
        descripcion: "Diseño de piezas gráficas y posters con composición visual y comunicación creativa.",
        imagen: "../imagenes/posterportafolio.png",
        tipo: "imagen",
        columnas: 2,
        extras: [
            "../imagenes/posteranimadoyo.jpg",
            "../imagenes/posterbartolito.jpg",
            "../imagenes/posternosotras.jpg"
        ]
    },

    {
        categoria: "Manual de marca",
        titulo: "Manuales de Marca",
        descripcion: "Desarrollo de identidad visual, colores, tipografías, logotipo y aplicaciones de marca.",
        imagen: "../imagenes/manualportafolio.png",
        tipo: "pdf",
        extras: [
            "../imagenes/manualfirefly2.pdf",
            "../imagenes/manualroi1.pdf"
        ],
        pdfTitulos: [
            "Manual de Marca — Firefly",
            "Manual de Marca — ROI"
        ]
    }

];

let currentIndex = 0;
let slideInterval;

// Elementos del DOM
const slideImg = document.getElementById('slideImg');
const categoryTag = document.getElementById('categoryTag');
const slideTitle = document.getElementById('slideTitle');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicatorsContainer');

// Elementos de la Ventana Modal
const carouselSlide = document.getElementById('carouselSlide');
const projectModal = document.getElementById('projectModal');
const closeModal = document.getElementById('closeModal');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalGallery = document.getElementById('modalGallery');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalCounter = document.getElementById('modalCounter');

let modalIndex = 0;

// Función para actualizar la diapositiva actual
function showSlide(index) {
    const item = portfolioData[index];
    slideImg.src = item.imagen;
    categoryTag.textContent = item.categoria;
    slideTitle.textContent = item.titulo;
    updateIndicators();
}

// Crear los puntos indicadores dinámicamente
function createIndicators() {
    portfolioData.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('indicator');
        if (index === currentIndex) dot.classList.add('active');

        dot.addEventListener('click', () => {
            currentIndex = index;
            showSlide(currentIndex);
            resetTimer();
        });

        indicatorsContainer.appendChild(dot);
    });
}

function updateIndicators() {
    const dots = document.querySelectorAll('.indicator');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Controles de avance
function nextSlide() {
    currentIndex = (currentIndex + 1) % portfolioData.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length;
    showSlide(currentIndex);
}

// Automatización del carrusel (cambia cada 5 segundos)
function startTimer() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
}

// Event Listeners para las flechas
nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevSlide();
    resetTimer();
});

// ============================================================
// MODAL — Función global para renderizar contenido
// ============================================================

function mostrarContenidoModal() {
    const item = portfolioData[currentIndex];

    modalGallery.innerHTML = "";
    modalGallery.style.overflow = "";

    // PÓSTERS: 2 imágenes por vez
    if (item.columnas === 2) {

        modalGallery.classList.add("dos-columnas");
        modalGallery.classList.remove("pdf-gallery");

        const inicio = modalIndex * 2;
        const elementos = item.extras.slice(inicio, inicio + 2);

        elementos.forEach((archivo) => {
            const img = document.createElement("img");
            img.src = archivo;
            img.alt = "Poster";
            modalGallery.appendChild(img);
        });

        modalCounter.textContent =
            `${modalIndex + 1} / ${Math.ceil(item.extras.length / 2)}`;

    }

    // IMÁGENES
    else if (item.tipo === "imagen") {

        modalGallery.classList.remove("dos-columnas");
        modalGallery.classList.remove("pdf-gallery");

        const img = document.createElement("img");
        img.src = item.extras[modalIndex];
        img.alt = "Trabajo adicional";
        modalGallery.appendChild(img);

        modalCounter.textContent =
            `${modalIndex + 1} / ${item.extras.length}`;

    }

    // VIDEOS
    else if (item.tipo === "video") {

        modalGallery.classList.remove("dos-columnas");
        modalGallery.classList.remove("pdf-gallery");

        const grados = (item.rotaciones && item.rotaciones[modalIndex]) || 0;

        const video = document.createElement("video");
        video.src = item.extras[modalIndex];
        video.controls = true;

        if (grados !== 0) {
            // Para rotación 90°/270°: intercambia ancho y alto para que quepa horizontal
            video.style.transform = `rotate(${grados}deg)`;
            video.style.transformOrigin = "center center";
            video.style.width = "300px";
            video.style.height = "auto";
            video.style.maxHeight = "none";
            modalGallery.style.overflow = "hidden";
        } else {
            video.style.transform = "";
            video.style.width = "";
            video.style.height = "";
            modalGallery.style.overflow = "";
        }

        modalGallery.appendChild(video);

        modalCounter.textContent =
            `${modalIndex + 1} / ${item.extras.length}`;

    }

    // PDF — Carrusel de PDFs embebidos
    else if (item.tipo === "pdf") {

        modalGallery.classList.remove("dos-columnas");
        modalGallery.classList.add("pdf-gallery");

        const pdfLabel = document.createElement("div");
        pdfLabel.className = "pdf-label";
        const titulo = (item.pdfTitulos && item.pdfTitulos[modalIndex])
            ? item.pdfTitulos[modalIndex]
            : `Documento ${modalIndex + 1}`;
        pdfLabel.textContent = titulo;
        modalGallery.appendChild(pdfLabel);

        const pdfDots = document.createElement("div");
        pdfDots.className = "pdf-dots";
        item.extras.forEach((_, i) => {
            const dot = document.createElement("span");
            dot.className = "pdf-dot" + (i === modalIndex ? " active" : "");
            pdfDots.appendChild(dot);
        });
        modalGallery.appendChild(pdfDots);

        const pdfWrapper = document.createElement("div");
        pdfWrapper.className = "pdf-wrapper";

        const pdf = document.createElement("iframe");
        pdf.src = item.extras[modalIndex];
        pdf.title = titulo;
        pdf.setAttribute("allowfullscreen", "");
        pdfWrapper.appendChild(pdf);
        modalGallery.appendChild(pdfWrapper);

        modalCounter.textContent =
            `${modalIndex + 1} / ${item.extras.length}`;
    }
}

// ============================================================
// MODAL — Función global para abrir con índice exacto
// ============================================================

function abrirModal(portfolioIdx, extrasIdx) {
    currentIndex = portfolioIdx;
    showSlide(currentIndex);

    const item = portfolioData[currentIndex];

    modalTag.textContent = item.categoria;
    modalTitle.textContent = item.titulo;
    modalDesc.textContent = item.descripcion;

    modalGallery.classList.toggle("posters-gallery", item.categoria === "Posters");

    modalIndex = (extrasIdx !== undefined && !isNaN(extrasIdx)) ? extrasIdx : 0;

    mostrarContenidoModal();
    projectModal.classList.add('open');
    clearInterval(slideInterval);
}

// ABRIR MODAL AL HACER CLIC EN LA IMAGEN DEL CARRUSEL
carouselSlide.addEventListener('click', () => {
    abrirModal(currentIndex, 0);
});

// Flechas del modal — registradas UNA sola vez
modalNext.addEventListener("click", (e) => {
    e.stopPropagation();
    const item = portfolioData[currentIndex];
    const cantidad = item.columnas === 2
        ? Math.ceil(item.extras.length / 2)
        : item.extras.length;
    modalIndex = (modalIndex + 1) % cantidad;
    mostrarContenidoModal();
});

modalPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    const item = portfolioData[currentIndex];
    const cantidad = item.columnas === 2
        ? Math.ceil(item.extras.length / 2)
        : item.extras.length;
    modalIndex = (modalIndex - 1 + cantidad) % cantidad;
    mostrarContenidoModal();
});

// CERRAR MODAL CON EL BOTÓN "X"
closeModal.addEventListener('click', () => {
    projectModal.classList.remove('open');
    startTimer();
});

// CERRAR MODAL HACIENDO CLIC FUERA DE LA CAJA
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('open');
        startTimer();
    }
});

// Inicialización de la aplicación
createIndicators();
showSlide(currentIndex);
startTimer();

// ==========================================
// DESTACADOS → ABRIR MODAL CON IMAGEN EXACTA
// ==========================================

document.querySelectorAll('.featured-card[data-portfolio-index]').forEach(card => {
    card.addEventListener('click', () => {
        const portfolioIdx = parseInt(card.dataset.portfolioIndex, 10);
        const extrasIdx = parseInt(card.dataset.modalIndex, 10);

        // Scroll suave al portafolio
        const portfolioSection = document.querySelector('.portfolio-section');
        if (portfolioSection) {
            portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Pequeño delay para que el scroll ocurra antes de abrir el modal
        setTimeout(() => {
            abrirModal(portfolioIdx, extrasIdx);
        }, 500);
    });
});







// =========================
// SERVICIOS INTERACTIVOS
// =========================

const servicioCards = document.querySelectorAll('.servicio-card');
const servicioPopup = document.getElementById('servicioPopup');
const cerrarServicio = document.getElementById('cerrarServicio');
const popupCerrar = document.getElementById('popupCerrar');

const popupTitulo = document.getElementById('popupTitulo');
const popupTexto = document.getElementById('popupTexto');


// Información de cada servicio

const serviciosInfo = {

    "Ilustraciones":
        "Creación de ilustraciones básicas, personajes, dibujos y composiciones digitales para proyectos multimedia.",

    "Fotografía":
        "Captura y edición de fotografías utilizando composición, iluminación y diferentes recursos visuales.",

    "Edición editorial":
        "Diseño y organización de páginas, documentos, revistas y diferentes piezas de comunicación editorial.",

    "Pósters":
        "Creación de piezas gráficas llamativas para comunicar ideas, proyectos, eventos o conceptos visuales.",

    "Manuales de marca":
        "Organización de la identidad visual de una marca mediante colores, tipografías, logotipo y aplicaciones."
};


// Abrir popup

servicioCards.forEach(card => {

    card.addEventListener('click', () => {

        const servicio = card.dataset.servicio;

        popupTitulo.textContent = servicio;

        popupTexto.textContent = serviciosInfo[servicio];

        servicioPopup.classList.add('activo');

    });

});


// Cerrar con X

cerrarServicio.addEventListener('click', () => {

    servicioPopup.classList.remove('activo');

});


// Cerrar con botón

popupCerrar.addEventListener('click', () => {

    servicioPopup.classList.remove('activo');

});


// Cerrar haciendo clic fuera

servicioPopup.addEventListener('click', (e) => {

    if (e.target === servicioPopup) {

        servicioPopup.classList.remove('activo');

    }



});

