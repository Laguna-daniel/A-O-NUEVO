// =========================================================
// CONFIGURACIÓN DE PERSONAS
// Personaliza nombres, claves, mensajes, fotos y modelos 3D.
// =========================================================

const usuarios = {
  mariana: {
    nombre: "Mariana",
    keyword: "mariana123",
    badge: "Una persona especial",
    color: "#e8a6c8",
    message: "Gracias por los momentos compartidos, por las sonrisas y por formar parte de este año. Hay personas que hacen que los días sean mucho más especiales, y tú eres una de ellas.",
    favorites: [
      "Tu forma de ser",
      "Las conversaciones inesperadas",
      "Los momentos divertidos",
      "Tu manera de ver la vida",
      "Las pequeñas aventuras",
      "Los recuerdos que construimos",
      "Tu compañía"
    ],
    gallery: [
      "assets/images/mariana/recuerdo1.jpg",
      "assets/images/mariana/recuerdo2.jpg",
      "assets/images/mariana/recuerdo3.jpg"
    ],
    finalPhoto: "assets/images/mariana/final.jpg",
    finalMessage: "Gracias por cada momento compartido, Mariana. Espero que este nuevo año te traiga muchas alegrías, oportunidades y motivos para sonreír. Que nunca te falten personas que valoren lo especial que eres.",
    modelUrl: "assets/models/mariana.glb"
  },

  kevin_leyva: {
    nombre: "Kevin Leyva",
    keyword: "leyva123",
    badge: "Un gran compañero",
    color: "#82b9ed",
    message: "Gracias por las experiencias, las conversaciones y los buenos momentos de este año. Cada persona deja algo en nuestra historia, y me alegra que hayas formado parte de la mía.",
    favorites: [
      "Las buenas conversaciones",
      "El sentido del humor",
      "Los proyectos compartidos",
      "Las ocurrencias",
      "Los buenos momentos",
      "La música",
      "La amistad"
    ],
    gallery: [
      "assets/images/kevin_leyva/recuerdo1.jpg",
      "assets/images/kevin_leyva/recuerdo2.jpg",
      "assets/images/kevin_leyva/recuerdo3.jpg"
    ],
    finalPhoto: "assets/images/kevin_leyva/final.jpg",
    finalMessage: "Kevin, gracias por hacer parte de este año. Que el 2027 llegue con nuevos proyectos, éxitos, aprendizajes y muchas experiencias buenas para recordar.",
    modelUrl: "assets/models/kevin_leyva.glb"
  },

  kevin: {
    nombre: "Kevin",
    keyword: "kevin123",
    badge: "Un recuerdo importante",
    color: "#e8c98d",
    message: "Este año estuvo lleno de momentos diferentes, y algunos de ellos fueron mejores gracias a personas como tú. Gracias por tu compañía y por cada recuerdo que queda.",
    favorites: [
      "Las risas",
      "Los momentos inesperados",
      "Las conversaciones",
      "Las experiencias",
      "Las bromas",
      "Los recuerdos",
      "La buena energía"
    ],
    gallery: [
      "assets/images/kevin/recuerdo1.jpg",
      "assets/images/kevin/recuerdo2.jpg",
      "assets/images/kevin/recuerdo3.jpg"
    ],
    finalPhoto: "assets/images/kevin/final.jpg",
    finalMessage: "Gracias, Kevin, por ser parte de este 2026. Te deseo un nuevo año lleno de oportunidades, buenos momentos y metas cumplidas.",
    modelUrl: "assets/models/kevin.glb"
  },

  michell: {
    nombre: "Michell",
    keyword: "michell123",
    badge: "Alguien inolvidable",
    color: "#e6a4b9",
    message: "Hay personas que llegan y hacen que ciertos momentos se conviertan en recuerdos especiales. Gracias por tu forma de ser, por las sonrisas y por cada instante que hizo parte de este año.",
    favorites: [
      "Tu sonrisa",
      "Tu forma de ser",
      "Las conversaciones",
      "Los momentos espontáneos",
      "Tu energía",
      "Los pequeños detalles",
      "Los recuerdos compartidos"
    ],
    gallery: [
      "assets/images/michell/recuerdo1.jpg",
      "assets/images/michell/recuerdo2.jpg",
      "assets/images/michell/recuerdo3.jpg"
    ],
    finalPhoto: "assets/images/michell/final.jpg",
    finalMessage: "Michell, gracias por formar parte de este año y por esos momentos que merecen quedarse en la memoria. Espero que el 2027 esté lleno de cosas bonitas para ti.",
    modelUrl: "assets/models/michell.glb"
  },

  sofia: {
    nombre: "Sofía",
    keyword: "sofia123",
    badge: "Una nueva historia",
    color: "#a8a0ef",
    message: "Gracias por ser parte de este año y por aportar momentos que vale la pena recordar. Espero que este pequeño espacio te saque una sonrisa y te recuerde lo valiosa que es tu presencia.",
    favorites: [
      "Tu personalidad",
      "Las conversaciones",
      "Los momentos divertidos",
      "Las nuevas experiencias",
      "Las sonrisas",
      "Los pequeños detalles",
      "Tu compañía"
    ],
    gallery: [
      "assets/images/sofia/recuerdo1.jpg",
      "assets/images/sofia/recuerdo2.jpg",
      "assets/images/sofia/recuerdo3.jpg"
    ],
    finalPhoto: "assets/images/sofia/final.jpg",
    finalMessage: "Sofía, gracias por formar parte de este 2026. Que el nuevo año te regale experiencias bonitas, nuevas oportunidades y muchos motivos para estar feliz.",
    modelUrl: "assets/models/sofia.glb"
  }
};

