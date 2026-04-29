// ============================================================
//  pila.js  –  Pila LIFO con CRUD
//  Last In · First Out
// ============================================================

// ── Nodo de la pila ─────────────────────────────────────────
class NodoPila {
  constructor(valor) {
    this.valor    = valor;
    this.anterior = null;   // apuntador al nodo que estaba debajo
  }
}

// ==============================================================
//  CLASE PILA LIFO
// ==============================================================
class PilaLIFO {
  constructor() {
    this.tope   = null;   // nodo en la cima de la pila
    this.altura = 0;      // cantidad de elementos
  }

  // ── Push: apila un elemento en el tope ──────────────────
  push(valor) {
    var nuevoNodo = new NodoPila(valor);

    // El nuevo nodo apunta al tope actual (queda debajo de él)
    nuevoNodo.anterior = this.tope;

    // El nuevo nodo pasa a ser el tope
    this.tope = nuevoNodo;
    this.altura++;
  }

  // ── Pop: desapila el elemento del tope ──────────────────
  pop() {
    // No se puede desapilar si la pila está vacía
    if (this.tope === null) {
      return null;
    }

    var valorExtraido = this.tope.valor;

    // El tope retrocede al nodo anterior
    this.tope = this.tope.anterior;
    this.altura--;

    return valorExtraido;
  }

  // ── Peek: ver el tope sin extraer ────────────────────────
  peek() {
    if (this.tope === null) {
      return null;
    }
    return this.tope.valor;
  }

  // ── Buscar: devuelve posición desde el tope (0 = tope) ──
  buscar(valor) {
    var actual = this.tope;
    var indice = 0;

    while (actual !== null) {
      if (actual.valor === valor) {
        return indice;
      }
      actual = actual.anterior;
      indice++;
    }

    return -1;
  }

  // ── Actualizar: cambia valorViejo por valorNuevo ─────────
  actualizar(valorViejo, valorNuevo) {
    var actual = this.tope;

    while (actual !== null) {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.anterior;
    }

    return false;
  }

  // ── Vaciar: elimina todos los nodos de la pila ──────────
  vaciar() {
    // Ponemos tope en null y altura en 0
    // Los nodos quedan sin referencia y serán recolectados
    this.tope   = null;
    this.altura = 0;
  }

  // ── estaVacia: indica si la pila no tiene elementos ─────
  estaVacia() {
    return this.tope === null;
  }

  // ── toArray: convierte la pila en array (tope primero) ──
  toArray() {
    var resultado = [];
    var actual    = this.tope;

    while (actual !== null) {
      resultado.push(actual.valor);
      actual = actual.anterior;
    }

    // El resultado[0] es el tope, el último es la base
    return resultado;
  }
}

// ==============================================================
//  INSTANCIA Y CONTROLADOR UI
// ==============================================================
var pila = new PilaLIFO();

// Push – Apilar un elemento
function apilar() {
  var input = document.getElementById('pushInput');
  var valor = input.value.trim();

  if (valor === '') {
    registrarLog('Ingrese un valor para apilar.', 'err');
    return;
  }

  pila.push(valor);
  registrarLog('Push: "' + valor + '" apilado en el tope.', 'ok');
  input.value = '';
  renderizar();
}

// Pop – Desapilar el elemento del tope
function desapilar() {
  if (pila.estaVacia()) {
    registrarLog('La pila está vacía. No hay nada que desapilar.', 'err');
    return;
  }

  var extraido = pila.pop();
  registrarLog('Pop: "' + extraido + '" extraído del tope.', 'ok');
  renderizar();
}

// Peek – Ver el tope sin extraer
function peek() {
  if (pila.estaVacia()) {
    registrarLog('La pila está vacía. No hay tope que mostrar.', 'err');
    return;
  }

  var valor = pila.peek();
  registrarLog('Peek → Tope es: "' + valor + '" (no se extrajo).', 'info');

  // Resaltar visualmente el tope
  var topeElem = document.querySelector('.tope');
  if (topeElem) {
    topeElem.classList.add('highlight');
    setTimeout(function() { topeElem.classList.remove('highlight'); }, 1800);
  }
}

