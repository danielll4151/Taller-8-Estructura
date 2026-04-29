# Proyecto 1 – Listas Enlazadas (CRUD)

Sitio web interactivo que implementa las **4 listas enlazadas** clásicas con operaciones CRUD completas.

## Estructuras incluidas

| Lista | Descripción |
|-------|-------------|
| **Lista Simple** | Cada nodo apunta solo al siguiente |
| **Lista Doble** | Cada nodo apunta al siguiente y al anterior |
| **Lista Circular** | El último nodo apunta de vuelta a la cabeza |
| **Lista Doble Circular** | Doble + circular (bidireccional y cerrada) |

## Operaciones CRUD

- **Insertar** – Agrega un nodo al final o en una posición indicada
- **Eliminar** – Elimina un nodo por valor o por posición
- **Buscar** – Encuentra un nodo por valor y resalta su posición
- **Actualizar** – Cambia el valor de un nodo existente
- **Limpiar** – Elimina todos los nodos de la lista activa

## Archivos

```
proyecto1-listas/
├── index.html   – Estructura de la página y botones CRUD
├── styles.css   – Estilos con tema oscuro neón
└── listas.js    – Clases JS: ListaSimple, ListaDoble,
                   ListaCircular, ListaDoblecircular
```

## Cómo usar

1. Abrir `index.html` en cualquier navegador moderno.
2. Seleccionar el tipo de lista con las pestañas superiores.
3. Ingresar un **Valor** (obligatorio) y opcionalmente una **Posición**.
4. Usar los botones CRUD para operar sobre la lista.
5. El área de visualización muestra los nodos y sus flechas en tiempo real.

> **Nota para Actualizar:** En el campo "Valor" ingrese el valor viejo y en "Posición" ingrese el valor nuevo.
