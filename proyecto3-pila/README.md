# Proyecto 3 – Pila LIFO (CRUD)

Sitio web interactivo que implementa una **Pila LIFO** (Last In, First Out) con operaciones CRUD completas.

## Concepto LIFO

> El **último** elemento en entrar es el **primero** en salir.
> - **Tope:** extremo donde ocurren todas las operaciones
> - **Base:** fondo de la pila (primer elemento apilado)

## Operaciones

| Operación | Descripción |
|-----------|-------------|
| **Push** | Apila un elemento en el tope |
| **Pop** | Desapila el elemento del tope |
| **Peek** | Muestra el tope sin extraerlo |
| **Buscar** | Localiza un valor dentro de la pila |
| **Actualizar** | Modifica un valor existente |
| **Vaciar** | Elimina todos los elementos |

## Archivos

```
proyecto3-pila/
├── index.html   – Layout de dos columnas: controles + pila visual
├── styles.css   – Tema oscuro con acentos neón lima (#c8f135)
└── pila.js      – Clase PilaLIFO con NodoPila
```

## Cómo usar

1. Abrir `index.html` en cualquier navegador moderno.
2. Usar **Push** para apilar elementos (aparecen arriba).
3. Usar **Pop** para desapilar (se extrae el tope).
4. La visualización muestra la pila en vertical: tope arriba, base abajo.
5. El elemento del tope se resalta con borde verde neón.

## Nota de posiciones

En la búsqueda, la posición `0` corresponde al **tope** y la posición más alta corresponde a la **base**.
