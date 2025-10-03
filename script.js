// Variables globales
const credencialesValidas = {
    nombreUsuario: 'admin',
    contrasena: '1234'
};

// Datos simulados para el sistema
const datosVentas = [
    { id: 1, fecha: '2025-01-15', cliente: 'Juan Pérez', total: 150.50, productos: 3 },
    { id: 2, fecha: '2025-01-14', cliente: 'María García', total: 89.20, productos: 2 },
    { id: 3, fecha: '2025-01-13', cliente: 'Carlos López', total: 234.75, productos: 5 }
];

const datosProductos = [
    { id: 1, nombre: 'Producto A', precio: 50.00, stock: 25, categoria: 'Categoría 1' },
    { id: 2, nombre: 'Producto B', precio: 35.50, stock: 40, categoria: 'Categoría 2' },
    { id: 3, nombre: 'Producto C', precio: 89.99, stock: 15, categoria: 'Categoría 1' },
    { id: 5, nombre: 'Producto E', precio: 89.99, stock: 15, categoria: 'Categoría 1' },
    { id: 4, nombre: 'Producto D', precio: 120.00, stock: 8, categoria: 'Categoría 3' }
];

const movimientoCaja = [
    { fecha: '2025-01-15', tipo: 'Ingreso', concepto: 'Venta #001', monto: 150.50 },
    { fecha: '2025-01-15', tipo: 'Egreso', concepto: 'Compra insumos', monto: -45.00 },
    { fecha: '2025-01-14', tipo: 'Ingreso', concepto: 'Venta #002', monto: 89.20 }
];

// Elementos del DOM
const pantallaLogin = document.getElementById('pantallaLogin');
const aplicacionPrincipal = document.getElementById('aplicacionPrincipal');
const formularioLogin = document.getElementById('formularioLogin');
const mensajeError = document.getElementById('mensajeError');
const botonCerrarSesion = document.getElementById('botonCerrarSesion');
const areaPrincipal = document.getElementById('areaPrincipal');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    inicializarAplicacion();
});

function inicializarAplicacion() {
    // Configurar login
    formularioLogin.addEventListener('submit', manejarLogin);
    
    // Configurar cerrar sesión
    botonCerrarSesion.addEventListener('click', cerrarSesion);
    
    // Configurar menú de navegación
    configurarMenuNavegacion();
}

function manejarLogin(evento) {
    evento.preventDefault();
    
    const nombreUsuario = document.getElementById('nombreUsuario').value;
    const contrasena = document.getElementById('contrasena').value;
    
    if (validarCredenciales(nombreUsuario, contrasena)) {
        mostrarAplicacionPrincipal();
    } else {
        mostrarMensajeError('Usuario o contraseña incorrectos');
    }
}

function validarCredenciales(nombreUsuario, contrasena) {
    return nombreUsuario === credencialesValidas.nombreUsuario && 
           contrasena === credencialesValidas.contrasena;
}

function mostrarAplicacionPrincipal() {
    pantallaLogin.classList.add('oculto');
    aplicacionPrincipal.classList.remove('oculto');
    ocultarMensajeError();
    mostrarContenidoInicial();
}

function cerrarSesion() {
    aplicacionPrincipal.classList.add('oculto');
    pantallaLogin.classList.remove('oculto');
    limpiarFormularioLogin();
}

function limpiarFormularioLogin() {
    document.getElementById('nombreUsuario').value = '';
    document.getElementById('contrasena').value = '';
    ocultarMensajeError();
}

function mostrarMensajeError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.classList.add('mostrar');
}

function ocultarMensajeError() {
    mensajeError.classList.remove('mostrar');
}

function configurarMenuNavegacion() {
    const enlacesContenido = document.querySelectorAll('[data-contenido]');
    
    enlacesContenido.forEach(enlace => {
        enlace.addEventListener('click', function(evento) {
            evento.preventDefault();
            const tipoContenido = this.getAttribute('data-contenido');
            mostrarContenido(tipoContenido);
        });
    });
}

function mostrarContenido(tipoContenido) {
    switch(tipoContenido) {
        case 'nueva-venta':
            mostrarNuevaVenta();
            break;
        case 'historial-ventas':
            mostrarHistorialVentas();
            break;
        case 'productos':
            mostrarProductos();
            break;
        case 'ingresar-producto':
            mostrarIngresarProducto();
            break;
        case 'reportes-stock':
            mostrarReportesStock();
            break;
        case 'apertura-caja':
            mostrarAperturaCaja();
            break;
        case 'cierre-caja':
            mostrarCierreCaja();
            break;
        case 'movimientos-caja':
            mostrarMovimientosCaja();
            break;
        default:
            mostrarContenidoInicial();
    }
}

