# 🏎️ Shiny Car - Ecommerce de Productos para Limpieza de Vehículos

> **⚠️ Estado del Proyecto: EN DESARROLLO**
> 
> Este proyecto se encuentra **en proceso de desarrollo**. Algunas funcionalidades pueden estar incompletas o en fase de prueba. No se recomienda utilizar en producción.

---

## 📋 Descripción

**Shiny Car** es una aplicación web de comercio electrónico (ecommerce) especializada en la venta de productos para el cuidado, limpieza y detallado de vehículos. El proyecto cuenta con un frontend moderno y un backend robusto, implementando un sistema completo de gestión de usuarios, carrito de compras y panel de administración.

La tienda ofrece productos de marcas reconocidas como Atomic, Elite, Supreme, Wax, entre otros, incluyendo shampoos, cremas, renovadores de plásticos, perfumes y accesorios especializados.

---

## 🛠️ Tecnologías Utilizadas

### Frontend

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **React** | 18.2.0 | Biblioteca de JavaScript para construir interfaces de usuario |
| **Vite** | 5.0.0 | Herramienta de construcción y desarrollo rápido |
| **Tailwind CSS** | 3.4.7 | Framework de CSS utilitario para diseño responsive |
| **React Router DOM** | 6.14.1 | Librería de enrutamiento para aplicaciones React |
| **Axios** | 1.4.0 | Cliente HTTP para realizar peticiones al backend |
| **Firebase** | 12.7.0 | Plataforma de Google para autenticación y base de datos |
| **Bootstrap** | 5.3.8 | Framework de CSS para componentes UI |
| **UUID** | 13.0.0 | Librería para generar identificadores únicos |

### Backend

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Node.js** | - | Entorno de ejecución de JavaScript del lado del servidor |
| **Express** | 4.18.2 | Framework web rápido y minimalista para Node.js |
| **MongoDB** | 7.8.8 | Base de datos NoSQL orientada a documentos |
| **Mongoose** | 7.8.8 | Librería de modelado de objetos MongoDB |
| **JSON Web Token (JWT)** | 9.0.3 | Estándar para crear tokens de autenticación |
| **Bcryptjs** | 2.4.3 | Librería para el hash de contraseñas |
| **Firebase Admin** | 13.6.0 | SDK de Firebase para administración |
| **Multer** | 2.0.2 | Middleware para manejo de multipart/form-data (uploads) |
| **CORS** | 2.8.5 | Middleware para permitir solicitudes Cross-Origin |
| **Dotenv** | 16.6.1 | Carga de variables de entorno |

---

## 📱 Secciones de la Página

### 1. **Home (Inicio)**
- Banner principal con promotions y ofertas
- Carrusel de productos destacados
- Sección de categorías (Lava Autos, Plásticos Renovados, Perfumes, Accesorios)
- Información de marca y valores

### 2. **Productos**
- Catálogo completo de productos
- Filtros por categoría
- Búsqueda de productos
- Vista de grilla con tarjetas de productos
- Información de precio, stock y disponibilidad

### 3. **Detalle de Producto**
- Imagen ampliada del producto
- Información completa (nombre, descripción, precio, categoría)
- Selector de cantidad
- Botón para agregar al carrito

### 4. **Carrito de Compras**
- Lista de productos agregados
- Control de cantidad por producto
- Eliminación de items
- Total de compra
- Proceder al checkout

### 5. **Contacto**
- Formulario de contacto
- Información de la tienda (zona sur, envíos a todo el país)
- Redes sociales (@toxic_shine, @shiny__car_)

### 6. **Información**
- Políticas de envío
- Métodos de pago
- Preguntas frecuentes
- Términos y condiciones

---

## 🔐 Funcionalidades de Usuario

### Autenticación
- **Registro de usuarios**: Crear cuenta con email y contraseña
- **Inicio de sesión**: Login con credenciales de Firebase
- **Cierre de sesión**: Opción para salir de la cuenta
- **Perfil de usuario**: Vista de información personal

### Carrito de Compras
- Agregar productos al carrito
- Modificar cantidades
- Eliminar productos
- Persistencia del carrito
- Cálculo automático de totales

### Gestión de Cuenta
- Dashboard personal del usuario
- Visualización de historial de pedidos
- Actualización de información de perfil

---

## ⚙️ Funcionalidades de Administrador

El panel de administración está protegido y solo accesible para usuarios con rol de **admin**.

### 1. **Agregar Producto**
- Formulario completo para nuevos productos
- Campos: nombre, precio, categoría, descripción, stock, estado
- Subida de imagen con preview
- Validación de archivos (solo imágenes, máximo 2MB)

### 2. **Gestionar Productos**
- Lista completa de productos
- Edición inline de productos
- Eliminación de productos
- Filtros por categoría
- Búsqueda de productos

