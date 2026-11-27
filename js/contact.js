/* ==========================================================================
   LÓGICA DE CONTACTO (contact.js)
   Se carga únicamente en contact.html para gestionar:
   1. Copiar el correo electrónico al portapapeles
   2. Validar el formulario de contacto
   3. Enviar el mensaje mediante mailto: o WhatsApp (wa.me) sin backend
   ========================================================================== */

// Datos de contacto personalizables (reemplázalos por tus datos reales)
const CONTACT_EMAIL = "contacto@ejemplo.com";
const WHATSAPP_NUMBER = "593999999999";

document.addEventListener("DOMContentLoaded", () => {
    initCopyEmail();
    initContactForm();
});

/**
 * Configura el botón para copiar el correo electrónico al portapapeles.
 */
function initCopyEmail() {
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (!copyEmailBtn) {
        return;
    }

    const originalText = copyEmailBtn.textContent;
    let resetTimer = null;

    copyEmailBtn.addEventListener("click", async () => {
        const copied = await copyTextToClipboard(CONTACT_EMAIL);

        if (copied) {
            copyEmailBtn.textContent = "¡Correo copiado!";
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copyEmailBtn.textContent = originalText;
            }, 2000);
        } else {
            showFormFeedback("No se pudo copiar automáticamente. Cópialo manualmente: " + CONTACT_EMAIL, "error");
        }
    });
}

/**
 * Copia una cadena de texto al portapapeles usando la API moderna
 * con respaldo para navegadores o contextos locales sin HTTPS.
 * @param {string} text - Texto a copiar.
 * @returns {Promise<boolean>} Verdadero si se copió correctamente.
 */
async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Se intenta con el método de respaldo si falla la API moderna
        }
    }

    const helperInput = document.createElement("textarea");
    helperInput.value = text;
    helperInput.setAttribute("readonly", "");
    helperInput.style.position = "fixed";
    helperInput.style.opacity = "0";
    document.body.appendChild(helperInput);
    helperInput.select();

    let copied = false;
    try {
        copied = document.execCommand("copy");
    } catch {
        copied = false;
    }

    document.body.removeChild(helperInput);
    return copied;
}

/**
 * Inicializa la validación y los envíos por Correo y WhatsApp del formulario.
 */
function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");

    if (!contactForm) {
        return;
    }

    // Envío por Correo Electrónico (evento submit)
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = getValidatedFormData();
        if (!data) {
            return;
        }

        const mailBody = [
            `Hola, soy ${data.name}.`,
            `Mi correo de contacto es: ${data.email}`,
            "",
            "Mensaje:",
            data.message
        ].join("\n");

        const mailtoUrl =
            `mailto:${CONTACT_EMAIL}` +
            `?subject=${encodeURIComponent(data.subject)}` +
            `&body=${encodeURIComponent(mailBody)}`;

        showFormFeedback("Abriendo tu aplicación de correo para completar el envío...", "success");
        window.location.href = mailtoUrl;
    });

    // Envío por WhatsApp (clic en botón secundario)
    if (sendWhatsappBtn) {
        sendWhatsappBtn.addEventListener("click", () => {
            const data = getValidatedFormData();
            if (!data) {
                return;
            }

            const whatsappText = [
                `Hola, soy *${data.name}* (${data.email}).`,
                `*Asunto:* ${data.subject}`,
                `*Mensaje:* ${data.message}`
            ].join("\n");

            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

            showFormFeedback("Abriendo WhatsApp en una nueva pestaña...", "success");
            window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        });
    }
}

/**
 * Obtiene y valida los campos del formulario antes de enviar.
 * @returns {{name: string, email: string, subject: string, message: string} | null}
 */
function getValidatedFormData() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !subject || !message) {
        showFormFeedback("Por favor, completa todos los campos obligatorios.", "error");
        return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showFormFeedback("Ingresa un correo electrónico con formato válido (ej. nombre@correo.com).", "error");
        emailInput.focus();
        return null;
    }

    return { name, email, subject, message };
}

/**
 * Muestra un mensaje de estado en el contenedor #form-feedback.
 * @param {string} message - Texto visible para el usuario.
 * @param {"error" | "success"} type - Tipo de alerta visual.
 */
function showFormFeedback(message, type) {
    const feedbackBox = document.getElementById("form-feedback");
    if (!feedbackBox) {
        return;
    }

    feedbackBox.textContent = message;
    feedbackBox.className = `form-feedback ${type}`;
}
