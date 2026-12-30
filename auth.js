
// =====================================
// DE UNA - AUTHENTICATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("#authForm");
  const tabs = document.querySelectorAll(".auth-tab");

  const title = document.querySelector("#authTitle");
  const description = document.querySelector("#authDescription");
  const eyebrow = document.querySelector("#authEyebrow");

  const nameGroup = document.querySelector("#nameGroup");
  const nameLabel = document.querySelector("#nameLabel");
  const nameInput = document.querySelector("#fullName");

  const userTypeGroup = document.querySelector("#userTypeGroup");
  const confirmGroup = document.querySelector("#confirmPasswordGroup");
  const termsGroup = document.querySelector("#termsGroup");

  const password = document.querySelector("#password");
  const confirmPassword = document.querySelector("#confirmPassword");

  const forgotPassword = document.querySelector("#forgotPassword");
  const submitButton = document.querySelector("#submitButton");
  const switchMode = document.querySelector("#switchMode");
  const switchText = document.querySelector("#switchText");

  const feedback = document.querySelector("#authFeedback");

  let currentMode = "login";

  // Show feedback
  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `auth-feedback ${type}`;
  }

  function clearFeedback() {
    feedback.className = "auth-feedback d-none";
    feedback.textContent = "";
  }

  // Current user type
  function getUserType() {
    return document.querySelector('input[name="userType"]:checked')?.value
      || "candidate";
  }

  // Update form mode
  function setMode(mode) {
    currentMode = mode;
    const isRegister = mode === "register";

    tabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    nameGroup.classList.toggle("d-none", !isRegister);
    userTypeGroup.classList.toggle("d-none", !isRegister);
    confirmGroup.classList.toggle("d-none", !isRegister);
    termsGroup.classList.toggle("d-none", !isRegister);

    forgotPassword.classList.toggle("d-none", isRegister);

    nameInput.required = isRegister;
    confirmPassword.required = isRegister;
    document.querySelector("#terms").required = isRegister;

    password.autocomplete = isRegister ? "new-password" : "current-password";

    eyebrow.textContent = isRegister ? "ÚNETE A DE UNA" : "TU CUENTA";

    title.textContent = isRegister
      ? "Empieza con De una."
      : "Tu próximo paso empieza aquí.";

    description.textContent = isRegister
      ? "Crea tu cuenta para explorar oportunidades en Meléndez o registrar tu negocio."
      : "Accede a tu espacio y continúa explorando oportunidades locales.";

    submitButton.innerHTML = isRegister
      ? 'Crear cuenta <i class="bi bi-arrow-right"></i>'
      : 'Iniciar sesión <i class="bi bi-arrow-right"></i>';

    switchText.textContent = isRegister
      ? "¿Ya tienes una cuenta?"
      : "¿Aún no tienes una cuenta?";

    switchMode.textContent = isRegister
      ? "Inicia sesión"
      : "Regístrate";

    clearFeedback();
    form.querySelectorAll(".is-invalid").forEach(input => {
      input.classList.remove("is-invalid");
    });
  }

  // Change mode
  tabs.forEach(tab => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
  });

  switchMode.addEventListener("click", () => {
    setMode(currentMode === "login" ? "register" : "login");
  });

  // Update user type selection
  document.querySelectorAll('input[name="userType"]').forEach(input => {
    input.addEventListener("change", () => {
      document.querySelectorAll(".user-type-option").forEach(option => {
        option.classList.toggle(
          "selected",
          option.querySelector("input").checked
        );
      });

      nameLabel.textContent = getUserType() === "company"
        ? "Nombre de la empresa"
        : "Nombre completo";

      nameInput.placeholder = getUserType() === "company"
        ? "Escribe el nombre de tu empresa"
        : "Escribe tu nombre";
    });
  });

  // Show/hide password
  document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.querySelector(`#${button.dataset.target}`);
      const icon = button.querySelector("i");

      const visible = input.type === "text";
      input.type = visible ? "password" : "text";

      icon.className = visible ? "bi bi-eye" : "bi bi-eye-slash";
    });
  });

  // Forgot password demo
  forgotPassword.addEventListener("click", () => {
    const email = document.querySelector("#email").value.trim();

    if (!email) {
      showFeedback(
        "Escribe primero tu correo electrónico para continuar.",
        "error"
      );
      return;
    }

    showFeedback(
      "La recuperación de contraseña estará disponible cuando conectemos el sistema de autenticación.",
      "success"
    );
  });

  // Form validation
  form.addEventListener("submit", event => {
    event.preventDefault();
    clearFeedback();

    const email = document.querySelector("#email");
    const terms = document.querySelector("#terms");
    const termsError = document.querySelector("#termsError");

    let valid = true;

    const fields = currentMode === "register"
      ? [nameInput, email, password, confirmPassword]
      : [email, password];

    fields.forEach(field => {
      field.classList.remove("is-invalid");

      if (!field.checkValidity()) {
        field.classList.add("is-invalid");
        valid = false;
      }
    });

    if (
      currentMode === "register" &&
      password.value !== confirmPassword.value
    ) {
      confirmPassword.classList.add("is-invalid");
      valid = false;
    }

    if (currentMode === "register" && !terms.checked) {
      termsError.classList.remove("d-none");
      valid = false;
    } else {
      termsError.classList.add("d-none");
    }

    if (!valid) {
      showFeedback(
        "Revisa los campos y corrige la información antes de continuar.",
        "error"
      );
      return;
    }

    // Prototype response: no real authentication
    if (currentMode === "login") {
      const demoAccounts = {
        "joven@deuna.test": {
          password: "DeUna2026!",
          destination: "panel-candidato.html",
          label: "joven"
        },
        "negocio@deuna.test": {
          password: "DeUna2026!",
          destination: "panel-empresa.html",
          label: "negocio"
        }
      };
      const account = demoAccounts[email.value.trim().toLowerCase()];

      if (account && password.value === account.password) {
        showFeedback(`Acceso de demostración como ${account.label}. Abriendo el panel...`, "success");
        window.location.href = account.destination;
      } else {
        showFeedback(
          "Credenciales no reconocidas. Usa uno de los correos de prueba y la contraseña indicada.",
          "error"
        );
      }
    } else {
      const type = getUserType() === "company"
        ? "empresa"
        : "candidato";

      const message = getUserType() === "company"
        ? "Registro del negocio validado en la demostración. En la plataforma real, el negocio quedaría pendiente de verificación antes de publicar vacantes."
        : "Registro del joven validado en la demostración. Las cuentas y postulaciones reales estarán disponibles cuando se conecte el backend.";

      showFeedback(message, "success");
    }
  });

  // Initial state
  setMode("login");

});