// Buscar un valor en la pila
function buscar() {
  var input = document.getElementById('searchInput');
  var valor = input.value.trim();

  if (valor === '') {
    registrarLog('Ingrese un valor para buscar.', 'err');
    return;
  }

  var pos = pila.buscar(valor);

  if (pos !== -1) {
    var desc = pos === 0 ? ' (es el tope)' : ' (' + pos + ' posiciones desde el tope)';
    registrarLog('Encontrado: "' + valor + '" en posición ' + pos + desc + '.', 'info');
    resaltarPosicion(pos);
  } else {
    registrarLog('No encontrado: "' + valor + '" no está en la pila.', 'err');
  }

  input.value = '';
}

// Actualizar un valor existente en la pila
function actualizar() {
  var oldInput = document.getElementById('oldVal');
  var newInput = document.getElementById('newVal');
  var viejo    = oldInput.value.trim();
  var nuevo    = newInput.value.trim();

  if (viejo === '' || nuevo === '') {
    registrarLog('Complete "Valor viejo" y "Valor nuevo" para actualizar.', 'err');
    return;
  }

  var ok = pila.actualizar(viejo, nuevo);

  if (ok) {
    registrarLog('Actualizado: "' + viejo + '" → "' + nuevo + '".', 'ok');
  } else {
    registrarLog('No se encontró el valor "' + viejo + '" en la pila.', 'err');
  }

  oldInput.value = '';
  newInput.value = '';
  renderizar();
}

// Vaciar toda la pila
function vaciar() {
  if (pila.estaVacia()) {
    registrarLog('La pila ya está vacía.', 'info');
    return;
  }

  pila.vaciar();
  registrarLog('Pila vaciada completamente.', 'info');
  renderizar();
}

// ==============================================================
//  RENDERIZADO VISUAL
// ==============================================================
function renderizar() {
  var contenedor = document.getElementById('pilaVisual');
  var arreglo    = pila.toArray();   // arreglo[0] = tope

  // Actualizar estadísticas
  document.getElementById('sHeight').textContent = pila.altura;
  document.getElementById('sTop').textContent    = pila.estaVacia() ? '—' : pila.peek();
  document.getElementById('sEmpty').textContent  = pila.estaVacia() ? 'Sí' : 'No';

  contenedor.innerHTML = '';

  if (arreglo.length === 0) {
    contenedor.innerHTML = '<div class="empty-stack">[ Pila vacía – use Push para apilar ]</div>';
    return;
  }

  // Renderizar cada elemento; arreglo[0] es el tope (se muestra primero/arriba)
  arreglo.forEach(function(valor, i) {
    var elem = document.createElement('div');
    elem.className = 'stack-elem';
    elem.id        = 'se-' + i;

    // Marcar el tope
    if (i === 0) {
      elem.classList.add('tope');
    }

    // Posición (0 = tope)
    var pos = document.createElement('span');
    pos.className   = 'elem-pos';
    pos.textContent = '[' + i + ']';

    // Valor
    var val = document.createElement('span');
    val.className   = 'elem-val';
    val.textContent = valor;
    val.title       = valor;

    elem.appendChild(pos);
    elem.appendChild(val);

    // Etiqueta "TOPE" solo para el primer elemento
    if (i === 0) {
      var tag = document.createElement('span');
      tag.className   = 'elem-tag';
      tag.textContent = 'TOPE';
      elem.appendChild(tag);
    }

    contenedor.appendChild(elem);
  });
}

// Resaltar elemento encontrado por posición
function resaltarPosicion(pos) {
  var elem = document.getElementById('se-' + pos);
  if (!elem) { return; }
  elem.classList.add('highlight');
  setTimeout(function() { elem.classList.remove('highlight'); }, 2000);
}

// Registrar mensaje en el log
function registrarLog(mensaje, tipo) {
  var logDiv = document.getElementById('logPila');
  var entry  = document.createElement('div');
  entry.className = 'p-entry p-' + tipo;

  var hora = new Date().toLocaleTimeString('es-CO');
  entry.textContent = '[' + hora + '] ' + mensaje;

  logDiv.prepend(entry);

  // Limitar a 30 entradas en el log
  if (logDiv.children.length > 30) {
    logDiv.removeChild(logDiv.lastChild);
  }
}

// Renderizado inicial
renderizar();
