# Pasteleria_Arte_Azucarada

# 🧁 Arte Azucarada — Sitio Web de Repostería Artesanal

Aplicación web multipágina diseñada para **Arte Azucarada**, una pastelería especializada en creaciones artesanales y personalizadas como tortas, cupcakes, galletas y brownies. El proyecto combina una estética pastel cálida, diseño adaptable a distintos dispositivos, carga dinámica de productos desde API y un carrito de pedidos conectado a WhatsApp y correo electrónico[cite: 1, 2, 3, 4, 5, 11].

---

## ✨ Características Principales

* **Navegación multipágina intuitiva:** acceso rápido a Inicio, Nosotros, Productos, Pedidos y Contacto desde un encabezado fijo y adaptable[cite: 1, 2, 3, 4, 5].
* **Catálogo dinámico por categorías:** carga de postres desde TheMealDB organizando las secciones de *Tortas*, *Cupcakes*, *Galletas* y *Brownies* con precios y etiquetas descriptivas[cite: 4, 11].
* **Carrito de pedidos interactivo:** permite agregar productos, aumentar o disminuir cantidades, eliminar artículos, calcular el total en tiempo real y conservar el pedido en `localStorage` al navegar entre páginas.
* **Envío de pedidos por WhatsApp o Correo:** genera automáticamente el resumen del pedido para enviarlo por WhatsApp o completarlo en el formulario de `pedidos.html`[cite: 5].
* **Diseño responsive:** se ajusta de forma cómoda a pantallas de celulares, tablets y computadoras, manteniendo la paleta de colores crema, rosado y marrón[cite: 6, 7, 8, 9, 10].

---

## 🗂️ Estructura del Proyecto

* `index.html`: página principal con bienvenida, tortas destacadas y opiniones de clientes[cite: 2].
* `nosotros.html`: historia de la marca, misión, visión, valores y presentación del fundador[cite: 3].
* `productos.html`: catálogo completo dividido en categorías de postres[cite: 4].
* `pedidos.html`: formulario de pedidos personalizados integrado con el resumen del carrito[cite: 5].
* `contacto.html`: información de contacto directo (correo, teléfono, dirección) y redes sociales[cite: 1].
* `estilos.css`: hoja de estilos centralizada con variables de color, cuadrículas adaptables, animaciones y estilos del carrito.
* `Pasteleria.js`: lógica en JavaScript para consumir la API, renderizar categorías, gestionar el carrito, activar animaciones `.reveal` y preparar el envío de pedidos[cite: 11].

---

## 🚀 Cómo Ejecutar el Proyecto en Local

1. **Clona o descarga** la carpeta del proyecto en tu computadora.
2. Asegúrate de tener en la misma carpeta los archivos HTML, `estilos.css`, `Pasteleria.js` y las imágenes referenciadas (`Arte_Azucarada_logo_2.png` y `img.png`)[cite: 1, 2, 3, 4, 5].
3. Abre `index.html` en tu navegador (o utiliza la extensión **Live Server** en Visual Studio Code para una mejor experiencia de desarrollo).

---

## ⚙️ Configuración Recomendada

Antes de publicar el sitio en producción, revisa estas constantes al inicio de `Pasteleria.js`:

* `NUMERO_WHATSAPP`: reemplázalo por el número oficial de la pastelería en formato internacional sin signos `+`, espacios ni guiones.
* `CORREO_PASTELERIA`: verifica que apunte al correo electrónico donde deseas recibir las solicitudes de pedidos.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5** para la estructura semántica de las páginas.
* **CSS3** (variables CSS, Grid, Flexbox, `clamp()` y Media Queries) para el diseño visual y adaptabilidad.
* **JavaScript (ES6+)** para manipulación del DOM, `fetch`, `IntersectionObserver`, `localStorage` y generación de enlaces de pedido.
* **TheMealDB API** como fuente de datos e imágenes de postres[cite: 11].

---

## 👤 Autor

* **Marcos Batista** — Fundador y creador del proyecto **Arte Azucarada**[cite: 3].
