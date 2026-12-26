// =========================================================
// CONFIGURACIÓN DE PERSONAS
// Rutas reales: images/recuerdo1.jpeg, recuerdo2.jpeg, recuerdo3.jpeg
// Modelos: models/*.glb
// =========================================================

const usuarios = {
  mariana: {
    nombre: "Mariana",
    keyword: "mariana123",
    badge: "Una persona especial",
    color: "#e8a6c8",
    message: "Gracias por los momentos compartidos, por las sonrisas y por formar parte de este año. Hay personas que hacen que los días sean mucho más especiales, y tú eres una de ellas.",
    favorites: [
      "Motos Krypton FI",
      "La NMAX",
      "El maquillaje",
      "La plata (¡Ruiz! JAJAJAJ)",
      "La salchipapa",
      "Las salidas inesperadas",
      "Tu compañía"
    ],
    gallery: [
      "images/recuerdo1.jpeg",
      "images/recuerdo2.jpeg",
      "images/recuerdo3.jpeg"
    ],
    finalPhoto: "images/recuerdo1.jpeg",
    finalMessage: "Gracias por cada momento compartido, Mariana. Espero que este nuevo año te traiga muchas alegrías, oportunidades y motivos para sonreír. Que nunca te falten personas que valoren lo especial que eres.",
    models: [
      "models/aguardiente_antioqueno_model.glb",
      "models/make-up_palette.glb",
      "models/nmax_motorbike.glb",
      "models/money_stacks.glb"
    ]
  },

  kevin_leyva: {
    nombre: "Kevin Leyva",
    keyword: "leyva123",
    badge: "Un gran compañero",
    color: "#111111",
    message: "Gracias por las experiencias, las conversaciones y los buenos momentos de este año. Cada persona deja algo en nuestra historia, y me alegra que hayas formado parte de la mía.",
    favorites: [
      "Dragon Ball viejo",
      "El reggaetón",
      "Anuel",
      "Cosculluela",
      "Las Jordan (en 3D)",
      "Hacer música",
      "Las motos"
    ],
    gallery: [
      "images/recuerdo1.jpeg",
      "images/recuerdo2.jpeg",
      "images/recuerdo3.jpeg"
    ],
    finalPhoto: "images/recuerdo2.jpeg",
    finalMessage: "Kevin, gracias por hacer parte de este año. Que el 2027 llegue con nuevos proyectos, éxitos, aprendizajes y muchas experiencias buenas para recordar.",
    models: [
      "models/batman__multiversus.glb",
      "models/2026_yamaha_yz450f.glb",
      "models/kawasaki_kx_1991.glb",
      "models/yamaha_dt_125_repainted.glb",
      "models/money_stacks.glb"
    ]
  },

  kevin: {
    nombre: "Kevin",
    keyword: "kevin123",
    badge: "Un recuerdo importante",
    color: "#111111",
    message: "Este año estuvo lleno de momentos diferentes, y algunos de ellos fueron mejores gracias a personas como tú. Gracias por tu compañía y por cada recuerdo que queda.",
    favorites: [
      "Dragon Ball viejo",
      "El reggaetón",
      "J Álvarez",
      "Las Jordan (en 3D)",
      "Hacer música",
      "Las motos",
      "Los carros"
    ],
    gallery: [
      "images/recuerdo1.jpeg",
      "images/recuerdo2.jpeg",
      "images/recuerdo3.jpeg"
    ],
    finalPhoto: "images/recuerdo3.jpeg",
    finalMessage: "Gracias, Kevin, por ser parte de este 2026. Te deseo un nuevo año lleno de oportunidades, buenos momentos y metas cumplidas.",
    models: [
      "models/son_goku_and_kintoun_nimbus.glb",
      "models/yamaha_dt_125_repainted.glb",
      "models/money_stacks.glb"
    ]
  },

  michell: {
    nombre: "Michell",
    keyword: "michell123",
    badge: "Alguien inolvidable",
    color: "#111111",
    message: "Hay personas que llegan y hacen que ciertos momentos se conviertan en recuerdos especiales. Gracias por tu forma de ser, por las sonrisas y por cada instante que hizo parte de este año.",
    favorites: [
      "El queso",
      "Bailar",
      "El color negro",
      "Cocinar",
      "Las motos",
      "La DT (en 3D)",
      "Los recuerdos compartidos"
    ],
    gallery: [
      "images/recuerdo1.jpeg",
      "images/recuerdo2.jpeg",
      "images/recuerdo3.jpeg"
    ],
    finalPhoto: "images/recuerdo1.jpeg",
    finalMessage: "Michell, gracias por formar parte de este año y por esos momentos que merecen quedarse en la memoria. Espero que el 2027 esté lleno de cosas bonitas para ti.",
    models: [
      "models/queso.glb",
      "models/aguardiente_antioqueno_model.glb",
      "models/yamaha_dt_125_repainted.glb",
      "models/money_stacks.glb"
    ]
  },

  sofia: {
    nombre: "Sofía",
    keyword: "sofia123",
    badge: "Una nueva historia",
    color: "#111111",
    message: "Gracias por ser parte de este año y por aportar momentos que vale la pena recordar. Espero que este pequeño espacio te saque una sonrisa y te recuerde lo valiosa que es tu presencia.",
    favorites: [
      "Ir al gimnasio",
      "Compartir con mi familia y amigos",
      "Salir a pasear",
      "Jugar voleibol",
      "Escuchar música",
      "Las salidas a comer",
      "Las fotos",
      "Los atardeceres",
      "Los detalles bonitos y sencillos",
      "Las fresas con crema",
      "Conocer lugares nuevos como pueblos",
      "La Navidad por el amor y el compartir",
      "Reírme y recochar",
      "Los animales y los niños",
      "Los momentos especiales"
    ],
    gallery: [
      "images/recuerdo1.jpeg",
      "images/recuerdo2.jpeg",
      "images/recuerdo3.jpeg"
    ],
    finalPhoto: "images/recuerdo2.jpeg",
    finalMessage: "Sofía, gracias por formar parte de este 2026. Que el nuevo año te regale experiencias bonitas, nuevas oportunidades y muchos motivos para estar feliz.",
    models: [
      "models/make-up_palette.glb",
      "models/money_stacks.glb",
      "models/queso.glb"
    ]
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
const cameraCountdown = $("#camera-countdown");
const cameraFlash = $("#camera-flash");

const startCameraBtn = $("#start-camera-btn");
const capturePhotoBtn = $("#capture-photo-btn");
const retakePhotoBtn = $("#retake-photo-btn");
const usePhotoBtn = $("#use-photo-btn");
const felizAnoBtn = $("#feliz-ano-btn");

const modelViewer = $("#user-model");
const modelThumbs = $("#model-thumbs");
const modelPrev = $("#model-prev");
const modelNext = $("#model-next");
const modelCounter = $("#model-counter");

const downloadPhotoBtn = $("#download-photo-btn");

const newyearScene = $("#newyear-scene");
const newyearFlash = $("#newyear-flash");
const carouselStage = $("#carousel-stage");
const carouselRing = $("#carousel-ring");
const carouselPrev = $("#carousel-prev");
const carouselNext = $("#carousel-next");
const leaveNewyearBtn = $("#leave-newyear-btn");
const newyearSubtitle = $("#newyear-subtitle");

const finaleOverlay = $("#finale-overlay");
const finaleMessage = $("#finale-message");
const finaleCloseBtn = $("#finale-close-btn");

let usuarioActual = null;
let cameraStream = null;
let capturedPhoto = null;
let transitionTimers = [];

let modelosActuales = [];
let modeloIndex = 0;

// Estado del carrusel 3D
let carouselItems = [];
let carouselAngle = 0;
let carouselTargetAngle = 0;
let carouselAutoRotate = true;
let carouselRAF = null;
let carouselDragging = false;
let carouselLastX = 0;
let carouselRadius = 320;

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
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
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
  if (revealObserver) revealObserver.disconnect();

  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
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

  if (userData && enteredKeyword === userData.keyword.toLowerCase()) {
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
// SELECTOR DE MODELOS 3D
// =========================================================

function cargarModelos(lista) {
  modelosActuales = Array.isArray(lista) && lista.length
    ? lista
    : ["models/money_stacks.glb"];

  modeloIndex = 0;

  modelThumbs.replaceChildren();
  modelosActuales.forEach((url, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "model-thumb";
    btn.textContent = String(i + 1);
    btn.setAttribute("aria-label", `Ver modelo ${i + 1}`);
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => seleccionarModelo(i));
    modelThumbs.appendChild(btn);
  });

  actualizarModeloUI(true);
}

function seleccionarModelo(index) {
  if (index === modeloIndex) return;
  if (index < 0) index = modelosActuales.length - 1;
  if (index >= modelosActuales.length) index = 0;

  modeloIndex = index;
  actualizarModeloUI(false);
}

function actualizarModeloUI(inmediato) {
  const url = modelosActuales[modeloIndex];

  Array.from(modelThumbs.children).forEach((btn, i) => {
    btn.classList.toggle("active", i === modeloIndex);
    btn.setAttribute("aria-selected", String(i === modeloIndex));
  });

  modelCounter.textContent = `${modeloIndex + 1} / ${modelosActuales.length}`;

  if (inmediato) {
    modelViewer.src = url;
    return;
  }

  modelViewer.classList.add("switching");

  setTimeout(() => {
    modelViewer.src = url;
    modelViewer.classList.remove("switching");
  }, 280);
}

modelPrev.addEventListener("click", () => seleccionarModelo(modeloIndex - 1));
modelNext.addEventListener("click", () => seleccionarModelo(modeloIndex + 1));

document.addEventListener("keydown", (event) => {
  if (profileScreen.style.display !== "block") return;
  if (event.key === "ArrowLeft") seleccionarModelo(modeloIndex - 1);
  if (event.key === "ArrowRight") seleccionarModelo(modeloIndex + 1);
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
  $("#user-title").textContent = `¡Qué bueno tenerte aquí, ${data.nombre}!`;
  $("#user-message").textContent = data.message;

  // FAVORITOS
  const favoritesList = $("#user-favorites");
  favoritesList.replaceChildren();
  favoritesList.classList.remove("revealed");

  data.favorites.forEach((item, index) => {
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
    item.setAttribute("aria-label", `Ampliar recuerdo ${index + 1}`);

    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = `Recuerdo ${index + 1} de ${data.nombre}`;
    img.loading = "lazy";

    img.addEventListener("error", () => {
      img.alt = "No se pudo cargar esta fotografía";
      item.classList.add("image-error");
    });

    item.appendChild(img);
    item.addEventListener("click", () => abrirLightbox(imgUrl, img.alt));
    galleryGrid.appendChild(item);
  });

  // PANTALLA FINAL
  $("#final-photo").src = data.finalPhoto;
  $("#final-photo").alt = `Fotografía de recuerdo para ${data.nombre}`;
  $("#final-title").textContent = `¡Gracias por este 2026, ${data.nombre}!`;
  $("#final-message").textContent = data.finalMessage;

  // CÁMARA
  resetCameraUI();
  downloadPhotoBtn.hidden = true;
  felizAnoBtn.hidden = true;

  // MODELOS 3D
  cargarModelos(data.models);

  // MOSTRAR PANTALLA
  yearBtn.classList.remove("sliding");
  yearBtn.disabled = false;
  flashOverlay.classList.remove("flash-active");

  loginScreen.style.display = "none";
  screen2027.style.display = "none";
  profileScreen.style.display = "block";

  setupScrollReveal();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// ABRIR Y CERRAR GALERÍA
// =========================================================

toggleGalleryBtn.addEventListener("click", () => {
  const isOpen = galleryWrapper.classList.toggle("open");
  toggleGalleryBtn.classList.toggle("open", isOpen);
  toggleGalleryBtn.setAttribute("aria-expanded", String(isOpen));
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
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  window.scrollTo({ top: 0, behavior: "smooth" });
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
  if (event.target === lightbox) cerrarLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    cerrarLightbox();
  }
});

// =========================================================
// CÁMARA
// =========================================================

async function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraStatus.textContent =
      "Tu navegador no permite acceder a la cámara desde esta página. Prueba en un navegador actualizado y con HTTPS.";
    return;
  }

  stopCamera();
  cameraStatus.textContent = "Solicitando permiso para usar la cámara…";

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 1920 },
        height: { ideal: 1080 }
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
    felizAnoBtn.hidden = true;

    cameraStatus.textContent =
      "¡Listo! Pónganse en posición y pulsen «Tomar foto».";

  } catch (error) {
    console.error("No se pudo iniciar la cámara:", error);

    let message =
      "No se pudo activar la cámara. Revisa los permisos del navegador.";

    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      message = "No se concedió permiso para usar la cámara. Puedes habilitarlo desde los ajustes del navegador.";
    } else if (error.name === "NotFoundError") {
      message = "No se encontró una cámara disponible en este dispositivo.";
    } else if (error.name === "NotReadableError") {
      message = "La cámara parece estar siendo utilizada por otra aplicación. Ciérrala e inténtalo de nuevo.";
    }

    cameraStatus.textContent = message;
    startCameraBtn.disabled = false;
    startCameraBtn.textContent = "Intentar de nuevo";
  }
}

