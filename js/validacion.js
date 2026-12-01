// ==========================================================
// validacion.js - Validación del formulario de contacto
// Combina validación nativa de HTML5 (Constraint Validation API)
// con mensajes de error personalizados en español.
// ==========================================================

const formulario = document.getElementById("form-contacto");
const campos = formulario.querySelectorAll("input, select, textarea");
const mensajeExito = document.getElementById("exito");

// Devuelve el mensaje de error para un campo, o "" si es válido
function obtenerMensaje(campo) {
  const v = campo.validity;

  if (v.valueMissing) {
    if (campo.tagName === "SELECT") return "Selecciona una opción.";
    return "Este campo es obligatorio.";
  }
  if (v.typeMismatch && campo.type === "email") {
    return "Escribe un correo válido, por ejemplo: nombre@correo.com";
  }
  if (v.tooShort) {
    return "Escribe al menos " + campo.minLength + " caracteres (llevas " + campo.value.length + ").";
  }
  if (v.patternMismatch && campo.type === "tel") {
    return "Usa solo números, espacios, + o - (entre 7 y 15 caracteres).";
  }
  return "";
}

// Valida un campo y actualiza su mensaje y su estilo
function validarCampo(campo) {
  const error = document.getElementById("error-" + campo.id);
  const mensaje = obtenerMensaje(campo);

  error.textContent = mensaje;
  campo.classList.toggle("invalido", mensaje !== "");
  campo.classList.toggle("valido", mensaje === "" && campo.value.trim() !== "");
  campo.setAttribute("aria-invalid", mensaje !== "" ? "true" : "false");

  return mensaje === "";
}

// Validar en tiempo real: al salir del campo y mientras corrige
campos.forEach(function (campo) {
  campo.addEventListener("blur", function () {
    validarCampo(campo);
  });
  campo.addEventListener("input", function () {
    if (campo.classList.contains("invalido")) {
      validarCampo(campo);
    }
  });
});

// Validar todo al enviar
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensajeExito.textContent = "";

  let todoValido = true;
  let primerError = null;

  campos.forEach(function (campo) {
    if (!validarCampo(campo)) {
      todoValido = false;
      if (!primerError) primerError = campo;
    }
  });

  if (!todoValido) {
    primerError.focus(); // lleva al usuario al primer error
    return;
  }

  // Todo correcto (aquí normalmente se enviaría al servidor)
  mensajeExito.textContent = "¡Gracias! Tu mensaje fue enviado correctamente.";
  formulario.reset();
  campos.forEach(function (campo) {
    campo.classList.remove("valido", "invalido");
    campo.removeAttribute("aria-invalid");
  });
});