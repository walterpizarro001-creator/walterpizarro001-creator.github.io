//© Zero - Código libre no comercial


// Cargar el SVG y animar los corazones
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    // Animación de "dibujo" para todos los paths
    const allPaths = Array.from(svg.querySelectorAll('path'));
    allPaths.forEach(path => {
      // Guardar el color original del fill
      const originalFill = path.getAttribute('fill') || '#000';
      
      // Configurar el stroke para la animación de dibujo
      path.style.stroke = originalFill; // Usar el mismo color del fill
      path.style.strokeWidth = '3';
      path.style.fill = 'none'; // Temporalmente sin relleno
      path.style.fillOpacity = '0';
      
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
      
      // Guardar el fill original como data attribute
      path.setAttribute('data-original-fill', originalFill);
    });

    // Forzar reflow y luego animar
    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.5s cubic-bezier(0.65, 0, 0.35, 1) ${i * 0.06}s, fill-opacity 0.8s ease-out ${1.2 + i * 0.06}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          // Restaurar el fill original
          const originalFill = path.getAttribute('data-original-fill');
          path.style.fill = originalFill;
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1500 + i * 60);
      });

      // Después de la animación de dibujo, hacer que la rosa se "forme"
      const totalDuration = 1500 + (allPaths.length - 1) * 60 + 800;
      setTimeout(() => {
        // Activar animación de formación
        container.classList.add('forming');
        
        // Después de la animación de formación, mover a la esquina
        setTimeout(() => {
          container.classList.remove('forming');
          container.classList.add('move-and-scale');
          
          // Mostrar texto después de que se mueva a la esquina
          setTimeout(() => {
            showDedicationText();
            startFloatingObjects();
            showCountdown();
            playBackgroundMusic();
            showDecorativeTree();
          }, 1800); // Tiempo de la transición de movimiento
        }, 1200); // Duración de la animación de formación
      }, totalDuration);
    }, 50);
  });

// Array de diálogos
const dialogues = [
  'Dicen que un año para nosotros son como siete para un gato. Si sacamos cuentas, en tiempo gatuno ya ha pasado un buen tiempo desde que no cruzamos palabras. Entre tanto \'us us\' y videos de gatitos que solíamos mandarnos, este tiempo separados se ha sentido como si hubiera gastado ya tres de mis siete vidas extrañandote.',
  'Fuera de bromas, respeté tu espacio porque entendí que lo necesitabas, pero eso no significa que haya dejado de pensar en ti ni un solo día. Me hubiera encantado compartir este día contigo, y aunque acepto que mis malas decisiones nos trajeron aquí, me niego a aceptar que el final sea simplemente el silencio.',
  'Mi intención con estas flores y este mensaje no es intentar \'comprar tu perdón\', sino demostrarte que no eres alguien que pueda olvidar de la noche a la mañana. Me dolió saber por lo que estás pasando con tu salud y ese diagnóstico de 8 meses, de verdad espero que tu recuperación sea lo más tranquila posible y que sepas que me preocupo por ti.',
  'No te pido que hagas excepciones con tus reglas, solo te pido una oportunidad para demostrarte que puedes volver a confiar en mí. Me encantaría retomar lo que dejamos inconcluso, pero a tu ritmo y sin ser una carga. Quiero seguir aquí para ti, que tengas a alguien a quien contarle lo bueno.\nEso es todo lo que quisiera que sepas por ahora, no hace falta que me contestes de ninguna manera, yo luego de un rato te escribo para saber cómo estas <3 (Suponiendo que no hay problema en que lo haga jaja).'
];

let currentDialogueIndex = 0;

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() { //seguidores
  const text = dialogues[currentDialogueIndex];
  const container = document.getElementById('dedication-text');
  const textContent = document.getElementById('dialogue-content') || createDialogueContent();
  const hat = document.getElementById('hat-decoration');
  
  container.classList.add('typing');
  if (hat) hat.classList.add('visible');
  textContent.textContent = '';
  
  let i = 0;
  function type() {
    if (i <= text.length) {
      textContent.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 175 : 23);
    } else {
      // Al terminar el typing, mostrar la flecha
      showNextArrow();
    }
  }
  type();
}