function calcularCropCover(videoW, videoH, frameW, frameH) {
  const videoRatio = videoW / videoH;
  const frameRatio = frameW / frameH;

  let sx = 0, sy = 0, sw = videoW, sh = videoH;

  if (videoRatio > frameRatio) {
    sw = videoH * frameRatio;
    sx = (videoW - sw) / 2;
  } else if (videoRatio < frameRatio) {
    sh = videoW / frameRatio;
    sy = (videoH - sh) / 2;
  }

  return { sx, sy, sw, sh };
}

let countdownTimers = [];

function clearCountdownTimers() {
  countdownTimers.forEach(t => clearTimeout(t));
  countdownTimers = [];
}

function capturePhoto() {
  if (!cameraStream || !cameraVideo.videoWidth) {
    cameraStatus.textContent =
      "Primero activa la cámara y espera a que aparezca la imagen.";
    return;
  }

  capturePhotoBtn.disabled = true;
  startCameraBtn.disabled = true;
  retakePhotoBtn.hidden = true;
  usePhotoBtn.hidden = true;

  let count = 3;
  cameraCountdown.textContent = String(count);
  cameraCountdown.classList.add("active");

  cameraStatus.textContent = "Prepárense… la foto se toma en 3 segundos.";

  clearCountdownTimers();

  const tick = () => {
    count--;
    if (count > 0) {
      cameraCountdown.textContent = String(count);
      cameraCountdown.classList.remove("active");
      void cameraCountdown.offsetWidth;
      cameraCountdown.classList.add("active");
      countdownTimers.push(setTimeout(tick, 1000));
    } else {
      cameraCountdown.classList.remove("active");
      realmenteCapturar();
    }
  };

  countdownTimers.push(setTimeout(tick, 1000));
}

