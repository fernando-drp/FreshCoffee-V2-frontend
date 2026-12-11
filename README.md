FreshCoffee V2

Aplicación web para una cafetería, desarrollada con Astro, que permite consultar productos, gestionar un carrito de compras y administrar pedidos desde un panel administrativo.

El proyecto utiliza WordPress como backend mediante su API REST, permitiendo gestionar productos, categorías y órdenes.

🚀 Tecnologías utilizadas

Astro: framework principal para la aplicación.

React: componentes interactivos.

TypeScript: tipado estático.

Vue: componentes dinámicos.

WordPress REST API: gestión y comunicación con el backend.

Zod: validación de datos.

React Toastify: notificaciones.

Headless UI: componentes de interfaz.

Heroicons: iconografía.

CSS: estilos y diseño de la aplicación.

✨ Funcionalidades

Tienda

Visualización de productos y categorías.

Navegación por categorías.

Selección de productos y variantes.

Carrito de compras interactivo.

Cálculo de subtotales y totales.

Creación y envío de órdenes.

Panel administrativo

Inicio de sesión.

Gestión de productos.

Creación y edición de productos.

Gestión de categorías.

Carga de imágenes.

Visualización y administración de pedidos.

Actualización del estado de las órdenes.


📸 Vistas del proyecto

Tienda
![Tienda FreshCoffee](./screenshots/coffeeshopA1.png)

Vista de productos
![Productos FreshCoffee](./screenshots/coffeeshopA3.png)

Panel administrativo
![Panel administrativo FreshCoffee](./screenshots/freshcoffeeA2.png)


⚙️ Instalación

Clona el repositorio:

git clone https://github.com/fernando-drp/FreshCoffee-V2-frontend.git

Entra en el directorio:

cd FreshCoffee-V2-frontend

Instala las dependencias:

npm install

Configura las variables de entorno necesarias en un archivo .env, tomando como referencia los nombres utilizados en el proyecto.

Ejecuta el servidor de desarrollo:

npm run dev

Abre la dirección local que muestra Astro en la terminal.

🔐 Variables de entorno

La aplicación requiere configuración para conectarse con el backend de WordPress.

Entre las variables utilizadas se encuentran:

API_URL: dirección de la API REST.

AUTH_URL: endpoint de autenticación.



📂 Estructura del proyecto

src/
├── actions/
├── assets/
├── auth/
├── components/
│   ├── admin/
│   ├── categories/
│   ├── order/
│   ├── products/
│   └── ui/
├── layouts/
├── pages/
├── stores/
├── styles/
├── types/
└── utils/

👨‍💻 Autor

Fernando De La Rosa

Ingeniero en Tecnologías de la Información y Comunicación (TICs).

GitHub: fernando-drp

Proyecto desarrollado con fines de aprendizaje y práctica de desarrollo web.