// =========================================================
// ELEMENTOS Y VARIABLES
// =========================================================

const $ = (selector) => document.querySelector(selector);

const loginScreen = $("#login-screen");
const profileScreen = $("#profile-screen");
const screen2027 = $("#screen-2027");

const loginForm = $("#login-form");
const errorMsg = $("#error-msg");

const galleryWrapper = $("#gallery-wrapper");
const toggleGalleryBtn = $("#toggle-gallery-btn");
const galleryLabel = $("#gallery-button-label");

const yearBtn = $("#year-transition-btn");
const flashOverlay = $("#flash-overlay");

const lightbox = $("#lightbox");
const lightboxImg = $("#lightbox-img");

const cameraVideo = $("#camera-video");
const cameraPreview = $("#camera-preview");
const cameraCanvas = $("#camera-canvas");
const cameraPlaceholder = $("#camera-placeholder");
const cameraStatus = $("#camera-status");

const startCameraBtn = $("#start-camera-btn");
const capturePhotoBtn = $("#capture-photo-btn");
const retakePhotoBtn = $("#retake-photo-btn");
const usePhotoBtn = $("#use-photo-btn");

let usuarioActual = null;
let cameraStream = null;
let capturedPhoto = null;
let transitionTimers = [];

// =========================================================
// COLOR PERSONALIZADO
// =========================================================

function setAccent(color) {
  document.documentElement.style.setProperty("--accent", color);

  const rgb = hexToRgb(color);

  if (rgb) {
    document.documentElement.style.setProperty(
      "--accent-rgb",
      `${rgb.r}, ${rgb.g}, ${rgb.b}`
    );
  }
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");

  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return null;
  }

  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16)
  };
}

// =========================================================
// ANIMACIONES AL DESPLAZARSE
// =========================================================

let revealObserver = null;

function setupScrollReveal() {
  if (revealObserver) {
    revealObserver.disconnect();
  }

  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  elements.forEach(element => {
    element.classList.remove("visible");
    revealObserver.observe(element);
  });
}

// =========================================================
// LIMPIAR TEMPORIZADORES
// =========================================================

function clearTransitionTimers() {
  transitionTimers.forEach(timer => clearTimeout(timer));
  transitionTimers = [];
}

