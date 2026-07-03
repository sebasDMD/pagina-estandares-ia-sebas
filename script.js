/**
 * LÓGICA DE INTERACTIVIDAD (JavaScript)
 * Sitio Informativo de Inteligencia Artificial (Versión Simplificada)
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. MENÚ DE NAVEGACIÓN MÓVIL (RESPONSIVE)
    // ==========================================
    const navToggle = document.getElementById("nav-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".main-nav a");

    // Abrir o cerrar el menú al hacer clic en el botón de hamburguesa
    if (navToggle && mainNav) {
        navToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
            // Alternar los símbolos Unicode entre ☰ (abrir) y × (cerrar)
            if (mainNav.classList.contains("open")) {
                navToggle.textContent = "×";
            } else {
                navToggle.textContent = "☰";
            }
        });
    }

    // Cerrar el menú automáticamente al hacer clic en cualquier enlace
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (mainNav) {
                mainNav.classList.remove("open");
            }
            if (navToggle) {
                navToggle.textContent = "☰";
            }

            // Cambiar clase activa visualmente al hacer clic
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });


    // ==========================================
    // 2. MENSAJE DE BIENVENIDA (TOAST)
    // ==========================================
    const welcomeToast = document.getElementById("welcome-toast");
    const closeToastBtn = document.getElementById("close-toast");

    // Mostrar el mensaje de bienvenida 1.5 segundos después de cargar la página
    if (welcomeToast) {
        setTimeout(() => {
            welcomeToast.classList.remove("hidden");
        }, 1500);

        // Ocultar el mensaje al hacer clic en la "X"
        if (closeToastBtn) {
            closeToastBtn.addEventListener("click", () => {
                welcomeToast.classList.add("hidden");
            });
        }

        // Ocultar automáticamente después de 8 segundos
        setTimeout(() => {
            welcomeToast.classList.add("hidden");
        }, 9500);
    }


    // ==========================================
    // 3. BOTÓN PARA VOLVER AL INICIO (SCROLL)
    // ==========================================
    const backToTopBtn = document.getElementById("back-to-top");

    // Detectar el scroll del usuario para mostrar/ocultar el botón
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }

        // Actualizar la sección activa en el menú según la posición del scroll (Scrollspy)
        const sections = document.querySelectorAll("section");
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });

    // Acción al hacer clic en el botón de volver al inicio
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ==========================================
    // 4. VALIDACIÓN DE FORMULARIO DE CONTACTO
    // ==========================================
    const contactForm = document.getElementById("ai-contact-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            let isFormValid = true;

            // Validación de Nombre
            const nameValue = nameInput.value.trim();
            if (nameValue.length < 3) {
                nameInput.parentElement.classList.add("invalid");
                isFormValid = false;
            } else {
                nameInput.parentElement.classList.remove("invalid");
            }

            // Validación de Correo
            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailValue)) {
                emailInput.parentElement.classList.add("invalid");
                isFormValid = false;
            } else {
                emailInput.parentElement.classList.remove("invalid");
            }

            // Validación de Mensaje
            const messageValue = messageInput.value.trim();
            if (messageValue.length < 10) {
                messageInput.parentElement.classList.add("invalid");
                isFormValid = false;
            } else {
                messageInput.parentElement.classList.remove("invalid");
            }

            // Si es válido, mostrar éxito
            if (isFormValid) {
                const formContainer = document.querySelector(".contact-form-container");
                formContainer.innerHTML = `
                    <div style="text-align: center; padding: 40px 10px;">
                        <span style="font-size: 4rem; color: #06b6d4;">✔</span>
                        <h3 style="font-family: var(--font-title); font-size: 1.5rem; margin: 15px 0;">¡Mensaje Enviado!</h3>
                        <p style="color: var(--text-gray); font-size: 0.95rem; margin-bottom: 25px;">
                            Hola <strong>${nameValue}</strong>, nos pondremos en contacto contigo a través de <strong>${emailValue}</strong> muy pronto.
                        </p>
                        <button onclick="location.reload()" class="btn btn-primary">Enviar otro mensaje</button>
                    </div>
                `;
            }
        });
    }
});
