# Proyecto 2 – Cola FIFO (CRUD)

Sitio web interactivo que implementa una **Cola FIFO** (First In, First Out) con operaciones CRUD completas.

## Concepto FIFO

> El **primer** elemento en entrar es el **primero** en salir.
> - **Frente (front):** extremo de salida
> - **Rear:** extremo de entrada

## Operaciones

| Operación | Descripción |
|-----------|-------------|
| **Encolar** | Agrega un elemento al rear de la cola |
| **Desencolar** | Extrae el elemento del frente de la cola |
| **Peek** | Muestra el frente sin eliminarlo |
| **Buscar** | Localiza un valor dentro de la cola |
| **Actualizar** | Modifica un valor existente en la cola |
| **Vaciar** | Elimina todos los elementos |

## Archivos

```
proyecto2-cola/
├── index.html   – Interfaz con tarjetas por operación
├── styles.css   – Tema claro editorial (fondo crema)
└── cola.js      – Clase ColaFIFO con NodoCola
```

## Cómo usar

1. Abrir `index.html` en cualquier navegador moderno.
2. Usar la tarjeta **Encolar** para agregar elementos.
3. Los elementos se muestran horizontalmente: frente a la izquierda, rear a la derecha.
4. Las estadísticas en tiempo real muestran tamaño, frente, rear y estado vacío.