// =========================================================
// INICIO DE SESIÓN
// =========================================================

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedUser = $("#user-select").value;
  const enteredKeyword = $("#keyword-input").value.trim().toLowerCase();

  const userData = usuarios[selectedUser];

  if (
    userData &&
    enteredKeyword === userData.keyword.toLowerCase()
  ) {
    errorMsg.textContent = "";
    usuarioActual = userData;
    cargarPerfil(userData);
  } else {
    errorMsg.textContent =
      "Esa combinación no coincide. Revisa tu nombre y vuelve a intentarlo.";

    $("#keyword-input").focus();
  }
});

// =========================================================
// CARGAR PERFIL
// =========================================================

function cargarPerfil(data) {
  clearTransitionTimers();
  stopCamera();
  capturedPhoto = null;

  setAccent(data.color);

  $("#user-badge").textContent = data.badge;

  $("#user-title").textContent =
    `¡Qué bueno tenerte aquí, ${data.nombre}!`;

  $("#user-message").textContent = data.message;

  // FAVORITOS

  const favoritesList = $("#user-favorites");

  favoritesList.replaceChildren();
  favoritesList.classList.remove("revealed");

  data.favorites.slice(0, 7).forEach((item, index) => {
    const li = document.createElement("li");

    const number = document.createElement("span");
    const text = document.createElement("span");

    number.className = "fav-number";
    number.textContent = String(index + 1).padStart(2, "0");

    text.textContent = item;

    li.append(number, text);
    favoritesList.appendChild(li);
  });

  // GALERÍA

  galleryWrapper.classList.remove("open");
  toggleGalleryBtn.classList.remove("open");

  toggleGalleryBtn.setAttribute("aria-expanded", "false");

  galleryLabel.textContent = "Abrir nuestra galería";

  const galleryGrid = $("#user-gallery");

  galleryGrid.replaceChildren();

  data.gallery.forEach((imgUrl, index) => {
    const item = document.createElement("button");

    item.type = "button";
    item.className = "gallery-item";
    item.style.animationDelay = `${index * 90}ms`;

    item.setAttribute(
      "aria-label",
      `Ampliar recuerdo ${index + 1}`
    );

    const img = document.createElement("img");

    img.src = imgUrl;
    img.alt = `Recuerdo ${index + 1} de ${data.nombre}`;
    img.loading = "lazy";

    img.addEventListener("error", () => {
      img.alt = "No se pudo cargar esta fotografía";
      item.classList.add("image-error");
    });

    item.appendChild(img);

    item.addEventListener("click", () => {
      abrirLightbox(imgUrl, img.alt);
    });

    galleryGrid.appendChild(item);
  });

  // PANTALLA FINAL

  $("#final-photo").src = data.finalPhoto;

  $("#final-photo").alt =
    `Fotografía de recuerdo para ${data.nombre}`;

  $("#final-title").textContent =
    `¡Gracias por este 2026, ${data.nombre}!`;

  $("#final-message").textContent = data.finalMessage;

  // CÁMARA

  resetCameraUI();

  // MODELO 3D

  $("#user-model").src = data.modelUrl;

  // MOSTRAR PANTALLA

  yearBtn.classList.remove("sliding");
  yearBtn.disabled = false;

  flashOverlay.classList.remove("flash-active");

  loginScreen.style.display = "none";
  screen2027.style.display = "none";
  profileScreen.style.display = "block";

  setupScrollReveal();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =========================================================
// ABRIR Y CERRAR GALERÍA
// =========================================================

toggleGalleryBtn.addEventListener("click", () => {
  const isOpen = galleryWrapper.classList.toggle("open");

  toggleGalleryBtn.classList.toggle("open", isOpen);

  toggleGalleryBtn.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  galleryLabel.textContent = isOpen
    ? "Cerrar nuestra galería"
    : "Abrir nuestra galería";
});

// =========================================================
// TRANSICIÓN 2026 → 2027
// =========================================================

yearBtn.addEventListener("click", () => {
  if (yearBtn.disabled) return;

  yearBtn.disabled = true;
  yearBtn.classList.add("sliding");

  transitionTimers.push(setTimeout(() => {
    flashOverlay.classList.remove("flash-active");

    void flashOverlay.offsetWidth;

    flashOverlay.classList.add("flash-active");
  }, 450));

  transitionTimers.push(setTimeout(() => {
    profileScreen.style.display = "none";
    screen2027.style.display = "block";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, 850));

  transitionTimers.push(setTimeout(() => {
    flashOverlay.classList.remove("flash-active");
  }, 1500));
});

// =========================================================
// VOLVER AL PERFIL
// =========================================================

function volverAlPerfil() {
  clearTransitionTimers();

  stopCamera();

  flashOverlay.classList.remove("flash-active");

  yearBtn.classList.remove("sliding");
  yearBtn.disabled = false;

  screen2027.style.display = "none";
  profileScreen.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =========================================================
// VISOR DE FOTOGRAFÍAS
// =========================================================

function abrirLightbox(url, alt = "Fotografía ampliada") {
  lightboxImg.src = url;
  lightboxImg.alt = alt;

  lightbox.classList.add("open");

  document.body.style.overflow = "hidden";

  $(".lightbox-close").focus();
}

function cerrarLightbox() {
  lightbox.classList.remove("open");

  lightboxImg.src = "";

  document.body.style.overflow = "";
}

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    cerrarLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    lightbox.classList.contains("open")
  ) {
    cerrarLightbox();
  }
});

