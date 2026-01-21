# 📦 Sistema de Gestión de Inventarios (Full-Stack)

[![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Java](https://img.shields.io/badge/Java-17-007396?style=for-the-badge&logo=java&logoColor=white)](https://www.oracle.com/java/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

Una solución integral diseñada para el control y administración de inventarios. Este proyecto implementa una arquitectura moderna de **SPA (Single Page Application)** conectada a una **API REST** robusta y escalable.

---

## 🏗️ Arquitectura del Sistema

La aplicación sigue un modelo de arquitectura desacoplada:

- **Frontend**: Aplicación reactiva desarrollada en Angular 20 con diseño orientado a la experiencia de usuario (UX).
- **Backend**: Microservicio desarrollado en Spring Boot siguiendo el patrón de diseño multicapa (Controller, Service, Repository).
- **Comunicación**: Protocolo HTTP/REST con intercambio de datos en formato JSON.

---

## 🚀 Características Principales

- **Dashboard de Productos**: Visualización tabular en tiempo real.
- **Operaciones CRUD**: Gestión completa (Crear, Leer, Actualizar, Borrar).
- **UI Premium**: Interfaz en **Dark Mode** nativo con Bootstrap 5.3.
- **Backend Reactivo**: Manejo de excepciones personalizadas y logging detallado.
- **Seguridad CORS**: Configuración integrada para permitir comunicación segura entre dominios.

---

## 🛠️ Stack Tecnológico

| Capa             | Tecnología        | Descripción                                 |
| :--------------- | :---------------- | :------------------------------------------ |
| **Frontend**     | Angular 20        | Framework SPA de alto rendimiento.          |
| **Backend**      | Spring Boot 3.x   | Framework de Java para microservicios.      |
| **Persistencia** | Spring Data JPA   | Abstracción de base de datos con Hibernate. |
| **Diseño**       | Bootstrap 5.3     | Estilización moderna y responsiva.          |
| **Lenguaje**     | TypeScript & Java | Tipado fuerte en ambas capas.               |

## ⚙️ Instalación y Configuración

### 📋 Requisitos Previos

- **Java JDK 17** o superior.
- **Node.js 18.x** y **npm**.
- **Maven** (para el backend).

### 🛠️ Configuración Backend (Spring Boot)

1. Navega al directorio del backend:
   ```bash
   cd inventario-backend
   ```
2. Ejecuta la aplicación con Maven:
   ```bash
   ./mvnw spring-boot:run
   ```
   _El servidorbackend iniciará en: `http://localhost:8081`_

### 🎨 Configuración Frontend (Angular)

1. Navega al directorio raíz:
   ```bash
   cd inventario-app
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   ng serve -o
   ```
   _La aplicación web cargará en: `http://localhost:4200`_

---

## 📂 Estructura del Proyecto

```text
├── inventario-backend/         # Servidor Spring Boot
│   ├── src/main/java/gm/
│   │   ├── controlador/        # Endpoints de la API
│   │   ├── servicio/           # Lógica de negocio
│   │   ├── repositorio/        # Acceso a datos (JPA)
│   │   └── modelo/             # Entidades/Clases de datos
│   └── pom.xml
└── src/                        # Cliente Angular
    ├── app/
    │   ├── producto-lista/     # Componente tabla
    │   ├── agregar-producto/   # Formulario creación
    │   ├── editar-producto/    # Formulario edición
    │   └── producto-service.ts # Consumo de API
    └── index.html              # Bootstrap Dark Theme
```

---

## 📡 Endpoints de la API

| Método   | Endpoint                         | Descripción                             |
| :------- | :------------------------------- | :-------------------------------------- |
| `GET`    | `/inventario-app/productos`      | Obtiene la lista completa de productos. |
| `POST`   | `/inventario-app/productos`      | Registra un nuevo producto.             |
| `GET`    | `/inventario-app/productos/{id}` | Busca un producto específico.           |
| `PUT`    | `/inventario-app/productos/{id}` | Actualiza datos de un producto.         |
| `DELETE` | `/inventario-app/productos/{id}` | Elimina un producto.                    |

---

## 🤝 Contribuciones

1. Haz un **Fork** del proyecto.
2. Crea una **Rama** nueva (`git checkout -b feature/MejoraIncreible`).
3. Realiza un **Commit** (`git commit -m 'Añade funcionalidad X'`).
4. Haz **Push** a la rama (`git push origin feature/MejoraIncreible`).
5. Abre un **Pull Request**.

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Siéntete libre de usarlo, modificarlo y distribuirlo.

---

Desarrollado con ❤️ por **[Sebastian](https://github.com/TianMHDev)** 🚀
