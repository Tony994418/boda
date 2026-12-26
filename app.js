/* ==========================================
   ILUSIONA STUDIO
   CONFIGURACIÓN DE LA BODA
========================================== */

const CONFIG = {
  nombres: {
    novia: "Valentina",
    novio: "Sebastián"
  },

  fecha: {
    dia: 15,
    mes: 4, // 0 enero, 4 mayo
    anio: 2027,
    hora: 16,
    minuto: 0
  },

  ceremonia: {
    hora: "04:00 PM",
    lugar: "Iglesia de San Pedro",
    direccion: "Av. Principal 123, Lima, Perú",
    mapa: "https://maps.google.com/?q=Iglesia+de+San+Pedro+Lima"
  },

  recepcion: {
    hora: "06:00 PM",
    lugar: "Jardín de los Sueños",
    direccion: "Camino Real 456, Lima, Perú",
    mapa: "https://maps.google.com/?q=Jardin+de+los+Suenos+Lima"
  },

  whatsapp: {
    numero: "51999999999",
    mensaje: "¡Hola Valentina y Sebastián! ❤️ Confirmo mi asistencia a su boda. ¡Muchas felicidades!"
  },

  // Personaliza aquí los momentos y horarios de la celebración.
  itinerario: [
    { hora: "04:00", titulo: "Ceremonia religiosa", detalle: "Compartiremos el momento más importante de nuestra historia.", simbolo: "✧" },
    { hora: "06:00", titulo: "Recepción de invitados", detalle: "Un encuentro para abrazarnos y celebrar juntos.", simbolo: "♡" },
    { hora: "06:30", titulo: "Brindis de bienvenida", detalle: "Levantemos nuestras copas por el amor y los nuevos comienzos.", simbolo: "✦" },
    { hora: "07:30", titulo: "Cena y celebración", detalle: "Una noche para compartir, disfrutar y crear recuerdos.", simbolo: "❀" },
    { hora: "09:00", titulo: "¡Que comience la fiesta!", detalle: "La pista estará lista para celebrar hasta el final.", simbolo: "♫" }
  ]
};

/* PERSONALIZACIÓN */
const novia = CONFIG.nombres.novia;
const novio = CONFIG.nombres.novio;

document.title = `${novia} & ${novio} | Nuestra Boda`;
document.getElementById("heroNames").innerHTML = `${novia} <span>&</span> ${novio}`;
document.querySelector(".footer h2").innerHTML = `${novia} <span>&</span> ${novio}`;

const fechaEvento = new Date(
  CONFIG.fecha.anio,
  CONFIG.fecha.mes,
  CONFIG.fecha.dia,
  CONFIG.fecha.hora,
  CONFIG.fecha.minuto
);

const fechaTexto = fechaEvento.toLocaleDateString("es-PE", {
  day: "2-digit", month: "long", year: "numeric"
});

document.getElementById("heroDate").textContent =
  `${String(CONFIG.fecha.dia).padStart(2, "0")} · ${fechaEvento.toLocaleDateString("es-PE", { month: "long" }).toUpperCase()} · ${CONFIG.fecha.anio}`;
document.getElementById("countdownDate").textContent = fechaTexto;

/* CEREMONIA Y RECEPCIÓN */
document.getElementById("ceremonyTime").textContent = CONFIG.ceremonia.hora;
document.getElementById("ceremonyPlace").textContent = CONFIG.ceremonia.lugar;
document.getElementById("ceremonyAddress").textContent = CONFIG.ceremonia.direccion;
document.getElementById("ceremonyMap").href = CONFIG.ceremonia.mapa;
document.getElementById("receptionTime").textContent = CONFIG.recepcion.hora;
document.getElementById("receptionPlace").textContent = CONFIG.recepcion.lugar;
document.getElementById("receptionAddress").textContent = CONFIG.recepcion.direccion;
document.getElementById("receptionMap").href = CONFIG.recepcion.mapa;

/* CONFIRMACIÓN POR WHATSAPP */
const mensajeWhatsApp = encodeURIComponent(CONFIG.whatsapp.mensaje);
document.getElementById("rsvpButton").href =
  `https://wa.me/${CONFIG.whatsapp.numero}?text=${mensajeWhatsApp}`;

/* APERTURA DE INVITACIÓN */
const welcomeScreen = document.getElementById("welcomeScreen");
const mainContent = document.getElementById("mainContent");
const openButton = document.getElementById("openInvitation");
let invitationOpened = false;

document.body.style.overflow = "hidden";

openButton.addEventListener("click", () => {
  if (invitationOpened) return;
  invitationOpened = true;
  openButton.disabled = true;
  welcomeScreen.classList.add("closed");
  mainContent.classList.add("visible");
  document.body.style.overflow = "";

  setTimeout(() => { welcomeScreen.style.display = "none"; }, 1200);
  setTimeout(() => {
    document.querySelector(".hero-content")?.classList.add("active");
  }, 400);
});