// =========================================================
// CÁMARA
// =========================================================

async function startCamera() {
  if (
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {
    cameraStatus.textContent =
      "Tu navegador no permite acceder a la cámara desde esta página. Prueba en un navegador actualizado y con HTTPS.";

    return;
  }

  stopCamera();

  cameraStatus.textContent =
    "Solicitando permiso para usar la cámara…";

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    });

    cameraVideo.srcObject = cameraStream;

    cameraVideo.classList.add("active");
    cameraPreview.classList.remove("active");

    cameraPlaceholder.classList.add("hidden");

    await cameraVideo.play();

    startCameraBtn.textContent = "Cámara activada";
    startCameraBtn.disabled = true;

    capturePhotoBtn.disabled = false;

    retakePhotoBtn.hidden = true;
    usePhotoBtn.hidden = true;

    cameraStatus.textContent =
      "¡Listo! Pónganse en posición y pulsen «Tomar foto».";

  } catch (error) {
    console.error("No se pudo iniciar la cámara:", error);

    let message =
      "No se pudo activar la cámara. Revisa los permisos del navegador.";

    if (
      error.name === "NotAllowedError" ||
      error.name === "PermissionDeniedError"
    ) {
      message =
        "No se concedió permiso para usar la cámara. Puedes habilitarlo desde los ajustes del navegador.";

    } else if (error.name === "NotFoundError") {
      message =
        "No se encontró una cámara disponible en este dispositivo.";

    } else if (error.name === "NotReadableError") {
      message =
        "La cámara parece estar siendo utilizada por otra aplicación. Ciérrala e inténtalo de nuevo.";
    }

    cameraStatus.textContent = message;

    startCameraBtn.disabled = false;
    startCameraBtn.textContent = "Intentar de nuevo";
  }
}

// =========================================================
// TOMAR FOTOGRAFÍA
// =========================================================

function capturePhoto() {
  if (!cameraStream || !cameraVideo.videoWidth) {
    cameraStatus.textContent =
      "Primero activa la cámara y espera a que aparezca la imagen.";

    return;
  }

  const width = cameraVideo.videoWidth;
  const height = cameraVideo.videoHeight;

  cameraCanvas.width = width;
  cameraCanvas.height = height;

  const context = cameraCanvas.getContext("2d");

  context.translate(width, 0);
  context.scale(-1, 1);

  context.drawImage(
    cameraVideo,
    0,
    0,
    width,
    height
  );

  capturedPhoto = cameraCanvas.toDataURL(
    "image/jpeg",
    0.9
  );

  cameraPreview.src = capturedPhoto;

  cameraPreview.classList.add("active");
  cameraVideo.classList.remove("active");

  cameraPlaceholder.classList.add("hidden");

  stopCameraTracksOnly();

  capturePhotoBtn.disabled = true;

  startCameraBtn.disabled = false;
  startCameraBtn.textContent = "Activar cámara";

  retakePhotoBtn.hidden = false;
  usePhotoBtn.hidden = false;

  cameraStatus.textContent =
    "¡Foto tomada! Si les gusta, pueden usarla en el recuerdo final.";
}