function createDialogueContent() {
  const container = document.getElementById('dedication-text');
  const content = document.createElement('div');
  content.id = 'dialogue-content';
  content.className = 'dialogue-content';
  
  const arrow = document.createElement('div');
  arrow.id = 'next-arrow';
  arrow.className = 'next-arrow';
  arrow.innerHTML = 'Tap aqui mi corazon';
  arrow.style.display = 'none';
  arrow.onclick = nextDialogue;
  
  const prevArrow = document.createElement('div');
  prevArrow.id = 'prev-arrow';
  prevArrow.className = 'prev-arrow';
  prevArrow.innerHTML = '↩';
  prevArrow.style.display = 'none';
  prevArrow.onclick = previousDialogue;
  
  container.innerHTML = '';
  container.appendChild(content);
  container.appendChild(prevArrow);
  container.appendChild(arrow);
  
  return content;
}

function showNextArrow() {
  const arrow = document.getElementById('next-arrow');
  const prevArrow = document.getElementById('prev-arrow');
  
  if (arrow && currentDialogueIndex < dialogues.length - 1) {
    arrow.style.display = 'block';
    setTimeout(() => {
      arrow.classList.add('visible');
    }, 100);
  }
  
  // Mostrar botón de retroceso si no estamos en el primer diálogo
  if (prevArrow && currentDialogueIndex > 0) {
    prevArrow.style.display = 'block';
    setTimeout(() => {
      prevArrow.classList.add('visible');
    }, 100);
  }
  // No mostrar firma en el último diálogo
}

function nextDialogue() {
  currentDialogueIndex++;
  if (currentDialogueIndex < dialogues.length) {
    const arrow = document.getElementById('next-arrow');
    const prevArrow = document.getElementById('prev-arrow');
    if (arrow) {
      arrow.classList.remove('visible');
      arrow.style.display = 'none';
    }
    if (prevArrow) {
      prevArrow.classList.remove('visible');
      prevArrow.style.display = 'none';
    }
    showDedicationText();
  } else {
    // Ya no hay más diálogos, ocultar flecha
    currentDialogueIndex = dialogues.length - 1;
    const arrow = document.getElementById('next-arrow');
    if (arrow) {
      arrow.style.display = 'none';
    }
  }
}

function previousDialogue() {
  if (currentDialogueIndex > 0) {
    currentDialogueIndex--;
    const arrow = document.getElementById('next-arrow');
    const prevArrow = document.getElementById('prev-arrow');
    if (arrow) {
      arrow.classList.remove('visible');
      arrow.style.display = 'none';
    }
    if (prevArrow) {
      prevArrow.classList.remove('visible');
      prevArrow.style.display = 'none';
    }
    showDedicationText();
  }
}

// Firma manuscrita animada
function showSignature() {
  // Cambia para buscar la firma dentro del contenedor de dedicatoria
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, Zero";
  signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    
    // 5% de probabilidad de que sea una tortuga 🐢 (~cada 10 segundos)
    const isTurtle = Math.random() < 0.05;
    
    if (isTurtle) {
      el.className = 'floating-turtle';
      el.innerHTML = '🐢';
    } else {
      el.className = 'floating-petal';
    }
    
    // Posición inicial - desde abajo de la pantalla
    const startX = Math.random() * 100; // 0-100%
    const startY = 100 + Math.random() * 5; // Justo debajo de la pantalla visible
    
    el.style.left = `${startX}%`;
    el.style.top = `${startY}%`;
    el.style.opacity = '0';
    el.style.transform = 'translateY(0) translateX(0) scale(1) rotate(0deg)';
    
    container.appendChild(el);

    // Iniciar animación después de un breve delay
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Configuración de la animación
        const duration = 8000 + Math.random() * 4000; // 8-12 segundos
        const driftX = (Math.random() - 0.5) * 150; // Movimiento horizontal -75 a 75px
        const finalY = -120; // Desplazamiento hacia arriba
        const finalScale = 0.7 + Math.random() * 0.5; // Escala final variable
        const rotation = Math.random() * 720 - 360; // Rotación aleatoria
        
        el.style.transition = `transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 2s ease-in-out`;
        el.style.transform = `translateY(${finalY}vh) translateX(${driftX}px) scale(${finalScale}) rotate(${rotation}deg)`;
        el.style.opacity = '0.8';
        
        // Fade out al final
        setTimeout(() => {
          el.style.opacity = '0';
        }, duration - 2000);
      });
    });

    // Eliminar después de animar
    setTimeout(() => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, 14000);

    // Generar más objetos con intervalos variables
    if (count++ < 40) {
      setTimeout(spawn, 300 + Math.random() * 600);
    } else {
      setTimeout(spawn, 1000 + Math.random() * 1500);
    }
  }
  spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let eventParam = getURLParam('event');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2024-08-03T00:00:00'); 
  let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2025-08-03T00:00:00');

  container.innerHTML = '¿Ya pasaron 2 años?';
  container.classList.add('visible');
}