function realmenteCapturar() {
  cameraFlash.classList.remove("fire");
  void cameraFlash.offsetWidth;
  cameraFlash.classList.add("fire");

  const vw = cameraVideo.videoWidth;
  const vh = cameraVideo.videoHeight;

  const frameRect = cameraFrameRect();
  const fw = frameRect.width;
  const fh = frameRect.height;

  const { sx, sy, sw, sh } = calcularCropCover(vw, vh, fw, fh);

  cameraCanvas.width = Math.round(sw);
  cameraCanvas.height = Math.round(sh);

  const ctx = cameraCanvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.save();
  ctx.translate(cameraCanvas.width, 0);
  ctx.scale(-1, 1);

  ctx.drawImage(
    cameraVideo,
    sx, sy, sw, sh,
    0, 0, cameraCanvas.width, cameraCanvas.height
  );

  ctx.restore();

  capturedPhoto = cameraCanvas.toDataURL("image/jpeg", 0.95);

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
  felizAnoBtn.hidden = false;

  cameraStatus.textContent =
    "¡Foto tomada! Si les gusta, pueden usarla en el recuerdo final o pulsar «¡Feliz Año!».";
}

function cameraFrameRect() {
  const frame = document.getElementById("camera-frame");
  const r = frame.getBoundingClientRect();
  return { width: r.width, height: r.height };
}

