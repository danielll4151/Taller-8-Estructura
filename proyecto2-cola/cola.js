// ============================================================
//  cola.js  –  Cola FIFO con CRUD
//  First In · First Out
// ============================================================

// ── Nodo de la cola ─────────────────────────────────────────
class NodoCola {
  constructor(valor) {
    this.valor     = valor;
    this.siguiente = null;   // apuntador al siguiente nodo en la cola
  }
}

// ==============================================================
//  CLASE COLA FIFO
// ==============================================================
class ColaFIFO {
  constructor() {
    this.frente = null;   // primer elemento (salida)
    this.rear   = null;   // último elemento  (entrada)
    this.tamano = 0;
  }

  // ── Encolar: agrega al rear ──────────────────────────────
  encolar(valor) {
    var nuevoNodo = new NodoCola(valor);

    // Si la cola está vacía, frente y rear apuntan al mismo nodo
    if (this.rear === null) {
      this.frente = nuevoNodo;
      this.rear   = nuevoNodo;
      this.tamano++;
      return;
    }

    // El nuevo nodo se enlaza después del rear actual
    this.rear.siguiente = nuevoNodo;

    // El rear ahora es el nuevo nodo
    this.rear = nuevoNodo;
    this.tamano++;
  }

  // ── Desencolar: extrae del frente ────────────────────────
  desencolar() {
    // No se puede desencolar si la cola está vacía
    if (this.frente === null) {
      return null;
    }

    var valorExtraido = this.frente.valor;

    // Avanzar el frente al siguiente nodo
    this.frente = this.frente.siguiente;

    // Si la cola quedó vacía después de desencolar, limpiar rear
    if (this.frente === null) {
      this.rear = null;
    }

    this.tamano--;
    return valorExtraido;
  }

  // ── Peek: ver el frente sin extraer ─────────────────────
  peek() {
    if (this.frente === null) {
      return null;
    }
    return this.frente.valor;
  }

  // ── Buscar: devuelve posición o -1 ───────────────────────
  buscar(valor) {
    var actual = this.frente;
    var indice = 0;

    while (actual !== null) {
      if (actual.valor === valor) {
        return indice;
      }
      actual = actual.siguiente;
      indice++;
    }

    return -1;
  }