// --- Música de fondo ---
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  // --- Opción archivo local por parámetro 'musica' ---
  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    // Decodifica y previene rutas maliciosas
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  // --- Opción YouTube (solo mensaje de ayuda) ---
  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    // Muestra mensaje de ayuda para descargar el audio
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio (por ejemplo, usando y2mate, 4K Video Downloader, etc.), colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  // Botón de música desactivado
  /*
  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255,255,255,0.85)';
    btn.style.border = 'none';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.1em';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  */
  
  audio.volume = 0.7;
  audio.loop = true;
  // Intentar reproducir inmediatamente
  audio.play().then(() => {
    // btn.textContent = '🔊 Música';
  }).catch(() => {
    // Si falla el autoplay, esperar click en el botón
    // btn.textContent = '▶️ Música';
  });
  
  /* Funcionalidad del botón comentada
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
  */
}

// Mostrar árbol decorativo
function showDecorativeTree() {
  const tree = document.getElementById('decorative-tree');
  if (tree) {
    setTimeout(() => {
      tree.classList.add('visible');
      // Iniciar la caída de corazones del árbol
      setTimeout(startFallingHearts, 1000);
    }, 300);
  }
}

// Corazones cayendo del árbol decorativo
function startFallingHearts() {
  const container = document.getElementById('floating-objects');
  
  function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.innerHTML = '❤️';
    
    // Posición inicial desde el área del árbol (más centrado)
    const startX = 60 + Math.random() * 35; // Entre 60-95% (zona del árbol expandida)
    const startY = 10 + Math.random() * 40; // Entre 10-50% de altura
    
    heart.style.left = `${startX}%`;
    heart.style.top = `${startY}%`;
    heart.style.opacity = '0';
    
    container.appendChild(heart);
    
    // Iniciar animación
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const duration = 3000 + Math.random() * 2000; // 3-5 segundos
        const driftX = -30 - Math.random() * 60; // Movimiento hacia la izquierda
        const fallY = (100 - startY) - 2; // Caída hasta el suelo (98%)
        const rotation = Math.random() * 360; // Rotación aleatoria
        const finalScale = 0.6 + Math.random() * 0.3; // Escala final
        
        heart.style.transition = `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        heart.style.transform = `translateX(${driftX}px) translateY(${fallY}vh) rotate(${rotation}deg) scale(${finalScale})`;
        heart.style.opacity = '0.8';
        
        // Fade out antes de llegar al suelo
        setTimeout(() => {
          heart.style.opacity = '0';
        }, duration - 800);
      });
    });
    
    // Eliminar después de animar
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 6000);
    
    // Generar siguiente corazón
    setTimeout(spawnHeart, 400 + Math.random() * 750); // Intervalo variable
  }
  
  spawnHeart();
}

// Intentar reproducir la música lo antes posible (al cargar la página)
window.addEventListener('DOMContentLoaded', () => {
  playBackgroundMusic();
});