### 3. **Estadísticas**
- Dashboard con métricas
- Visualización de datos del negocio

---

## 📂 Estructura del Proyecto

```
ecommerce-app/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   │   ├── AdminRoute.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/            # Páginas de la aplicación
│   │   │   ├── Home.jsx
│   │   │   ├── Productos.jsx
│   │   │   ├── ProductoDetalle.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Registro.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Contactos.jsx
│   │   │   └── Informacion.jsx
│   │   ├── services/         # Servicios API
│   │   ├── assets/           # Imágenes y recursos
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── firebase.js       # Configuración de Firebase
│   └── package.json
│
├── server/                   # Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/           # Configuraciones
│   │   │   ├── db.js         # Conexión a MongoDB
│   │   │   └── firebaseServiceAccount.json
│   │   ├── controllers/      # Controladores de rutas
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   ├── middleware/       # Middlewares
│   │   │   ├── auth.js
│   │   │   ├── isAdmin.js
│   │   │   ├── errorHandler.js
│   │   │   └── upload.js
│   │   ├── models/           # Modelos de MongoDB
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Cart.js
│   │   │   └── Order.js
│   │   ├── routes/           # Rutas de la API
│   │   │   ├── auth.js
│   │   │   ├── products.js
│   │   │   ├── cart.js
│   │   │   ├── orders.js
│   │   │   └── admin.js
│   │   └── server.js         # Punto de entrada del servidor
│   ├── uploads/              # Archivos subidos (imágenes)
│   │   └── products/
│   ├── scripts/              # Scripts auxiliares
│   │   └── makeAdmin.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- Cuenta de Firebase (para autenticación y almacenamiento)

### Configuración del Entorno

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd ecommerce-app
```

2. **Instalar dependencias del servidor**
```bash
cd server
npm install
```

3. **Instalar dependencias del cliente**
```bash
cd ../client
npm install
```

4. **Configurar variables de entorno**

Crear archivo `.env` en `server/`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shinycar
JWT_SECRET=tu_jwt_secret_aqui
FIREBASE_PROJECT_ID=tu-project-id
FIREBASE_PRIVATE_KEY=tu-private-key
FIREBASE_CLIENT_EMAIL=tu-client-email
```

Crear archivo `.env` en `client/`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=tu-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-project-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu-sender-id
VITE_FIREBASE_APP_ID=tu-app-id
```

5. **Ejecutar el proyecto**

```bash
# Terminal 1 - Servidor
cd server
npm run dev

# Terminal 2 - Cliente
cd client
npm start
```

6. **Acceder a la aplicación**
- Frontend: http://localhost:5173 (o el puerto que indique Vite)
- Backend API: http://localhost:5000

---

## 🔑 Roles de Usuario

| Rol | Descripción | Permisos |
|-----|-------------|----------|
| **Usuario** | Cliente registrado | Ver productos, agregar al carrito, realizar pedidos, gestionar su cuenta |
| **Admin** | Administrador | Gestión completa de productos, estadísticas, gestión de pedidos |

### Convertir usuario en administrador
Ejecutar el script proporcionaddo:
```bash
cd server
node scripts/makeAdmin.js <uid-del-usuario>
```

---

## 📊 Estado de Desarrollo

### ✅ Completado
- [x] Estructura base del proyecto (Frontend + Backend)
- [x] Sistema de autenticación con Firebase
- [x] Catálogo de productos
- [x] Carrito de compras
- [x] Panel de administración básico
- [x] Diseño responsive con Tailwind CSS

### ⏳ En Desarrollo
- [ ] Sistema de pagos (MercadoPago, PayPal, etc.)
- [ ] Proceso de checkout completo
- [ ] Notificaciones por email
- [ ] Historial de pedidos para usuarios
- [ ] Sistema de valoraciones y reseñas
- [ ] Optimización de imágenes
- [ ] Panel de estadísticas avanzadas

### 📝 Pendiente
- [ ] Tests unitarios y de integración
- [ ] Documentación de API
- [ ] Deploy (Vercel/Render + Railway/MongoDB Atlas)
- [ ] SEO y meta tags
- [ ] Mejora de rendimiento

---

## 🤝 Contribuciones

Este es un proyecto personal en desarrollo. Cualquier sugerencia o mejora es bienvenida.

1. Fork del repositorio
2. Crear rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit de cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abrir un Pull Request

---

## 📄 Licencia

Este proyecto es de uso educativo y personal. Todos los derechos de las imágenes y marcas mostradas pertenecen a sus respectivos propietarios.

---

## 📞 Contacto

- **Tienda**: Shiny Car - Productos de detailing y lavado
- **Instagram**: @shiny__car_
- **Instagram**: @toxic_shine
- **Ubicación**: Zona Sur, Argentina
- **Envíos**: Todo el país y punto de encuentro

---

*Desarrollado utilizando React, Node.js y MongoDB*
