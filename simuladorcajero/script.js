let saldo = 1000;
const PIN_CORRECTO = "1234";
let intentos = 0;
const MAX_INTENTOS = 3;

function appendNumber(num) {
  const pinInput = document.getElementById("pinInput");
  if (intentos < MAX_INTENTOS) {
    pinInput.value += num;
  }
}

function clearInput() {
  document.getElementById("pinInput").value = "";
}

function verificarPIN() {
  const pin = document.getElementById("pinInput").value;
  const mensaje = document.getElementById("mensajePin");

  if (pin === PIN_CORRECTO) {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
    mensaje.textContent = "";
    intentos = 0;
  } else {
    intentos++;
    mensaje.textContent = `PIN incorrecto. Intento ${intentos} de ${MAX_INTENTOS}`;

    // Activar animación de error
    mensaje.classList.remove("flash");
    void mensaje.offsetWidth;
    mensaje.classList.add("flash");

    clearInput();

    if (intentos >= MAX_INTENTOS) {
      mensaje.textContent = "Acceso bloqueado. Contacta con el banco.";
      document.querySelectorAll(".keypad button").forEach(btn => btn.disabled = true);
    }
  }
}

function mostrarOperacion(tipo) {
  const operacion = document.getElementById("operacion");
  operacion.classList.remove("hidden");
  operacion.setAttribute("data-tipo", tipo);
  document.getElementById("resultado").textContent = "";
}

function ejecutarOperacion() {
  const tipo = document.getElementById("operacion").getAttribute("data-tipo");
  const monto = parseFloat(document.getElementById("monto").value);

  if (isNaN(monto) || monto <= 0) {
    document.getElementById("resultado").textContent = "Monto inválido.";
    return;
  }

  if (tipo === "depositar") {
    saldo += monto;
    document.getElementById("resultado").textContent = `Depósito exitoso. Nuevo saldo: $${saldo}`;
  } else if (tipo === "retirar") {
    if (monto > saldo) {
      document.getElementById("resultado").textContent = "Fondos insuficientes.";
    } else {
      saldo -= monto;
      document.getElementById("resultado").textContent = `Retiro exitoso. Nuevo saldo: $${saldo}`;
    }
  }

  document.getElementById("saldo").textContent = saldo;
  document.getElementById("monto").value = "";
  document.getElementById("operacion").classList.add("hidden");
}

function salir() {
  saldo = 1000;
  intentos = 0;
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("login").classList.remove("hidden");
  clearInput();
  document.getElementById("saldo").textContent = saldo;
  document.getElementById("resultado").textContent = "";
  document.getElementById("mensajePin").textContent = "";
  document.querySelectorAll(".keypad button").forEach(btn => btn.disabled = false);
}
