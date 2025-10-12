# Sistema de Administración de Negocio

Sistema completo de gestión para negocios con Node.js, Express y MySQL.

## 🚀 Características

- **Autenticación JWT** - Login seguro con tokens
- **Gestión de Productos** - CRUD completo de productos
- **Sistema de Ventas** - Registro y historial de ventas
- **Control de Stock** - Reportes de stock bajo
- **Caja** - Apertura, cierre y movimientos de caja
- **Roles de Usuario** - Admin, Vendedor, Cajero

## 📋 Requisitos Previos

- Node.js (v16 o superior)
- MySQL (v5.7 o superior)
- npm o yarn

## 🔧 Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la base de datos**

Crear la base de datos ejecutando el archivo `bd.sql`:
```bash
mysql -u root -p < bd.sql
```

4. **Configurar variables de entorno**

Editar el archivo `.env` con tus credenciales:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=negocio_db
DB_PORT=3306
PORT=3000
JWT_SECRET=tu_secreto_super_seguro
NODE_ENV=development
```

5. **Crear un usuario de prueba**

Ejecutar en MySQL:
```sql
USE negocio_db;

INSERT INTO usuarios (nombre, usuario, password, rol) 
VALUES ('Administrador', 'admin', '$2b$10$XxQ9kXqZ5JZvYqYqYqYqYu.YqYqYqYqYqYqYqYqYqYqYqYqYqY', 'admin');
```

O usar este script de Node.js para crear el usuario:
```bash
node Backend/scripts/crearUsuario.js
```

## 🏃‍♂️ Ejecutar el Proyecto

### Modo desarrollo (con auto-reload)
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 📁 Estructura del Proyecto

```
proyecto/
├── Backend/
│   ├── config/
│   │   ├── baseDatos.js      # Configuración de MySQL
│   │   └── jwt.js             # Configuración de JWT
│   ├── modelos/
│   │   ├── modeloUsuario.js   # Modelo de usuarios
│   │   ├── modeloProducto.js  # Modelo de productos
│   │   ├── modeloVenta.js     # Modelo de ventas
│   │   └── modeloCaja.js      # Modelo de caja
│   ├── controladores/
│   │   ├── controladorAuth.js     # Lógica de autenticación
│   │   ├── controladorProducto.js # Lógica de productos
│   │   ├── controladorVenta.js    # Lógica de ventas
│   │   └── controladorCaja.js     # Lógica de caja
│   ├── rutas/
│   │   ├── rutasAuth.js       # Rutas de autenticación
│   │   ├── rutasProductos.js  # Rutas de productos
│   │   ├── rutasVentas.js     # Rutas de ventas
│   │   └── rutasCaja.js       # Rutas de caja
│   └── server.js              # Archivo principal
├── Frontend/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── api.js                 # Cliente API
├── .env
├── package.json
└── bd.sql
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/verificar` - Verificar token

### Productos
- `GET /api/productos` - Listar productos
- `GET /api/productos/:id` - Obtener producto
- `POST /api/productos` - Crear producto
- `PUT /api/productos/:id` - Actualizar producto
- `DELETE /api/productos/:id` - Eliminar producto
- `GET /api/productos/stock-bajo` - Reporte de stock bajo

### Ventas
- `GET /api/ventas` - Listar ventas
- `GET /api/ventas/:id` - Obtener venta
- `POST /api/ventas` - Crear venta
- `GET /api/ventas/por-fecha` - Ventas por rango de fechas
- `GET /api/ventas/resumen-hoy` - Resumen del día

### Caja
- `GET /api/caja/estado` - Estado de la caja
- `GET /api/caja/movimientos` - Movimientos del día
- `GET /api/caja/historial` - Historial de cajas
- `POST /api/caja/apertura` - Abrir caja
- `POST /api/caja/cierre` - Cerrar caja
- `POST /api/caja/movimiento` - Registrar movimiento

## 🔐 Autenticación

El sistema usa JWT (JSON Web Tokens). Para acceder a las rutas protegidas:

1. Hacer login en `/api/auth/login`
2. Guardar el token recibido
3. Incluir el token en las peticiones:
```javascript
headers: {
  'Authorization': 'Bearer TU_TOKEN_AQUI'
}
```

## 👥 Roles de Usuario

- **admin**: Acceso completo
- **vendedor**: Puede gestionar productos y ventas
- **cajero**: Puede gestionar caja y ventas

## 📝 Ejemplo de Uso

### Login
```javascript
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    usuario: 'admin',
    password: '1234'
  })
});

const data = await response.json();
const token = data.token;
```

### Crear Producto
```javascript
const response = await fetch('http://localhost:3000/api/productos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    nombre: 'Producto Ejemplo',
    descripcion: 'Descripción del producto',
    precio: 99.99,
    stock: 50
  })
});
```

### Crear Venta
```javascript
const response = await fetch('http://localhost:3000/api/ventas', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    productos: [
      {
        producto_id: 1,
        cantidad: 2,
        precio_unitario: 50.00
      },
      {
        producto_id: 2,
        cantidad: 1,
        precio_unitario: 35.50
      }
    ]
  })
});
```

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express
- **Base de Datos**: MySQL
- **Autenticación**: JWT (jsonwebtoken)
- **Seguridad**: bcrypt para passwords
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)

## 📦 Dependencias

```json
{
  "express": "^4.18.2",
  "mysql2": "^3.6.5",
  "bcrypt": "^5.1.1",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

## 🐛 Solución de Problemas

### Error de conexión a MySQL
- Verificar que MySQL esté corriendo
- Revisar credenciales en `.env`
- Verificar que la base de datos exista

### Error "Token inválido"
- Verificar que el token no haya expirado (8 horas)
- Verificar formato: `Bearer TOKEN`

### Error de CORS
- El backend ya incluye configuración CORS
- Si persiste, verificar el origen de la petición

## 📄 Licencia

ISC

## 👨‍💻 Autor

Sistema desarrollado para gestión de negocios
# Programacion-IV
