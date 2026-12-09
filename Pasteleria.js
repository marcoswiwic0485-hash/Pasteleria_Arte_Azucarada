const NUMERO_WHATSAPP = "18495403906"; // Cambia por el número real sin signos ni espacios
const CORREO_PASTELERIA = "marcos.wiwic0485@gmail.com";

const categorias = [
    { id: "tortas", inicio: 0, fin: 4, precio: 25, etiqueta: "Torta" },
    { id: "cupcakes", inicio: 4, fin: 8, precio: 15, etiqueta: "Cupcake" },
    { id: "galletas", inicio: 8, fin: 12, precio: 10, etiqueta: "Galleta" },
    { id: "brownies", inicio: 12, fin: 16, precio: 18, etiqueta: "Brownie" }
];

let productosCargados = [];
let carrito = JSON.parse(localStorage.getItem("carritoArteAzucarada")) || [];

function guardarCarrito() {
    localStorage.setItem("carritoArteAzucarada", JSON.stringify(carrito));
    actualizarInterfazCarrito();
}

function agregarAlCarrito(idPostre) {
    const postre = productosCargados.find(item => item.id === idPostre);
    if (!postre) return;

    const existente = carrito.find(item => item.id === idPostre);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({
            id: postre.id,
            nombre: postre.nombre,
            categoria: postre.etiqueta,
            precio: postre.precio,
            cantidad: 1
        });
    }

    guardarCarrito();
    abrirCarrito();
}

function cambiarCantidad(idPostre, delta) {
    const item = carrito.find(prod => prod.id === idPostre);
    if (!item) return;

    item.cantidad += delta;
    if (item.cantidad <= 0) {
        carrito = carrito.filter(prod => prod.id !== idPostre);
    }

    guardarCarrito();
}

function eliminarDelCarrito(idPostre) {
    carrito = carrito.filter(prod => prod.id !== idPostre);
    guardarCarrito();
}

function calcularTotal() {
    return carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
}

function crearTextoPedido(datosCliente = null) {
    if (!carrito.length) return "";

    let lineas = ["Hola Arte Azucarada, quiero hacer el siguiente pedido:"];
    carrito.forEach(item => {
        lineas.push(`- ${item.cantidad}x ${item.nombre} (${item.categoria}) - $${item.precio * item.cantidad}`);
    });
    lineas.push(`Total: $${calcularTotal()}`);

    if (datosCliente) {
        if (datosCliente.nombre) lineas.push(`Cliente: ${datosCliente.nombre}`);
        if (datosCliente.correo) lineas.push(`Correo: ${datosCliente.correo}`);
        if (datosCliente.detalles) lineas.push(`Detalles: ${datosCliente.detalles}`);
    }

    return lineas.join("\n");
}