// =========================================================
// DETENER CÁMARA
// =========================================================

function stopCameraTracksOnly() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => {
      track.stop();
    });

    cameraStream = null;
  }

  cameraVideo.srcObject = null;
}

function stopCamera() {
  stopCameraTracksOnly();

  if (cameraVideo) {
    cameraVideo.classList.remove("active");
  }
}

// =========================================================
// REINICIAR INTERFAZ DE CÁMARA
// =========================================================

function resetCameraUI() {
  stopCamera();

  capturedPhoto = null;

  cameraPreview.src = "";
  cameraPreview.classList.remove("active");

  cameraPlaceholder.classList.remove("hidden");

  cameraStatus.textContent =
    "La cámara solo se activa cuando pulses el botón.";

  startCameraBtn.disabled = false;
  startCameraBtn.textContent = "Activar cámara";

  capturePhotoBtn.disabled = true;

  retakePhotoBtn.hidden = true;
  usePhotoBtn.hidden = true;
}

// =========================================================
// REPETIR FOTOGRAFÍA
// =========================================================

function retakePhoto() {
  capturedPhoto = null;

  cameraPreview.src = "";
  cameraPreview.classList.remove("active");

  cameraPlaceholder.classList.remove("hidden");

  startCamera();
}

// =========================================================
// USAR FOTOGRAFÍA EN EL RECUERDO FINAL
// =========================================================

function useCapturedPhoto() {
  if (!capturedPhoto) {
    cameraStatus.textContent =
      "Primero toma una fotografía.";

    return;
  }

  $("#final-photo").src = capturedPhoto;

  $("#final-photo").alt =
    `Fotografía tomada con ${
      usuarioActual
        ? usuarioActual.nombre
        : "tu acompañante"
    }`;

  cameraStatus.textContent =
    "¡Listo! La fotografía ya está en el recuerdo final. No se ha subido a ningún servidor.";

  usePhotoBtn.hidden = true;
  retakePhotoBtn.hidden = false;
}

// =========================================================
// EVENTOS DE LOS BOTONES DE CÁMARA
// =========================================================

startCameraBtn.addEventListener("click", startCamera);

capturePhotoBtn.addEventListener("click", capturePhoto);

retakePhotoBtn.addEventListener("click", retakePhoto);

usePhotoBtn.addEventListener("click", useCapturedPhoto);

// =========================================================
// CERRAR SESIÓN
// =========================================================

function logout() {
  clearTransitionTimers();

  cerrarLightbox();

  stopCamera();

  resetCameraUI();

  usuarioActual = null;

  $("#keyword-input").value = "";
  $("#user-select").selectedIndex = 0;

  errorMsg.textContent = "";

  setAccent("#a78bfa");

  profileScreen.style.display = "none";
  screen2027.style.display = "none";
  loginScreen.style.display = "flex";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// =========================================================
// FUNCIONES GLOBALES PARA LOS BOTONES DEL HTML
// =========================================================

window.logout = logout;
window.volverAlPerfil = volverAlPerfil;
window.cerrarLightbox = cerrarLightbox;

// =========================================================
// EXTRAS VISUALES (no afectan funcionalidad)
// =========================================================

// 1) Barra de progreso de scroll (fina, arriba)
(function scrollProgress() {
  const bar = document.createElement("div");
  bar.setAttribute("aria-hidden", "true");
  Object.assign(bar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    height: "2px",
    width: "0%",
    zIndex: "999",
    background: "linear-gradient(90deg, var(--accent), transparent)",
    pointerEvents: "none",
    transition: "width .1s linear"
  });
  document.body.appendChild(bar);

  const update = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.width = (scrolled * 100) + "%";
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// 2) Micro-parallax en el escenario del modelo 3D
(function modelParallax() {
  const stage = document.querySelector(".model-stage");
  if (!stage) return;

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform =
      `perspective(1000px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg)`;
  });

  stage.addEventListener("pointerleave", () => {
    stage.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
  });
})();