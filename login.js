// ==========================================
// DATOS DE ACCESO DE PRUEBA
// ==========================================

const usuarioValido = "admin";
const contrasenaValida = "1234";

// ==========================================
// ELEMENTOS DEL HTML
// ==========================================

const formLogin = document.getElementById("formularioLogin");
const mensajeLogin = document.getElementById("mensaje");

// ==========================================
// VALIDAR ACCESO
// ==========================================

formLogin.addEventListener("submit", function (evento) {
    // 1. Evita que la página se recargue de forma tradicional
    evento.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    if (usuario === usuarioValido && contrasena === contrasenaValida) {
        // 2. Guarda la sesión correctamente
        sessionStorage.setItem("sesionActiva", "true");

        // 3. Forzar redirección explícita
        window.location.replace("gestionturnos.html");
    } else {
        mensajeLogin.textContent = "Usuario o contraseña incorrectos.";
    }
});