function stopCameraTracksOnly() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
  cameraVideo.srcObject = null;
}

function stopCamera() {
  stopCameraTracksOnly();
  if (cameraVideo) cameraVideo.classList.remove("active");
}

function resetCameraUI() {
  stopCamera();
  clearCountdownTimers();

  capturedPhoto = null;

  cameraPreview.src = "";
  cameraPreview.classList.remove("active");
  cameraPlaceholder.classList.remove("hidden");
  cameraCountdown.classList.remove("active");

  cameraStatus.textContent =
    "La cámara solo se activa cuando pulses el botón.";

  startCameraBtn.disabled = false;
  startCameraBtn.textContent = "Activar cámara";
  capturePhotoBtn.disabled = true;
  retakePhotoBtn.hidden = true;
  usePhotoBtn.hidden = true;
  felizAnoBtn.hidden = true;
}

function retakePhoto() {
  capturedPhoto = null;
  cameraPreview.src = "";
  cameraPreview.classList.remove("active");
  cameraPlaceholder.classList.remove("hidden");
  felizAnoBtn.hidden = true;
  startCamera();
}

function useCapturedPhoto() {
  if (!capturedPhoto) {
    cameraStatus.textContent = "Primero toma una fotografía.";
    return;
  }

  $("#final-photo").src = capturedPhoto;
  $("#final-photo").alt =
    `Fotografía tomada con ${usuarioActual ? usuarioActual.nombre : "tu acompañante"}`;

  downloadPhotoBtn.hidden = false;

  cameraStatus.textContent =
    "¡Listo! La fotografía ya está en el recuerdo final. No se ha subido a ningún servidor.";

  usePhotoBtn.hidden = true;
  retakePhotoBtn.hidden = false;
}