  // ── Actualizar: cambia valorViejo por valorNuevo ─────────
  actualizar(valorViejo, valorNuevo) {
    var actual = this.frente;

    while (actual !== null) {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  // ── Vaciar: elimina todos los nodos ─────────────────────
  vaciar() {
    // Simplemente apuntamos frente y rear a null
    // El recolector de basura limpia los nodos
    this.frente = null;
    this.rear   = null;
    this.tamano = 0;
  }

  // ── estaVacia: verifica si la cola no tiene elementos ────
  estaVacia() {
    return this.frente === null;
  }

  // ── toArray: convierte la cola en arreglo para visualizar
  toArray() {
    var resultado = [];
    var actual    = this.frente;

    while (actual !== null) {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    }

    return resultado;
  }
}

// ==============================================================
//  INSTANCIA Y CONTROLADOR UI
// ==============================================================
var cola = new ColaFIFO();

// Encolar un elemento
function encolar() {
  var input = document.getElementById('enqInput');
  var valor = input.value.trim();

  if (valor === '') {
    registrarLog('Ingrese un valor para encolar.', 'err');
    return;
  }

  cola.encolar(valor);
  registrarLog('Encolado: "' + valor + '" → agregado al rear.', 'ok');
  input.value = '';
  renderizar();
}

// Desencolar el frente
function desencolar() {
  if (cola.estaVacia()) {
    registrarLog('La cola está vacía. No hay nada que desencolar.', 'err');
    return;
  }

  var extraido = cola.desencolar();
  registrarLog('Desencolado: "' + extraido + '" ← extraído del frente.', 'ok');
  renderizar();
}

// Ver el frente sin extraer
function peek() {
  if (cola.estaVacia()) {
    registrarLog('La cola está vacía. No hay frente que mostrar.', 'err');
    return;
  }

  var valor = cola.peek();
  registrarLog('Peek → Frente es: "' + valor + '" (no se extrajo).', 'info');

  // Resaltar el nodo frente visualmente
  var elem = document.querySelector('.front-elem');
  if (elem) {
    elem.classList.add('highlight');
    setTimeout(function() { elem.classList.remove('highlight'); }, 1800);
  }
}

// Buscar un valor dentro de la cola
function buscar() {
  var input = document.getElementById('searchInput');
  var valor = input.value.trim();

  if (valor === '') {
    registrarLog('Ingrese un valor para buscar.', 'err');
    return;
  }

  var pos = cola.buscar(valor);

  if (pos !== -1) {
    registrarLog('Encontrado: "' + valor + '" está en la posición ' + pos + '.', 'info');
    resaltarPosicion(pos);
  } else {
    registrarLog('No encontrado: "' + valor + '" no está en la cola.', 'err');
  }

  input.value = '';
}

// Actualizar un valor existente
function actualizar() {
  var oldInput = document.getElementById('oldVal');
  var newInput = document.getElementById('newVal');
  var viejo    = oldInput.value.trim();
  var nuevo    = newInput.value.trim();

  if (viejo === '' || nuevo === '') {
    registrarLog('Complete "Valor viejo" y "Valor nuevo" para actualizar.', 'err');
    return;
  }

  var ok = cola.actualizar(viejo, nuevo);

  if (ok) {
    registrarLog('Actualizado: "' + viejo + '" → "' + nuevo + '".', 'ok');
  } else {
    registrarLog('No se encontró el valor "' + viejo + '" en la cola.', 'err');
  }

  oldInput.value = '';
  newInput.value = '';
  renderizar();
}

// Vaciar toda la cola
function vaciar() {
  if (cola.estaVacia()) {
    registrarLog('La cola ya está vacía.', 'info');
    return;
  }

  cola.vaciar();
  registrarLog('Cola vaciada completamente.', 'info');
  renderizar();
}

// ==============================================================
//  RENDERIZADO VISUAL
// ==============================================================
function renderizar() {
  var contenedor = document.getElementById('colaVisual');
  var arreglo    = cola.toArray();

  // Actualizar estadísticas
  document.getElementById('statSize').textContent  = cola.tamano;
  document.getElementById('statFront').textContent = cola.estaVacia() ? '—' : cola.peek();
  document.getElementById('statRear').textContent  = cola.estaVacia() ? '—' : arreglo[arreglo.length - 1];
  document.getElementById('statEmpty').textContent = cola.estaVacia() ? 'Sí' : 'No';

  contenedor.innerHTML = '';

  if (arreglo.length === 0) {
    contenedor.innerHTML = '<div class="empty-q">[ Cola vacía – use Encolar para agregar elementos ]</div>';
    return;
  }

  // Renderizar cada elemento de la cola
  arreglo.forEach(function(valor, i) {
    var wrap = document.createElement('div');
    wrap.className = 'q-elem-wrap';

    // Elemento de cola
    var elem = document.createElement('div');
    elem.className = 'q-elem';
    elem.id        = 'qe-' + i;

    // Posición
    var pos = document.createElement('span');
    pos.className   = 'q-pos';
    pos.textContent = '[' + i + ']';

    // Valor
    var val = document.createElement('span');
    val.className   = 'q-val';
    val.textContent = valor;
    val.title       = valor;

    // Etiqueta frente / rear
    var tag = document.createElement('span');
    tag.className = 'q-tag';

    if (i === 0 && arreglo.length === 1) {
      elem.classList.add('front-elem');
      tag.textContent = 'frente/rear';
    } else if (i === 0) {
      elem.classList.add('front-elem');
      tag.textContent = 'frente';
    } else if (i === arreglo.length - 1) {
      elem.classList.add('rear-elem');
      tag.textContent = 'rear';
    }

    elem.appendChild(pos);
    elem.appendChild(val);
    elem.appendChild(tag);
    wrap.appendChild(elem);

    // Flecha entre elementos
    if (i < arreglo.length - 1) {
      var arrow = document.createElement('span');
      arrow.className   = 'q-arrow';
      arrow.textContent = '→';
      wrap.appendChild(arrow);
    }

    contenedor.appendChild(wrap);
  });
}

// Resaltar elemento en posición específica
function resaltarPosicion(pos) {
  var elem = document.getElementById('qe-' + pos);
  if (!elem) { return; }
  elem.classList.add('highlight');
  setTimeout(function() { elem.classList.remove('highlight'); }, 2000);
}

// Registrar mensaje en el log
function registrarLog(mensaje, tipo) {
  var logDiv = document.getElementById('logCola');
  var entry  = document.createElement('div');
  entry.className = 'l-entry l-' + tipo;

  var hora = new Date().toLocaleTimeString('es-CO');
  entry.textContent = '[' + hora + '] ' + mensaje;

  logDiv.prepend(entry);

  // Limitar a 30 entradas
  if (logDiv.children.length > 30) {
    logDiv.removeChild(logDiv.lastChild);
  }
}

// Renderizado inicial
renderizar();
