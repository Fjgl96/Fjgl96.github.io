/* Loader de entrada para la portada: cubos isométricos que caen uno a uno y
   arman un bloque. Se muestra una vez por sesión, dura menos de 2 segundos,
   se salta con un clic o una tecla y no aparece si la persona pidió reducir
   el movimiento. */
(function () {
  try {
    if (sessionStorage.getItem("arranqueVisto")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("arranqueVisto", "1");
  } catch (e) { return; }

  var s = 20, cx = 0.866 * s;
  /* Pirámide de 3 niveles: 3x3, 2x2 y 1 cubo. Se dibujan de atrás hacia
     adelante y de abajo hacia arriba para que se tapen bien. */
  var cubos = [];
  var niveles = [3, 2, 1];
  for (var k = 0; k < niveles.length; k++) {
    var n = niveles[k];
    for (var i = 0; i < n; i++) {
      for (var j = 0; j < n; j++) {
        cubos.push({ i: i + k * 0.5, j: j + k * 0.5, k: k });
      }
    }
  }
  cubos.sort(function (a, b) { return a.k - b.k || (a.i + a.j) - (b.i + b.j); });

  function pts(lista) {
    var out = [];
    for (var p = 0; p < lista.length; p++) out.push(lista[p][0].toFixed(1) + "," + lista[p][1].toFixed(1));
    return out.join(" ");
  }

  var svg = '<svg viewBox="-80 -70 160 130" xmlns="http://www.w3.org/2000/svg">';
  for (var c = 0; c < cubos.length; c++) {
    var q = cubos[c];
    var x = (q.i - q.j) * cx;
    var y = (q.i + q.j) * s / 2 - q.k * s - 20;
    svg += '<g class="cubo" style="animation-delay:' + (c * 70) + 'ms">' +
      '<polygon class="cara-top" points="' + pts([[x, y - s], [x + cx, y - s / 2], [x, y], [x - cx, y - s / 2]]) + '"/>' +
      '<polygon class="cara-izq" points="' + pts([[x - cx, y - s / 2], [x, y], [x, y + s], [x - cx, y + s / 2]]) + '"/>' +
      '<polygon class="cara-der" points="' + pts([[x, y], [x + cx, y - s / 2], [x + cx, y + s / 2], [x, y + s]]) + '"/>' +
      '</g>';
  }
  svg += '</svg>';

  var raiz = document.createElement("div");
  raiz.id = "arranque";
  raiz.setAttribute("aria-hidden", "true");
  raiz.innerHTML = svg + '<div class="arranque-nombre">Francisco Guerrero</div>';
  document.body.appendChild(raiz);

  var cerrado = false, timers = [];
  function cerrar() {
    if (cerrado) return;
    cerrado = true;
    for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
    raiz.classList.add("arranque--fuera");
    setTimeout(function () { if (raiz.parentNode) raiz.parentNode.removeChild(raiz); }, 550);
    document.removeEventListener("keydown", cerrar);
  }

  raiz.addEventListener("click", cerrar);
  document.addEventListener("keydown", cerrar);
  var fin = cubos.length * 70 + 420;
  timers.push(setTimeout(function () { raiz.classList.add("arranque--listo"); }, fin));
  timers.push(setTimeout(cerrar, fin + 450));
  /* Tope de seguridad: pase lo que pase, a los 3 segundos se va. */
  setTimeout(cerrar, 3000);
})();
