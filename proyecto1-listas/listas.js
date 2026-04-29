// ============================================================
//  listas.js  –  4 Listas Enlazadas con CRUD
//  Estructuras: Simple, Doble, Circular, Doble Circular
// ============================================================

// ── Nodo base ──────────────────────────────────────────────
class Nodo {
  constructor(valor) {
    this.valor  = valor;
    this.siguiente = null;   // apuntador al nodo siguiente
  }
}

// ── Nodo doble (tiene apuntador anterior también) ──────────
class NodoDoble {
  constructor(valor) {
    this.valor     = valor;
    this.siguiente = null;
    this.anterior  = null;
  }
}

// ==============================================================
//  LISTA SIMPLE
// ==============================================================
class ListaSimple {
  constructor() {
    this.cabeza = null;
    this.tamano = 0;
  }

  // Insertar al final (sin posición) o en posición indicada
  insertar(valor, posicion) {
    var nuevoNodo = new Nodo(valor);

    // Si la lista está vacía simplemente colocamos la cabeza
    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar al inicio cuando posición es 0
    if (posicion === 0) {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar en posición específica
    var actual = this.cabeza;
    var indice = 0;

    // Recorremos hasta llegar al nodo anterior a la posición deseada
    while (actual.siguiente !== null && indice < posicion - 1) {
      actual = actual.siguiente;
      indice++;
    }

    // Enlazamos el nuevo nodo en la posición
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente    = nuevoNodo;
    this.tamano++;
  }

  // Eliminar por valor o por posición
  eliminar(valor, posicion) {
    if (this.cabeza === null) {
      return false;
    }

    // Eliminar la cabeza si coincide
    if (posicion === 0 || this.cabeza.valor === valor) {
      this.cabeza = this.cabeza.siguiente;
      this.tamano--;
      return true;
    }

    var actual = this.cabeza;

    // Recorremos buscando el nodo a eliminar
    while (actual.siguiente !== null) {
      var coincideValor    = actual.siguiente.valor === valor;
      var coincidePosicion = false;

      // Calcular si la posición coincide con el siguiente nodo
      var temp   = this.cabeza;
      var cuenta = 0;
      while (temp !== null) {
        if (temp === actual.siguiente) { coincidePosicion = (cuenta === posicion); break; }
        temp = temp.siguiente;
        cuenta++;
      }

      if (coincideValor || (posicion !== null && coincidePosicion)) {
        actual.siguiente = actual.siguiente.siguiente;
        this.tamano--;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // Buscar nodo por valor, devuelve su posición o -1
  buscar(valor) {
    var actual = this.cabeza;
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

  // Actualizar primer nodo con valorViejo → valorNuevo
  actualizar(valorViejo, valorNuevo) {
    var actual = this.cabeza;
    while (actual !== null) {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // Convertir lista en array para visualización
  toArray() {
    var resultado = [];
    var actual    = this.cabeza;
    while (actual !== null) {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    }
    return resultado;
  }

  limpiar() {
    this.cabeza = null;
    this.tamano = 0;
  }
}

// ==============================================================
//  LISTA DOBLE
// ==============================================================
class ListaDoble {
  constructor() {
    this.cabeza = null;
    this.cola   = null;
    this.tamano = 0;
  }

  insertar(valor, posicion) {
    var nuevoNodo = new NodoDoble(valor);

    // Lista vacía
    if (this.cabeza === null) {
      this.cabeza = nuevoNodo;
      this.cola   = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar al inicio
    if (posicion === 0) {
      nuevoNodo.siguiente  = this.cabeza;
      this.cabeza.anterior = nuevoNodo;
      this.cabeza          = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar al final cuando no hay posición o es mayor al tamaño
    if (posicion === null || posicion >= this.tamano) {
      nuevoNodo.anterior = this.cola;
      this.cola.siguiente = nuevoNodo;
      this.cola          = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar en posición intermedia
    var actual = this.cabeza;
    var indice = 0;
    while (actual !== null && indice < posicion - 1) {
      actual = actual.siguiente;
      indice++;
    }

    // Ajustar los punteros anterior y siguiente
    nuevoNodo.siguiente  = actual.siguiente;
    nuevoNodo.anterior   = actual;
    if (actual.siguiente !== null) {
      actual.siguiente.anterior = nuevoNodo;
    }
    actual.siguiente = nuevoNodo;
    this.tamano++;
  }

  eliminar(valor, posicion) {
    if (this.cabeza === null) { return false; }

    var actual = this.cabeza;
    var indice = 0;

    while (actual !== null) {
      var coincide = actual.valor === valor || indice === posicion;
      if (coincide) {
        // Ajustar punteros del nodo anterior
        if (actual.anterior !== null) {
          actual.anterior.siguiente = actual.siguiente;
        } else {
          this.cabeza = actual.siguiente;
        }
        // Ajustar punteros del nodo siguiente
        if (actual.siguiente !== null) {
          actual.siguiente.anterior = actual.anterior;
        } else {
          this.cola = actual.anterior;
        }
        this.tamano--;
        return true;
      }
      actual = actual.siguiente;
      indice++;
    }
    return false;
  }

  buscar(valor) {
    var actual = this.cabeza;
    var indice = 0;
    while (actual !== null) {
      if (actual.valor === valor) { return indice; }
      actual = actual.siguiente;
      indice++;
    }
    return -1;
  }

  actualizar(valorViejo, valorNuevo) {
    var actual = this.cabeza;
    while (actual !== null) {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  toArray() {
    var resultado = [];
    var actual    = this.cabeza;
    while (actual !== null) {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    }
    return resultado;
  }

  limpiar() {
    this.cabeza = null;
    this.cola   = null;
    this.tamano = 0;
  }
}

// ==============================================================
//  LISTA CIRCULAR
// ==============================================================
class ListaCircular {
  constructor() {
    this.cabeza = null;
    this.tamano = 0;
  }

  insertar(valor, posicion) {
    var nuevoNodo = new Nodo(valor);

    // Lista vacía: el nodo apunta a sí mismo
    if (this.cabeza === null) {
      nuevoNodo.siguiente = nuevoNodo;
      this.cabeza         = nuevoNodo;
      this.tamano++;
      return;
    }

    // Encontrar el último nodo (el que apunta a la cabeza)
    var ultimo = this.cabeza;
    while (ultimo.siguiente !== this.cabeza) {
      ultimo = ultimo.siguiente;
    }

    // Insertar al inicio
    if (posicion === 0) {
      nuevoNodo.siguiente = this.cabeza;
      ultimo.siguiente    = nuevoNodo;
      this.cabeza         = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar al final o sin posición
    if (posicion === null || posicion >= this.tamano) {
      nuevoNodo.siguiente = this.cabeza;
      ultimo.siguiente    = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar en posición intermedia
    var actual = this.cabeza;
    var indice = 0;
    while (indice < posicion - 1) {
      actual = actual.siguiente;
      indice++;
    }
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente    = nuevoNodo;
    this.tamano++;
  }

  eliminar(valor, posicion) {
    if (this.cabeza === null) { return false; }

    // Único elemento
    if (this.tamano === 1) {
      if (this.cabeza.valor === valor || posicion === 0) {
        this.cabeza = null;
        this.tamano = 0;
        return true;
      }
      return false;
    }

    // Encontrar último para mantener la circularidad
    var ultimo = this.cabeza;
    while (ultimo.siguiente !== this.cabeza) {
      ultimo = ultimo.siguiente;
    }

    // Eliminar cabeza
    if (this.cabeza.valor === valor || posicion === 0) {
      ultimo.siguiente = this.cabeza.siguiente;
      this.cabeza      = this.cabeza.siguiente;
      this.tamano--;
      return true;
    }

    // Eliminar otro nodo
    var actual = this.cabeza;
    var indice = 1;
    while (actual.siguiente !== this.cabeza) {
      var coincideValor    = actual.siguiente.valor === valor;
      var coincidePosicion = indice === posicion;
      if (coincideValor || coincidePosicion) {
        actual.siguiente = actual.siguiente.siguiente;
        this.tamano--;
        return true;
      }
      actual = actual.siguiente;
      indice++;
    }
    return false;
  }

  buscar(valor) {
    if (this.cabeza === null) { return -1; }
    var actual = this.cabeza;
    var indice = 0;
    do {
      if (actual.valor === valor) { return indice; }
      actual = actual.siguiente;
      indice++;
    } while (actual !== this.cabeza);
    return -1;
  }

  actualizar(valorViejo, valorNuevo) {
    if (this.cabeza === null) { return false; }
    var actual = this.cabeza;
    do {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.siguiente;
    } while (actual !== this.cabeza);
    return false;
  }

  toArray() {
    if (this.cabeza === null) { return []; }
    var resultado = [];
    var actual    = this.cabeza;
    do {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    } while (actual !== this.cabeza);
    return resultado;
  }

  limpiar() {
    this.cabeza = null;
    this.tamano = 0;
  }
}

// ==============================================================
//  LISTA DOBLE CIRCULAR
// ==============================================================
class ListaDoblecircular {
  constructor() {
    this.cabeza = null;
    this.tamano = 0;
  }

  insertar(valor, posicion) {
    var nuevoNodo = new NodoDoble(valor);

    // Lista vacía: el nodo apunta a sí mismo en ambas direcciones
    if (this.cabeza === null) {
      nuevoNodo.siguiente = nuevoNodo;
      nuevoNodo.anterior  = nuevoNodo;
      this.cabeza         = nuevoNodo;
      this.tamano++;
      return;
    }

    // Nodo cola = anterior de cabeza
    var cola = this.cabeza.anterior;

    // Insertar al inicio
    if (posicion === 0) {
      nuevoNodo.siguiente  = this.cabeza;
      nuevoNodo.anterior   = cola;
      cola.siguiente       = nuevoNodo;
      this.cabeza.anterior = nuevoNodo;
      this.cabeza          = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar al final o sin posición
    if (posicion === null || posicion >= this.tamano) {
      nuevoNodo.siguiente  = this.cabeza;
      nuevoNodo.anterior   = cola;
      cola.siguiente       = nuevoNodo;
      this.cabeza.anterior = nuevoNodo;
      this.tamano++;
      return;
    }

    // Insertar en posición intermedia
    var actual = this.cabeza;
    var indice = 0;
    while (indice < posicion - 1) {
      actual = actual.siguiente;
      indice++;
    }
    nuevoNodo.siguiente   = actual.siguiente;
    nuevoNodo.anterior    = actual;
    actual.siguiente.anterior = nuevoNodo;
    actual.siguiente          = nuevoNodo;
    this.tamano++;
  }

  eliminar(valor, posicion) {
    if (this.cabeza === null) { return false; }

    // Único elemento
    if (this.tamano === 1) {
      if (this.cabeza.valor === valor || posicion === 0) {
        this.cabeza = null;
        this.tamano = 0;
        return true;
      }
      return false;
    }

    var actual = this.cabeza;
    var indice = 0;
    do {
      var coincide = actual.valor === valor || indice === posicion;
      if (coincide) {
        actual.anterior.siguiente = actual.siguiente;
        actual.siguiente.anterior = actual.anterior;
        // Si se elimina la cabeza, moverla al siguiente
        if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
        }
        this.tamano--;
        return true;
      }
      actual = actual.siguiente;
      indice++;
    } while (actual !== this.cabeza);
    return false;
  }

  buscar(valor) {
    if (this.cabeza === null) { return -1; }
    var actual = this.cabeza;
    var indice = 0;
    do {
      if (actual.valor === valor) { return indice; }
      actual = actual.siguiente;
      indice++;
    } while (actual !== this.cabeza);
    return -1;
  }

  actualizar(valorViejo, valorNuevo) {
    if (this.cabeza === null) { return false; }
    var actual = this.cabeza;
    do {
      if (actual.valor === valorViejo) {
        actual.valor = valorNuevo;
        return true;
      }
      actual = actual.siguiente;
    } while (actual !== this.cabeza);
    return false;
  }

  toArray() {
    if (this.cabeza === null) { return []; }
    var resultado = [];
    var actual    = this.cabeza;
    do {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    } while (actual !== this.cabeza);
    return resultado;
  }

  limpiar() {
    this.cabeza = null;
    this.tamano = 0;
  }
}

// ==============================================================
//  CONTROLADOR DE UI
// ==============================================================
var listas = {
  simple:        new ListaSimple(),
  doble:         new ListaDoble(),
  circular:      new ListaCircular(),
  doblecircular: new ListaDoblecircular()
};

var nombres = {
  simple:        'Lista Simple',
  doble:         'Lista Doble',
  circular:      'Lista Circular',
  doblecircular: 'Lista Doble Circular'
};

var tipoActual = 'simple';

// Cambiar de lista activa
function switchList(tipo) {
  tipoActual = tipo;
  document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
  event.target.classList.add('active');
  document.getElementById('listaNombre').textContent = nombres[tipo];
  renderizar();
}

// Insertar nodo
function insertar() {
  var valor    = document.getElementById('inputValor').value.trim();
  var posInput = document.getElementById('inputPos').value.trim();
  var posicion = posInput !== '' ? parseInt(posInput) : null;

  if (valor === '') { registrarLog('Ingrese un valor para insertar.', 'err'); return; }

  listas[tipoActual].insertar(valor, posicion);
  var msg = posicion !== null
    ? 'Nodo "' + valor + '" insertado en posición ' + posicion
    : 'Nodo "' + valor + '" insertado al final';
  registrarLog(msg, 'ok');
  renderizar();
  limpiarInputs();
}

// Eliminar nodo
function eliminar() {
  var valor    = document.getElementById('inputValor').value.trim();
  var posInput = document.getElementById('inputPos').value.trim();
  var posicion = posInput !== '' ? parseInt(posInput) : null;

  if (valor === '' && posicion === null) {
    registrarLog('Ingrese un valor o posición para eliminar.', 'err');
    return;
  }

  var ok = listas[tipoActual].eliminar(valor, posicion);
  if (ok) {
    registrarLog('Nodo eliminado correctamente.', 'ok');
  } else {
    registrarLog('No se encontró el nodo a eliminar.', 'err');
  }
  renderizar();
  limpiarInputs();
}

// Buscar nodo
function buscar() {
  var valor = document.getElementById('inputValor').value.trim();
  if (valor === '') { registrarLog('Ingrese un valor para buscar.', 'err'); return; }

  var pos = listas[tipoActual].buscar(valor);
  if (pos !== -1) {
    registrarLog('Nodo "' + valor + '" encontrado en posición ' + pos + '.', 'info');
    resaltarNodo(pos);
  } else {
    registrarLog('Nodo "' + valor + '" no encontrado.', 'err');
  }
}

// Actualizar nodo
function actualizar() {
  var valor    = document.getElementById('inputValor').value.trim();
  var posInput = document.getElementById('inputPos').value.trim();

  if (valor === '' || posInput === '') {
    registrarLog('Para actualizar: "Valor" = valor viejo · "Posición" = valor nuevo.', 'err');
    return;
  }

  var ok = listas[tipoActual].actualizar(valor, posInput);
  if (ok) {
    registrarLog('Nodo "' + valor + '" actualizado a "' + posInput + '".', 'ok');
  } else {
    registrarLog('No se encontró el nodo "' + valor + '".', 'err');
  }
  renderizar();
  limpiarInputs();
}

// Limpiar lista
function limpiar() {
  listas[tipoActual].limpiar();
  registrarLog('Lista limpiada.', 'info');
  renderizar();
}

// ── Renderizar visualización ───────────────────────────────
function renderizar() {
  var contenedor = document.getElementById('visualizacion');
  var arreglo    = listas[tipoActual].toArray();
  var tamano     = listas[tipoActual].tamano;

  document.getElementById('contador').textContent = 'Nodos: ' + tamano;
  contenedor.innerHTML = '';

  if (arreglo.length === 0) {
    contenedor.innerHTML = '<div class="empty-state">[ Lista vacía – inserte nodos para comenzar ]</div>';
    return;
  }

  arreglo.forEach(function(valor, i) {
    var wrapper = document.createElement('div');
    wrapper.className = 'nodo-wrapper';

    // Flecha izquierda para listas dobles (anterior)
    if ((tipoActual === 'doble' || tipoActual === 'doblecircular') && i > 0) {
      var flechaAtras = document.createElement('span');
      flechaAtras.className = 'arrow back';
      flechaAtras.textContent = '◄';
      wrapper.appendChild(flechaAtras);
    }

    // Nodo
    var nodo = document.createElement('div');
    nodo.className = 'nodo';
    nodo.id        = 'nodo-' + i;

    var spanIndex  = document.createElement('span');
    spanIndex.className   = 'index';
    spanIndex.textContent = '[' + i + ']';

    var spanValor  = document.createElement('span');
    spanValor.className   = 'valor';
    spanValor.textContent = valor;
    spanValor.title       = valor;

    nodo.appendChild(spanIndex);
    nodo.appendChild(spanValor);
    wrapper.appendChild(nodo);

    // Flecha siguiente
    var hayFlecha = i < arreglo.length - 1;
    // En listas circulares también dibujamos indicador de retorno
    if (hayFlecha) {
      var flechaDer = document.createElement('span');
      flechaDer.className   = 'arrow';
      flechaDer.textContent = '►';
      wrapper.appendChild(flechaDer);
    }

    contenedor.appendChild(wrapper);
  });

  // Indicador circular al final
  if (tipoActual === 'circular' || tipoActual === 'doblecircular') {
    var indicador = document.createElement('span');
    indicador.className   = 'arrow circular';
    indicador.textContent = ' ↩ cabeza';
    indicador.title       = 'El último nodo apunta de vuelta a la cabeza';
    contenedor.appendChild(indicador);
  }
}

// Resaltar nodo encontrado
function resaltarNodo(pos) {
  var nodo = document.getElementById('nodo-' + pos);
  if (!nodo) { return; }
  nodo.classList.add('highlight');
  setTimeout(function() { nodo.classList.remove('highlight'); }, 2000);
}

// Registrar en log
function registrarLog(mensaje, tipo) {
  var logDiv = document.getElementById('log');
  var entry  = document.createElement('div');
  entry.className   = 'log-entry log-' + tipo;
  var hora          = new Date().toLocaleTimeString('es-CO');
  entry.textContent = '[' + hora + '] ' + mensaje;
  logDiv.prepend(entry);
  // Limitar log a 30 entradas para no saturar la UI
  if (logDiv.children.length > 30) {
    logDiv.removeChild(logDiv.lastChild);
  }
}

function limpiarInputs() {
  document.getElementById('inputValor').value = '';
  document.getElementById('inputPos').value   = '';
}

// Renderizado inicial
renderizar();
