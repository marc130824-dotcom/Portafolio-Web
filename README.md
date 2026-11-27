# Proyecto de Clase: Portafolio Web Personal (HTML, CSS y JS Puro)

Este documento define la **arquitectura oficial, reglas técnicas y guía de construcción** del proyecto de Portafolio Web Personal.

## 1. Objetivo del Proyecto
Desarrollar un sitio web personal de **5 páginas independientes** que compartan una misma identidad visual (encabezado, menú de navegación, paleta de colores, tipografía y pie de página), utilizando únicamente tecnologías web nativas.

## 2. Reglas Técnicas Estrictas (Restricciones)
1. **Solo tecnologías nativas**: Únicamente **HTML5**, **CSS3** y **JavaScript puro (Vanilla JS)**.
2. **Sin frameworks ni librerías**: No usar Bootstrap, Tailwind, React, Vue, jQuery ni plantillas externas.
3. **Sin backend**: Toda la funcionalidad debe ejecutarse en el navegador del cliente.
4. **Sitio Multipágina (MPA)**: Cada sección principal debe ser un archivo `.html` independiente.
5. **Convención de idioma**:
   - **Nombres de archivos, carpetas, IDs y clases CSS**: en **inglés** (`index.html`, `about.html`, `.nav-menu`, `.project-card`).
   - **Contenido visible para el visitante y comentarios del código**: en **español**.

## 3. Arquitectura Oficial de Carpetas y Archivos
```text
portfolio-web/
│
├── README.md               # Especificación y guía del proyecto
├── index.html              # Página 1: Inicio (Presentación y resumen)
├── about.html              # Página 2: Sobre mí (Biografía, trayectoria y CV)
├── skills.html             # Página 3: Habilidades (Técnicas, herramientas y blandas)
├── projects.html           # Página 4: Proyectos (Galería de tarjetas de proyectos)
├── contact.html            # Página 5: Contacto (WhatsApp, LinkedIn, Correo y formulario)
│
├── css/
│   ├── global.css          # Variables (:root), reset, botones, header, nav y footer
│   └── pages.css           # Estilos específicos del contenido (<main>) de cada página
│
├── js/
│   ├── main.js             # Lógica global (menú móvil, enlace activo y año del footer)
│   └── contact.js          # Lógica de contacto (copiar correo, validar form, enviar a WhatsApp/mailto)
│
└── assets/
    ├── img/                # Foto de perfil e imágenes de proyectos
    └── docs/               # Currículum Vitae en PDF para descarga
```

## 4. Guía rápida de personalización
1. **Datos personales**: Reemplaza el nombre, rol, biografía y línea de tiempo en `index.html` y `about.html`.
2. **Habilidades y proyectos**: Actualiza porcentajes en `skills.html` y tarjetas/enlaces en `projects.html`.
3. **Contacto**: Actualiza tu número de WhatsApp, correo electrónico y perfil de LinkedIn en `contact.html`, `js/contact.js` y en el `<footer>` de las 5 páginas.
4. **Archivos multimedia**: Sustituye las imágenes en `assets/img/` y el archivo `assets/docs/cv-personal.pdf` por tu foto, capturas y currículum reales.
