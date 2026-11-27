/* ==========================================================================
   LÓGICA GLOBAL (main.js)
   Se ejecuta en las 5 páginas para controlar:
   1. El menú móvil (hamburguesa)
   2. El enlace activo en la barra de navegación
   3. El año dinámico en el pie de página
   4. La animación de transición entre páginas
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    highlightActiveNavLink();
    setFooterYear();
    initPageTransitions();
});

/**
 * Inicializa la apertura y cierre del menú de navegación en pantallas pequeñas.
 */
function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!menuToggle || !navMenu) {
        return;
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Cierra el menú automáticamente al hacer clic en cualquier enlace
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

/**
 * Lee la ruta actual del navegador y marca con la clase .active
 * al enlace de navegación que corresponde a la página abierta.
 */
function highlightActiveNavLink() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
        const linkPage = link.getAttribute("href");
        const isCurrent = linkPage === currentPage;

        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

/**
 * Inserta el año actual de forma automática en el pie de página.
 */
function setFooterYear() {
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }
}

/**
 * Aplica una transición suave de salida al navegar entre las páginas del sitio.
 */
function initPageTransitions() {
    // Limpia el estado de salida si el usuario regresa desde la caché del navegador
    window.addEventListener("pageshow", () => {
        document.body.classList.remove("page-leaving");
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        return;
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const internalLinks = document.querySelectorAll('a[href$=".html"]');

    internalLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                link.target === "_blank" ||
                link.hasAttribute("download")
            ) {
                return;
            }

            const targetHref = link.getAttribute("href");
            if (!targetHref || targetHref.startsWith("http")) {
                return;
            }

            // Si ya estamos en la misma página, evita recargar innecesariamente
            if (targetHref === currentPage) {
                event.preventDefault();
                return;
            }

            event.preventDefault();
            document.body.classList.add("page-leaving");

            setTimeout(() => {
                window.location.href = targetHref;
            }, 220);
        });
    });
}