function mostrarContenidoInicial() {
    areaPrincipal.innerHTML = `
        <h2>Bienvenido al Sistema de Administración</h2>
        <p>Selecciona una opción del menú para comenzar.</p>
        <div style="margin-top: 30px;">
            <div class="tarjeta-info">
                <h4>Resumen del día</h4>
                <p><strong>Ventas realizadas:</strong> ${datosVentas.length}</p>
                <p><strong>Total facturado:</strong> $${calcularTotalVentas().toFixed(2)}</p>
                <p><strong>Productos en stock:</strong> ${datosProductos.length}</p>
            </div>
        </div>
    `;
}

function mostrarNuevaVenta() {
    areaPrincipal.innerHTML = `
        <h2>Nueva Venta</h2>
        <form class="formulario-contenido" id="formularioNuevaVenta">
            <div class="grupo-campo">
                <label for="clienteVenta">Cliente:</label>
                <input type="text" id="clienteVenta" placeholder="Nombre del cliente" required>
            </div>
            <div class="grupo-campo">
                <label for="productoVenta">Producto:</label>
                <select id="productoVenta" required>
                    <option value="">Seleccionar producto</option>
                    ${datosProductos.map(producto => 
                        `<option value="${producto.id}">${producto.nombre} - $${producto.precio}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="grupo-campo">
                <label for="cantidadVenta">Cantidad:</label>
                <input type="number" id="cantidadVenta" min="1" value="1" required>
            </div>
            <button type="submit">Registrar Venta</button>
        </form>
        <div id="resultado-venta"></div>
    `;
    
    document.getElementById('formularioNuevaVenta').addEventListener('submit', procesarNuevaVenta);
}

function procesarNuevaVenta(evento) {
    evento.preventDefault();
    const cliente = document.getElementById('clienteVenta').value;
    const productoId = document.getElementById('productoVenta').value;
    const cantidad = parseInt(document.getElementById('cantidadVenta').value);
    
    const producto = datosProductos.find(p => p.id == productoId);
    const total = producto.precio * cantidad;
    
    document.getElementById('resultado-venta').innerHTML = `
        <div class="tarjeta-info" style="margin-top: 20px; border-left-color: #27ae60;">
            <h4>Venta Registrada Exitosamente</h4>
            <p><strong>Cliente:</strong> ${cliente}</p>
            <p><strong>Producto:</strong> ${producto.nombre}</p>
            <p><strong>Cantidad:</strong> ${cantidad}</p>
            <p><strong>Total:</strong> $${total.toFixed(2)}</p>
        </div>
    `;
}

function mostrarHistorialVentas() {
    areaPrincipal.innerHTML = `
        <h2>Historial de Ventas</h2>
        <table class="tabla-contenido">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Productos</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                ${datosVentas.map(venta => `
                    <tr>
                        <td>${venta.id}</td>
                        <td>${venta.fecha}</td>
                        <td>${venta.cliente}</td>
                        <td>${venta.productos}</td>
                        <td>$${venta.total.toFixed(2)}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <div class="tarjeta-info" style="margin-top: 20px;">
            <h4>Resumen</h4>
            <p><strong>Total de ventas:</strong> ${datosVentas.length}</p>
            <p><strong>Monto total:</strong> $${calcularTotalVentas().toFixed(2)}</p>
        </div>
    `;
}

function mostrarProductos() {
    areaPrincipal.innerHTML = `
        <h2>Lista de Productos</h2>
        <table class="tabla-contenido">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Categoría</th>
                </tr>
            </thead>
            <tbody>
                ${datosProductos.map(producto => `
                    <tr>
                        <td>${producto.id}</td>
                        <td>${producto.nombre}</td>
                        <td>$${producto.precio.toFixed(2)}</td>
                        <td>${producto.stock}</td>
                        <td>${producto.categoria}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function mostrarIngresarProducto() {
    areaPrincipal.innerHTML = `
        <h2>Ingresar Nuevo Producto</h2>
        <form class="formulario-contenido" id="formularioNuevoProducto">
            <div class="grupo-campo">
                <label for="nombreProducto">Nombre del Producto:</label>
                <input type="text" id="nombreProducto" placeholder="Nombre del producto" required>
            </div>
            <div class="grupo-campo">
                <label for="precioProducto">Precio:</label>
                <input type="number" id="precioProducto" step="0.01" min="0" placeholder="0.00" required>
            </div>
            <div class="grupo-campo">
                <label for="stockProducto">Stock Inicial:</label>
                <input type="number" id="stockProducto" min="0" placeholder="0" required>
            </div>
            <div class="grupo-campo">
                <label for="categoriaProducto">Categoría:</label>
                <select id="categoriaProducto" required>
                    <option value="">Seleccionar categoría</option>
                    <option value="Categoría 1">Categoría 1</option>
                    <option value="Categoría 2">Categoría 2</option>
                    <option value="Categoría 3">Categoría 3</option>
                </select>
            </div>
            <button type="submit">Agregar Producto</button>
        </form>
        <div id="resultado-producto"></div>
    `;
    
    document.getElementById('formularioNuevoProducto').addEventListener('submit', procesarNuevoProducto);
}

function procesarNuevoProducto(evento) {
    evento.preventDefault();
    const nombre = document.getElementById('nombreProducto').value;
    const precio = parseFloat(document.getElementById('precioProducto').value);
    const stock = parseInt(document.getElementById('stockProducto').value);
    const categoria = document.getElementById('categoriaProducto').value;
    
    document.getElementById('resultado-producto').innerHTML = `
        <div class="tarjeta-info" style="margin-top: 20px; border-left-color: #27ae60;">
            <h4>Producto Agregado Exitosamente</h4>
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Precio:</strong> $${precio.toFixed(2)}</p>
            <p><strong>Stock:</strong> ${stock}</p>
            <p><strong>Categoría:</strong> ${categoria}</p>
        </div>
    `;
}

function mostrarReportesStock() {
    const stockBajo = datosProductos.filter(producto => producto.stock < 20);
    const valorTotalStock = datosProductos.reduce((total, producto) => total + (producto.precio * producto.stock), 0);
    
    areaPrincipal.innerHTML = `
        <h2>Reportes de Stock</h2>
        <div class="tarjeta-info">
            <h4>Resumen General</h4>
            <p><strong>Total de productos:</strong> ${datosProductos.length}</p>
            <p><strong>Valor total del stock:</strong> $${valorTotalStock.toFixed(2)}</p>
            <p><strong>Productos con stock bajo:</strong> ${stockBajo.length}</p>
        </div>
        
        ${stockBajo.length > 0 ? `
        <h3>Productos con Stock Bajo (menos de 20 unidades)</h3>
        <table class="tabla-contenido">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Stock Actual</th>
                    <th>Precio</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                ${stockBajo.map(producto => `
                    <tr>
                        <td>${producto.nombre}</td>
                        <td>${producto.stock}</td>
                        <td>$${producto.precio.toFixed(2)}</td>
                        <td style="color: #e74c3c; font-weight: bold;">Stock Bajo</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        ` : '<p>Todos los productos tienen stock suficiente.</p>'}
    `;
}

function mostrarAperturaCaja() {
    areaPrincipal.innerHTML = `
        <h2>Apertura de Caja</h2>
        <form class="formulario-contenido" id="formularioApertura">
            <div class="grupo-campo">
                <label for="fechaApertura">Fecha:</label>
                <input type="date" id="fechaApertura" value="${obtenerFechaActual()}" required>
            </div>
            <div class="grupo-campo">
                <label for="montoInicialCaja">Monto Inicial:</label>
                <input type="number" id="montoInicialCaja" step="0.01" min="0" placeholder="0.00" required>
            </div>
            <div class="grupo-campo">
                <label for="observacionesApertura">Observaciones:</label>
                <textarea id="observacionesApertura" rows="3" placeholder="Observaciones opcionales"></textarea>
            </div>
            <button type="submit">Abrir Caja</button>
        </form>
        <div id="resultado-apertura"></div>
    `;
    
    document.getElementById('formularioApertura').addEventListener('submit', procesarAperturaCaja);
}

function procesarAperturaCaja(evento) {
    evento.preventDefault();
    const fecha = document.getElementById('fechaApertura').value;
    const montoInicial = parseFloat(document.getElementById('montoInicialCaja').value);
    const observaciones = document.getElementById('observacionesApertura').value;
    
    document.getElementById('resultado-apertura').innerHTML = `
        <div class="tarjeta-info" style="margin-top: 20px; border-left-color: #27ae60;">
            <h4>Caja Abierta Exitosamente</h4>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Monto inicial:</strong> $${montoInicial.toFixed(2)}</p>
            <p><strong>Observaciones:</strong> ${observaciones || 'Ninguna'}</p>
            <p><strong>Estado:</strong> Caja Abierta</p>
        </div>
    `;
}

function mostrarCierreCaja() {
    const totalVentas = calcularTotalVentas();
    const montoInicial = 500.00; // Simulado
    const totalEsperado = montoInicial + totalVentas;
    
    areaPrincipal.innerHTML = `
        <h2>Cierre de Caja</h2>
        <div class="tarjeta-info">
            <h4>Resumen del Día</h4>
            <p><strong>Monto inicial:</strong> $${montoInicial.toFixed(2)}</p>
            <p><strong>Total de ventas:</strong> $${totalVentas.toFixed(2)}</p>
            <p><strong>Total esperado:</strong> $${totalEsperado.toFixed(2)}</p>
        </div>
        
        <form class="formulario-contenido" id="formularioCierre">
            <div class="grupo-campo">
                <label for="fechaCierre">Fecha de Cierre:</label>
                <input type="date" id="fechaCierre" value="${obtenerFechaActual()}" required>
            </div>
            <div class="grupo-campo">
                <label for="montoRealCaja">Monto Real en Caja:</label>
                <input type="number" id="montoRealCaja" step="0.01" min="0" placeholder="0.00" required>
            </div>
            <div class="grupo-campo">
                <label for="observacionesCierre">Observaciones:</label>
                <textarea id="observacionesCierre" rows="3" placeholder="Observaciones del cierre"></textarea>
            </div>
            <button type="submit">Cerrar Caja</button>
        </form>
        <div id="resultado-cierre"></div>
    `;
    
    document.getElementById('formularioCierre').addEventListener('submit', function(evento) {
        procesarCierreCaja(evento, totalEsperado);
    });
}

function procesarCierreCaja(evento, totalEsperado) {
    evento.preventDefault();
    const fecha = document.getElementById('fechaCierre').value;
    const montoReal = parseFloat(document.getElementById('montoRealCaja').value);
    const observaciones = document.getElementById('observacionesCierre').value;
    const diferencia = montoReal - totalEsperado;
    
    const estadoColor = diferencia === 0 ? '#27ae60' : (diferencia > 0 ? '#f39c12' : '#e74c3c');
    const estadoTexto = diferencia === 0 ? 'Cuadrado' : (diferencia > 0 ? 'Sobrante' : 'Faltante');
    
    document.getElementById('resultado-cierre').innerHTML = `
        <div class="tarjeta-info" style="margin-top: 20px; border-left-color: ${estadoColor};">
            <h4>Cierre de Caja Procesado</h4>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Monto esperado:</strong> $${totalEsperado.toFixed(2)}</p>
            <p><strong>Monto real:</strong> $${montoReal.toFixed(2)}</p>
            <p><strong>Diferencia:</strong> $${diferencia.toFixed(2)}</p>
            <p><strong>Estado:</strong> <span style="color: ${estadoColor}; font-weight: bold;">${estadoTexto}</span></p>
            <p><strong>Observaciones:</strong> ${observaciones || 'Ninguna'}</p>
        </div>
    `;
}

function mostrarMovimientosCaja() {
    areaPrincipal.innerHTML = `
        <h2>Movimientos de Caja</h2>
        <table class="tabla-contenido">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Concepto</th>
                    <th>Monto</th>
                </tr>
            </thead>
            <tbody>
                ${movimientoCaja.map(movimiento => `
                    <tr>
                        <td>${movimiento.fecha}</td>
                        <td><span style="color: ${movimiento.tipo === 'Ingreso' ? '#27ae60' : '#e74c3c'};">${movimiento.tipo}</span></td>
                        <td>${movimiento.concepto}</td>
                        <td style="color: ${movimiento.monto >= 0 ? '#27ae60' : '#e74c3c'};">$${Math.abs(movimiento.monto).toFixed(2)}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <div class="tarjeta-info" style="margin-top: 20px;">
            <h4>Resumen de Movimientos</h4>
            <p><strong>Total de ingresos:</strong> $${calcularTotalIngresos().toFixed(2)}</p>
            <p><strong>Total de egresos:</strong> $${calcularTotalEgresos().toFixed(2)}</p>
            <p><strong>Saldo:</strong> $${(calcularTotalIngresos() + calcularTotalEgresos()).toFixed(2)}</p>
        </div>
    `;
}

// Funciones auxiliares
function calcularTotalVentas() {
    return datosVentas.reduce((total, venta) => total + venta.total, 0);
}

function calcularTotalIngresos() {
    return movimientoCaja.filter(mov => mov.monto > 0).reduce((total, mov) => total + mov.monto, 0);
}

function calcularTotalEgresos() {
    return movimientoCaja.filter(mov => mov.monto < 0).reduce((total, mov) => total + mov.monto, 0);
}

function obtenerFechaActual() {
    const hoy = new Date();
    return hoy.toISOString().split('T')[0];
}