/* CUENTA REGRESIVA */
function actualizarCuentaRegresiva() {
  const diferencia = fechaEvento.getTime() - Date.now();
  if (diferencia <= 0) {
    document.getElementById("countdown").innerHTML = `
      <div class="time-box"><strong>¡HOY!</strong><span>EL GRAN DÍA</span></div>`;
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  document.getElementById("days").textContent = String(dias).padStart(3, "0");
  document.getElementById("hours").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutos).padStart(2, "0");
  document.getElementById("seconds").textContent = String(segundos).padStart(2, "0");
}
actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);

/* ANIMACIONES AL DESPLAZARSE */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

/* ITINERARIO DINÁMICO */
const itineraryList = document.getElementById("itineraryList");
if (itineraryList) {
  itineraryList.innerHTML = CONFIG.itinerario.map(item => `
    <article class="itinerary-item">
      <time class="itinerary-time">${item.hora}</time>
      <span class="itinerary-marker" aria-hidden="true">${item.simbolo || "✧"}</span>
      <div class="itinerary-detail">
        <h3>${item.titulo}</h3>
        <p>${item.detalle}</p>
      </div>
    </article>
  `).join("");
}

/* REPRODUCTOR DE MÚSICA */
const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicToggleIcon = document.getElementById("musicToggleIcon");
const musicToggleLabel = document.getElementById("musicToggleLabel");

if (weddingMusic && musicToggle) {
  musicToggle.addEventListener("click", async () => {
    if (weddingMusic.paused) {
      try {
        await weddingMusic.play();
        musicToggle.classList.add("is-playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Pausar música");
        musicToggleIcon.textContent = "Ⅱ";
        musicToggleLabel.textContent = "PAUSAR MÚSICA";
      } catch (error) {
        musicToggleLabel.textContent = "AÑADE TU CANCIÓN";
        console.warn("No se pudo reproducir el audio. Verifica assets/audio/musica-boda.mp3", error);
      }
    } else {
      weddingMusic.pause();
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute("aria-label", "Reproducir música");
      musicToggleIcon.textContent = "♫";
      musicToggleLabel.textContent = "ACTIVAR MÚSICA";
    }
  });

  weddingMusic.addEventListener("ended", () => {
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggleIcon.textContent = "♫";
    musicToggleLabel.textContent = "ACTIVAR MÚSICA";
  });
}

/* GALERÍA AMPLIABLE */
const galleryImages = Array.from(document.querySelectorAll(".gallery-grid img"));
const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let currentGalleryIndex = 0;
let previousFocus = null;

function showGalleryImage(index) {
  if (!galleryImages.length) return;
  currentGalleryIndex = (index + galleryImages.length) % galleryImages.length;
  const selected = galleryImages[currentGalleryIndex];
  lightboxImage.src = selected.currentSrc || selected.src;
  lightboxImage.alt = selected.alt || "Fotografía de la boda";
  lightboxCounter.textContent = `${String(currentGalleryIndex + 1).padStart(2, "0")} / ${String(galleryImages.length).padStart(2, "0")}`;
}

function openGallery(index) {
  previousFocus = document.activeElement;
  showGalleryImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

function closeGallery() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  if (previousFocus) previousFocus.focus();
}

galleryImages.forEach((img, index) => {
  img.setAttribute("tabindex", "0");
  img.setAttribute("role", "button");
  img.setAttribute("aria-label", `Ampliar fotografía ${index + 1}`);
  img.addEventListener("click", () => openGallery(index));
  img.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGallery(index);
    }
  });
});

lightboxClose.addEventListener("click", closeGallery);
lightboxPrev.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
lightboxNext.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeGallery();
});
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") showGalleryImage(currentGalleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(currentGalleryIndex + 1);
});

/* LIBRO DE FELICITACIONES: ENVÍO DIRECTO A WHATSAPP */
const guestbookForm = document.getElementById("guestbookForm");
const guestbookFeedback = document.getElementById("guestbookFeedback");
if (guestbookForm) {
  guestbookForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const message = document.getElementById("guestMessage").value.trim();
    if (!name || !message) return;

    const text = `💌 *Una felicitación para ${novia} y ${novio}*\n\nDe: ${name}\n\n${message}`;
    const phone = CONFIG.whatsapp.numero.replace(/\D/g, "");
    if (!phone || phone === "51999999999") {
      guestbookFeedback.textContent = "Configura el número real de WhatsApp de los novios en app.js.";
      return;
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    guestbookFeedback.textContent = "Se abrió WhatsApp para enviar tu felicitación. ¡Gracias!";
    guestbookForm.reset();
  });
}

/* FIN — ILUSIONA STUDIO */
