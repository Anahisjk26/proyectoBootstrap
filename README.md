# 🏔️ Proyecto Turismo Jujuy - APU 2008

Este es un proyecto web interactivo y responsivo desarrollado para promover el turismo en la provincia de Jujuy, Argentina. El sitio está construido con **HTML5**, **CSS3**, **Bootstrap 5** y **jQuery**, implementando una arquitectura modular y diversas funcionalidades dinámicas de front-end.

## 🚀 Características Principales

- **Arquitectura Modular:** Uso de la función `.load()` de jQuery para inyectar componentes reutilizables (Navbar, Footer, Hero, Contadores) en múltiples páginas, facilitando el mantenimiento.
- **Diseño Responsivo (Mobile-First):** Maquetación adaptativa garantizada mediante el sistema de grillas e utilidades de Bootstrap 5.3.0.
- **Sistema de Filtrado Dinámico:** Galería de destinos (Quebrada, Puna, Yungas) con filtrado animado en tiempo real utilizando jQuery.
- **Efectos e Interacciones Avanzadas:**
  - Tarjetas 3D (Flip Cards) puramente en CSS para la sección de agencias.
  - Sistema interactivo de calificación por estrellas.
  - Efectos de *Zoom* en imágenes y resaltado dinámico de filas (*Hover dinámico*).
  - Animaciones de revelado al hacer scroll (*Scroll Animations*) en la sección del Blog.
- **Módulo Educativo de Ciberseguridad:** Un modal interactivo simulado integrado en la navegación para enseñar a los usuarios a detectar intentos de *Phishing*, con sistema de puntuación y feedback visual.
- **Formulario de Contacto Avanzado:** Validación de datos en tiempo real, simulación de envío asíncrono con *spinner* de carga y modal de confirmación de éxito.

## 🛠️ Tecnologías Utilizadas

- **Estructura y Estilos:** HTML5, CSS3
- **Framework CSS:** Bootstrap 5.3.0
- **Librería JS:** jQuery 3.6.0
- **Iconografía:** Bootstrap Icons

## 📁 Estructura del Proyecto

```text
proyectoBootstrap/
│
├── index.html           # Página de inicio
├── destinos.html        # Galería de destinos con filtros
├── agencias.html        # Agencias amigas (Flip cards y estrellas)
├── precios.html         # Paquetes turísticos y tablas de precios
├── blog.html            # Blog de viajes con animaciones al scroll
├── contacto.html        # Formulario de contacto con validaciones
│
└── assets/
    ├── css/
    │   └── style.css    # Estilos personalizados y animaciones
    ├── js/
    │   ├── main.js      # Lógica principal, validaciones e interacciones
    │   ├── components.js# Inyección de componentes modulares
    │   └── components/  # Fragmentos HTML (navbar, footer, hero, etc.)
    ├── img/             # Imágenes de destinos y utilidades
    └── videos/          # Recursos en video
```

## ⚙️ Instalación y Uso

Debido a que este proyecto utiliza la función `.load()` de jQuery para cargar fragmentos HTML locales, el navegador bloqueará estas peticiones si intentas abrir los archivos directamente haciendo doble clic (por políticas de seguridad CORS).

Para visualizar el proyecto correctamente, **es necesario utilizar un servidor local**:

### Opción 1: Usando Visual Studio Code (Recomendado)
1. Abre la carpeta `proyectoBootstrap` en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre el archivo `index.html` y selecciona **"Open with Live Server"**.

### Opción 2: Usando Node.js / Python
Si tienes Node.js instalado, puedes usar `http-server`:
```bash
npm install -g http-server
http-server -c-1
```
O con Python:
```bash
python -m http.server 8000
```
Luego abre `http://localhost:8000` en tu navegador.

## 🎓 Contexto Académico
Este proyecto fue desarrollado en el marco de la Cátedra de **APU 2008** (Analista Programador Universitario) - Facultad de Ingeniería, UNJu.

---
*Desarrollado con ❤️ para promocionar la belleza de Jujuy.*