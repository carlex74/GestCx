# GestCX — Gestor de Gastos

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-9.9-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![MUI](https://img.shields.io/badge/Material%20UI-5.10-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-3.9-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Framework7](https://img.shields.io/badge/Framework7-7.0-EE350F?style=for-the-badge&logo=framework7&logoColor=white)

> **Proyecto final de secundaria** realizado para egresar como **Técnico en Informática**.

**GestCX** es una aplicación web para la administración personal de presupuestos y gastos. Permite crear distintos montos o categorías de presupuesto, registrar movimientos (gastos y recargas) y visualizar la evolución de los últimos movimientos en gráficos interactivos.

---

## Contexto y Nota de Mantenimiento

Este proyecto fue **diseñado y programado originalmente a mano** en mi último año de secundaria (antes de la masificación de las herramientas de IA generativa), utilizando React, Firebase y la plantilla de Framework7 + Vite solicitada por la materia.

Posteriormente, para incorporarlo a mi portfolio y habilitar su despliegue en producción, se realizó un **reacondicionamiento puntual asistido con IA**, conservando intacta la arquitectura, lógica de negocio y diseño original:
- Corrección de imports sensibles a mayúsculas/minúsculas para builds en Linux/Vercel.
- Configuración de `vite.config.js` (`dist/` como salida web y `envDir` en raíz) y `vercel.json` para rutas SPA.
- Resolución de bugs de estado, validaciones y sincronización de sesión con Firebase Auth.
- Ajustes de reset CSS y espaciados con unidades relativas (`rem`/`em`).

---

## Funcionalidades

- **Autenticación de usuarios:** Registro e inicio de sesión con correo y contraseña mediante Firebase Authentication.
- **Gestión de montos:** Creación y listado de presupuestos por categoría (*Compras*, *Productos*, *Destinado*).
- **Registro de movimientos:** Alta de **Gastos** y **Recargas** con validación de saldo disponible y actualización en Firestore.
- **Visualización gráfica:** Gráfico de línea con la evolución de los últimos movimientos usando `Chart.js`.
- **Rutas protegidas:** Control de acceso según estado de sesión.

---

## Stack Tecnológico

- **Frontend:** React 18, React Router DOM 6, Framework7 React
- **Estilos:** Material UI (MUI 5), Emotion (`@emotion/styled`), CSS3
- **Gráficos y Fechas:** Chart.js, `react-chartjs-2`, Day.js
- **Backend / BaaS:** Firebase Authentication & Cloud Firestore
- **Bundler y Deploy:** Vite 3, Vercel

---

## Instalación y Uso Local

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/carlex74/GestCx.git
   cd GestCx
   npm install
   ```

2. **Configurar variables de entorno:**
   Crear un archivo `.env.local` en la raíz del proyecto con las credenciales de tu proyecto de Firebase:
   ```env
   VITE_FIREBASE_API_KEY=tu_api_key
   VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
   VITE_FIREBASE_PROJECT_ID=tu_project_id
   VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
   VITE_FIREBASE_APP_ID=tu_app_id
   ```

3. **Ejecutar en desarrollo o generar build de producción:**
   ```bash
   npm run dev
   npm run build
   ```