function crearUIcarrito() {
    const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    const botonFlotante = document.createElement("button");
    botonFlotante.type = "button";
    botonFlotante.className = "btn-carrito-flotante";
    botonFlotante.id = "btn-abrir-carrito";
    botonFlotante.innerHTML = `🛒 Pedido <span class="contador-carrito" id="contador-carrito">${totalCantidad}</span>`;
    botonFlotante.addEventListener("click", abrirCarrito);

    const overlay = document.createElement("div");
    overlay.className = "overlay-carrito";
    overlay.id = "overlay-carrito";
    overlay.innerHTML = `
        <aside class="panel-carrito" aria-label="Carrito de pedidos">
            <div>
                <div class="carrito-header">
                    <h3>Tu Pedido</h3>
                    <button type="button" class="btn-cerrar-carrito" id="btn-cerrar-carrito">✕ Cerrar</button>
                </div>
                <div class="carrito-items" id="carrito-items"></div>
            </div>

            <div class="carrito-footer">
                <div class="carrito-total">
                    <span>Total:</span>
                    <span id="carrito-total">$0</span>
                </div>
                <div class="acciones-envio">
                    <button type="button" class="btn-whatsapp" id="btn-enviar-whatsapp">Enviar por WhatsApp</button>
                    <a href="pedidos.html" class="boton-comprar" style="text-align:center;">Completar formulario / Correo</a>
                </div>
            </div>
        </aside>
    `;

    document.body.appendChild(botonFlotante);
    document.body.appendChild(overlay);

    document.getElementById("btn-cerrar-carrito").addEventListener("click", cerrarCarrito);
    overlay.addEventListener("click", e => {
        if (e.target === overlay) cerrarCarrito();
    });

    document.getElementById("btn-enviar-whatsapp").addEventListener("click", () => {
        if (!carrito.length) {
            alert("Tu carrito está vacío. Agrega algún producto primero.");
            return;
        }
        const texto = encodeURIComponent(crearTextoPedido());
        window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${texto}`, "_blank");
    });

    actualizarInterfazCarrito();
}

function abrirCarrito() {
    const overlay = document.getElementById("overlay-carrito");
    if (overlay) overlay.classList.add("abierto");
}

function cerrarCarrito() {
    const overlay = document.getElementById("overlay-carrito");
    if (overlay) overlay.classList.remove("abierto");
}

function actualizarInterfazCarrito() {
    const contador = document.getElementById("contador-carrito");
    const itemsContenedor = document.getElementById("carrito-items");
    const totalEl = document.getElementById("carrito-total");

    const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    if (contador) contador.textContent = totalCantidad;
    if (totalEl) totalEl.textContent = `$${calcularTotal()}`;

    if (!itemsContenedor) return;

    if (!carrito.length) {
        itemsContenedor.innerHTML = "<p>Aún no has agregado postres a tu pedido.</p>";
        return;
    }

    itemsContenedor.innerHTML = carrito.map(item => `
        <div class="carrito-item">
            <div class="carrito-item-info">
                <h4>${item.nombre}</h4>
                <p>${item.categoria} · $${item.precio} c/u</p>
            </div>
            <div class="carrito-controles">
                <button type="button" onclick="cambiarCantidad('${item.id}', -1)">-</button>
                <span>${item.cantidad}</span>
                <button type="button" onclick="cambiarCantidad('${item.id}', 1)">+</button>
                <button type="button" class="btn-eliminar" onclick="eliminarDelCarrito('${item.id}')">✕</button>
            </div>
        </div>
    `).join("");
}

function renderizarCategoria(meals, config) {
    const contenedor = document.getElementById(config.id);
    if (!contenedor) return;

    const items = meals.slice(config.inicio, config.fin);

    contenedor.innerHTML = items.map((postre, idx) => {
        const idUnico = `${config.id}-${idx}-${postre.idMeal}`;
        productosCargados.push({
            id: idUnico,
            nombre: postre.strMeal,
            etiqueta: config.etiqueta,
            precio: config.precio
        });

        return `
            <article class="producto">
                <img src="${postre.strMealThumb}" alt="${postre.strMeal}" loading="lazy">
                <div>
                    <h3>${postre.strMeal}</h3>
                    <p class="etiqueta">${config.etiqueta} artesanal</p>
                    <span class="precio">$${config.precio}</span>
                </div>
                <button type="button" class="boton-comprar" onclick="agregarAlCarrito('${idUnico}')">
                    Agregar al pedido
                </button>
            </article>
        `;
    }).join("");
}

function cargarProductos() {
    const hayContenedores = categorias.some(cat => document.getElementById(cat.id));
    if (!hayContenedores) return;

    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert")
        .then(res => {
            if (!res.ok) throw new Error("Error al consultar la API");
            return res.json();
        })
        .then(data => {
            if (!Array.isArray(data.meals)) return;
            productosCargados = [];
            categorias.forEach(config => renderizarCategoria(data.meals, config));
        })
        .catch(error => {
            console.error("No se pudieron cargar los productos:", error);
            categorias.forEach(config => {
                const contenedor = document.getElementById(config.id);
                if (contenedor) {
                    contenedor.innerHTML = "<p>No pudimos cargar los productos en este momento. Intenta recargar la página.</p>";
                }
            });
        });
}

function activarAnimacionesReveal() {
    const elementos = document.querySelectorAll(".reveal");
    if (!elementos.length) return;

    if (!("IntersectionObserver" in window)) {
        elementos.forEach(el => el.classList.add("activo"));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("activo");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(el => observer.observe(el));
}

function configurarFormularioPedidos() {
    const form = document.getElementById("form-pedido");
    if (!form) return;

    const mensajeBox = document.getElementById("mensaje-pedido");
    const resumenBox = document.createElement("div");
    resumenBox.className = "resumen-pedido-form";
    form.insertBefore(resumenBox, form.querySelector('button[type="submit"]'));

    function pintarResumen() {
        if (!carrito.length) {
            resumenBox.innerHTML = "<strong>Carrito:</strong> No hay productos seleccionados en el carrito (puedes indicar tu pedido en los detalles).";
        } else {
            const lista = carrito.map(i => `<li>${i.cantidad}x ${i.nombre} ($${i.precio * i.cantidad})</li>`).join("");
            resumenBox.innerHTML = `<strong>Productos en tu carrito:</strong><ul>${lista}</ul><strong>Total: $${calcularTotal()}</strong>`;
        }
    }

    pintarResumen();

    const observerCarrito = new MutationObserver(pintarResumen);
    const itemsEl = document.getElementById("carrito-items");
    if (itemsEl) observerCarrito.observe(itemsEl, { childList: true, subtree: true });

    form.addEventListener("submit", event => {
        event.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const producto = document.getElementById("producto").value;
        const detalles = document.getElementById("detalles").value.trim();

        const cuerpoCorreo = encodeURIComponent(
            crearTextoPedido({ nombre, correo, detalles }) ||
            `Hola Arte Azucarada,\nCliente: ${nombre}\nCorreo: ${correo}\nProducto: ${producto}\nDetalles: ${detalles}`
        );
        const asuntoCorreo = encodeURIComponent(`Nuevo pedido de ${nombre} - Arte Azucarada`);

        if (mensajeBox) {
            mensajeBox.hidden = false;
            mensajeBox.innerHTML = `¡Gracias, ${nombre}! Preparamos tu pedido. <a href="mailto:${CORREO_PASTELERIA}?subject=${asuntoCorreo}&body=${cuerpoCorreo}">Abrir correo para enviarlo</a>`;
        }

        window.location.href = `mailto:${CORREO_PASTELERIA}?subject=${asuntoCorreo}&body=${cuerpoCorreo}`;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    crearUIcarrito();
    cargarProductos();
    activarAnimacionesReveal();
    configurarFormularioPedidos();
});