// =========================================================
// DESCARGAR FOTO
// =========================================================

downloadPhotoBtn.addEventListener("click", () => {
  const src = $("#final-photo").src;
  if (!src) return;

  const nombre = usuarioActual ? usuarioActual.nombre : "recuerdo";
  const link = document.createElement("a");
  link.href = src;
  link.download = `recuerdo_2026_${nombre.toLowerCase().replace(/\s+/g, "_")}.jpg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
});

// =========================================================
// EVENTOS DE LOS BOTONES DE CÁMARA
// =========================================================

startCameraBtn.addEventListener("click", startCamera);
capturePhotoBtn.addEventListener("click", capturePhoto);
retakePhotoBtn.addEventListener("click", retakePhoto);
usePhotoBtn.addEventListener("click", useCapturedPhoto);

// =========================================================
// ESCENA ¡FELIZ AÑO! — CARRUSEL 3D
// =========================================================

felizAnoBtn.addEventListener("click", () => {
  if (!usuarioActual) return;

  // Destello inicial
  newyearFlash.classList.remove("fire");
  void newyearFlash.offsetWidth;
  newyearFlash.classList.add("fire");

  // Esperar un poco al destello y abrir
  setTimeout(() => {
    buildCarousel();
    newyearScene.classList.add("open");
    newyearScene.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }, 220);
});

function buildCarousel() {
  carouselRing.replaceChildren();
  carouselItems = [];

  const fotos = [...usuarioActual.gallery];

  // Añadir la foto de la cámara (si existe) al final
  if (capturedPhoto) {
    fotos.push({
      src: capturedPhoto,
      label: "Nuestro recuerdo",
      isCamera: true
    });
  }

  // Normalizar: si las fotos de galería son strings, convertirlas
  const items = fotos.map((f, i) => {
    if (typeof f === "string") {
      return { src: f, label: `Recuerdo ${i + 1}`, isCamera: false };
    }
    return f;
  });

  const total = items.length;
  carouselRadius = calcularRadio(total);

  items.forEach((item, index) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "carousel-item" + (item.isCamera ? " camera-shot" : "");
    el.style.transform =
      `rotateY(${index * (360 / total)}deg) translateZ(${carouselRadius}px)`;

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.label;
    img.loading = "lazy";
    img.draggable = false;

    el.appendChild(img);

    const label = document.createElement("span");
    label.className = "item-label";
    label.textContent = item.label;
    el.appendChild(label);

    if (item.isCamera) {
      const badge = document.createElement("span");
      badge.className = "item-badge";
      badge.textContent = "TU FOTO";
      el.appendChild(badge);
    }

    // Click: si es la foto de la cámara → presentación final
    // Si es otra → lightbox
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (item.isCamera) {
        abrirPresentacionFinal();
      } else {
        abrirLightbox(item.src, item.label);
      }
    });

    carouselRing.appendChild(el);
    carouselItems.push({ el, data: item });
  });

  // Posicionar ángulo para que la primera foto mire al frente
  carouselAngle = 0;
  carouselTargetAngle = 0;
  carouselAutoRotate = true;

  newyearSubtitle.textContent = capturedPhoto
    ? "Gira el recuerdo, arrástralo y toca la foto de la cámara para una sorpresa."
    : "Gira el recuerdo, arrástralo y tócalo para verlo en grande.";

  // Iniciar animación
  if (carouselRAF) cancelAnimationFrame(carouselRAF);
  animateCarousel();
}

function calcularRadio(total) {
  const stage = carouselStage.getBoundingClientRect();
  const isMobile = window.innerWidth <= 520;
  const itemW = isMobile ? (window.innerWidth <= 360 ? 130 : 150) : 220;

  // Radio aproximado para que las fotos no se solapen mucho
  const radius = Math.max(180, Math.round(itemW / (2 * Math.tan(Math.PI / Math.max(total, 1))) + 20));
  // Ajustar al tamaño del escenario
  return Math.min(radius, Math.round(stage.width / 2 + 40));
}

function animateCarousel() {
  if (!newyearScene.classList.contains("open")) return;

  // Auto-rotación lenta
  if (carouselAutoRotate && !carouselDragging) {
    carouselTargetAngle += 0.25;
  }

  // Suavizado
  carouselAngle += (carouselTargetAngle - carouselAngle) * 0.12;

  // Aplicar
  carouselRing.style.transform = `rotateY(${carouselAngle}deg)`;

  // Ajustar opacidad/escala por profundidad
  const total = carouselItems.length;
  if (total > 0) {
    carouselItems.forEach((obj, i) => {
      const baseAngle = i * (360 / total);
      const worldAngle = (baseAngle + carouselAngle) % 360;
      const rad = worldAngle * Math.PI / 180;
      const z = Math.cos(rad); // 1 al frente, -1 atrás

      // Escala y opacidad según profundidad
      const scale = 0.75 + (z + 1) * 0.2;
      const opacity = 0.5 + (z + 1) * 0.25;
      obj.el.style.filter = `brightness(${0.75 + (z + 1) * 0.15})`;
      obj.el.style.opacity = opacity;
      // El transform de cada item ya tiene rotateY + translateZ, pero podemos añadir scale
      // Para evitar romper la posición, usamos scale en un wrapper: mejor no tocarlo.
    });
  }

  carouselRAF = requestAnimationFrame(animateCarousel);
}

// =========================================================
// INTERACCIÓN DEL CARRUSEL
// =========================================================

// Arrastre con puntero
carouselStage.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".carousel-nav")) return;
  carouselDragging = true;
  carouselLastX = e.clientX;
  carouselAutoRotate = false;
  carouselStage.setPointerCapture(e.pointerId);
});

carouselStage.addEventListener("pointermove", (e) => {
  if (!carouselDragging) return;
  const dx = e.clientX - carouselLastX;
  carouselLastX = e.clientX;
  carouselTargetAngle += dx * 0.4;
});

carouselStage.addEventListener("pointerup", (e) => {
  carouselDragging = false;
  // Reanudar auto-rotación tras un momento
  clearTimeout(carousel._resumeT);
  carousel._resumeT = setTimeout(() => {
    carouselAutoRotate = true;
  }, 2500);
});

carouselStage.addEventListener("pointercancel", () => {
  carouselDragging = false;
});

// Flechas
carouselPrev.addEventListener("click", () => {
  const total = carouselItems.length;
  if (!total) return;
  carouselAutoRotate = false;
  carouselTargetAngle += 360 / total;
  clearTimeout(carousel._resumeT);
  carousel._resumeT = setTimeout(() => { carouselAutoRotate = true; }, 3000);
});

carouselNext.addEventListener("click", () => {
  const total = carouselItems.length;
  if (!total) return;
  carouselAutoRotate = false;
  carouselTargetAngle -= 360 / total;
  clearTimeout(carousel._resumeT);
  carousel._resumeT = setTimeout(() => { carouselAutoRotate = true; }, 3000);
});

// Rueda del ratón / gesto
carouselStage.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    e.preventDefault();
    carouselAutoRotate = false;
    carouselTargetAngle += e.deltaX * 0.3;
    clearTimeout(carousel._resumeT);
    carousel._resumeT = setTimeout(() => { carouselAutoRotate = true; }, 3000);
  }
}, { passive: false });

// Teclado
document.addEventListener("keydown", (e) => {
  if (!newyearScene.classList.contains("open")) return;
  if (finaleOverlay.classList.contains("open")) {
    if (e.key === "Escape") cerrarPresentacionFinal();
    return;
  }
  if (e.key === "ArrowLeft") {
    carouselAutoRotate = false;
    carouselTargetAngle -= 30;
  }
  if (e.key === "ArrowRight") {
    carouselAutoRotate = false;
    carouselTargetAngle += 30;
  }
  if (e.key === "Escape") cerrarEscenaNewyear();
});

// Salir de la escena
leaveNewyearBtn.addEventListener("click", cerrarEscenaNewyear);

function cerrarEscenaNewyear() {
  newyearScene.classList.remove("open");
  newyearScene.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (carouselRAF) cancelAnimationFrame(carouselRAF);
  carouselRAF = null;
}

// Recalcular radio al redimensionar
window.addEventListener("resize", () => {
  if (!newyearScene.classList.contains("open")) return;
  const total = carouselItems.length;
  if (!total) return;
  carouselRadius = calcularRadio(total);
  carouselItems.forEach((obj, i) => {
    obj.el.style.transform =
      `rotateY(${i * (360 / total)}deg) translateZ(${carouselRadius}px)`;
  });
});

// =========================================================
// PRESENTACIÓN FINAL (al tocar la foto de la cámara)
// =========================================================

const FINALE_MESSAGES = [
  "Que nunca te falten razones para sonreír y personas que te hagan bien.",
  "Gracias por este año. Ojalá el próximo esté lleno de cosas bonitas para ti.",
  "Que lo vivido se quede y lo que viene sea aún mejor.",
  "Brilla siempre, que el mundo necesita más personas como tú.",
  "Feliz año nuevo. Que todo lo bueno te encuentre."
];

function abrirPresentacionFinal() {
  // Elegir mensaje (aleatorio, pero siempre bonito)
  const msg = FINALE_MESSAGES[Math.floor(Math.random() * FINALE_MESSAGES.length)];
  finaleMessage.textContent = msg;

  finaleOverlay.classList.add("open");
  finaleOverlay.setAttribute("aria-hidden", "false");

  // Reiniciar animación del flash
  const flash = finaleOverlay.querySelector(".finale-flash");
  flash.style.animation = "none";
  void flash.offsetWidth;
  flash.style.animation = "";
}

function cerrarPresentacionFinal() {
  finaleOverlay.classList.remove("open");
  finaleOverlay.setAttribute("aria-hidden", "true");
}

finaleCloseBtn.addEventListener("click", cerrarPresentacionFinal);

finaleOverlay.addEventListener("click", (e) => {
  if (e.target === finaleOverlay) cerrarPresentacionFinal();
});

// =========================================================
// CERRAR SESIÓN
// =========================================================

function logout() {
  clearTransitionTimers();
  clearCountdownTimers();
  cerrarLightbox();
  cerrarEscenaNewyear();
  cerrarPresentacionFinal();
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

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// FUNCIONES GLOBALES
// =========================================================

window.logout = logout;
window.volverAlPerfil = volverAlPerfil;
window.cerrarLightbox = cerrarLightbox;

// =========================================================
// EXTRAS VISUALES
// =========================================================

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