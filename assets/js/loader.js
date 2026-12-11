/* Loader de arranque tipo consola para la portada.
   Se muestra una vez por sesión, dura menos de 2 segundos, se salta con un clic
   o una tecla y no aparece si la persona pidió reducir el movimiento. */
(function () {
  try {
    if (sessionStorage.getItem("arranqueVisto")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("arranqueVisto", "1");
  } catch (e) { return; }

  var lineas = [
    "Cargando modelos financieros",
    "Calibrando simulación Monte Carlo (10,000 iteraciones)",
    "Conectando complementos GLM para Excel y PowerPoint",
    "Verificando credenciales: CFA · FMVA · FPAP · AIFP",
    "Sistema listo"
  ];

  var raiz = document.createElement("div");
  raiz.id = "arranque";
  raiz.setAttribute("aria-hidden", "true");
  var html = '<div class="arranque-caja">' +
    '<div class="arranque-prompt">fjgl96 ~ $ <span>iniciar portafolio</span></div>';
  for (var i = 0; i < lineas.length; i++) {
    html += '<div class="arranque-linea">[ <span class="arranque-ok">OK</span> ] ' + lineas[i] + '</div>';
  }
  html += '<div class="arranque-barra"><div class="arranque-relleno"></div></div>' +
    '<div class="arranque-pie"><span class="arranque-pct">0%</span><span>clic para saltar <span class="arranque-cursor"></span></span></div>' +
    '</div>';
  raiz.innerHTML = html;
  document.body.appendChild(raiz);

  var filas = raiz.querySelectorAll(".arranque-linea");
  var barra = raiz.querySelector(".arranque-relleno");
  var pct = raiz.querySelector(".arranque-pct");
  var paso = 0, cerrado = false, timers = [];

  function cerrar() {
    if (cerrado) return;
    cerrado = true;
    for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
    raiz.classList.add("arranque--fuera");
    setTimeout(function () { if (raiz.parentNode) raiz.parentNode.removeChild(raiz); }, 500);
    document.removeEventListener("keydown", cerrar);
  }

  function avanzar() {
    if (cerrado) return;
    if (paso < filas.length) {
      filas[paso].classList.add("visible");
      paso++;
      var p = Math.round(paso / filas.length * 100);
      barra.style.width = p + "%";
      pct.textContent = p + "%";
      timers.push(setTimeout(avanzar, 260));
    } else {
      timers.push(setTimeout(cerrar, 350));
    }
  }

  raiz.addEventListener("click", cerrar);
  document.addEventListener("keydown", cerrar);
  timers.push(setTimeout(avanzar, 150));
  /* Tope de seguridad: pase lo que pase, a los 3 segundos se va. */
  setTimeout(cerrar, 3000);
})();
