function obtenerNumero(id) {
  const valor = document.getElementById(id).value;

  if (valor === "") {
    return null;
  }

  const numero = Number(valor);

  if (Number.isNaN(numero)) {
    return null;
  }

  return numero;
}

function mostrarResultado(id, mensaje, esError) {
  const resultado = document.getElementById(id);
  resultado.textContent = mensaje;
  resultado.className = esError ? "resultado error" : "resultado correcto";
}

function validarNumeros(datos) {
  for (let i = 0; i < datos.length; i++) {
    if (datos[i] === null) {
    return "Todos los campos son obligatorios y deben ser numéricos.";
    }
  }

  return "";
}

function validarPositivo(numero, nombre) {
  if (numero <= 0) {
    return nombre + " debe ser mayor que cero.";
  }

  return "";
}

function validarNoNegativo(numero, nombre) {
  if (numero < 0) {
    return nombre + " no puede ser negativo.";
  }

  return "";
}

function formatear(numero) {
  return Number(numero.toFixed(2));
}

function calcularVelocidad() {
  const distancia = obtenerNumero("distanciaVelocidad");
  const tiempo = obtenerNumero("tiempoVelocidad");
  let error = validarNumeros([distancia, tiempo]);

  if (!error) error = validarNoNegativo(distancia, "La distancia");
  if (!error) error = validarPositivo(tiempo, "El tiempo");

  if (error) {
    mostrarResultado("resultadoVelocidad", error, true);
    return;
  }

  const velocidad = distancia / tiempo;
  mostrarResultado("resultadoVelocidad", "La velocidad es " + formatear(velocidad) + " m/s.", false);
}

function calcularAceleracion() {
  const velocidadFinal = obtenerNumero("velocidadFinal");
  const velocidadInicial = obtenerNumero("velocidadInicial");
  const tiempo = obtenerNumero("tiempoAceleracion");
  let error = validarNumeros([velocidadFinal, velocidadInicial, tiempo]);

  if (!error) error = validarPositivo(tiempo, "El tiempo");

  if (error) {
    mostrarResultado("resultadoAceleracion", error, true);
    return;
  }

  const aceleracion = (velocidadFinal - velocidadInicial) / tiempo;
  mostrarResultado("resultadoAceleracion", "La aceleración es " + formatear(aceleracion) + " m/s².", false);
}

function calcularFuerza() {
  const masa = obtenerNumero("masaFuerza");
  const aceleracion = obtenerNumero("aceleracionFuerza");
  let error = validarNumeros([masa, aceleracion]);

  if (!error) error = validarPositivo(masa, "La masa");

  if (error) {
    mostrarResultado("resultadoFuerza", error, true);
    return;
  }

  const fuerza = masa * aceleracion;
  mostrarResultado("resultadoFuerza", "La fuerza es " + formatear(fuerza) + " N.", false);
}

function calcularTrabajo() {
  const fuerza = obtenerNumero("fuerzaTrabajo");
  const distancia = obtenerNumero("distanciaTrabajo");
  let error = validarNumeros([fuerza, distancia]);

  if (!error) error = validarNoNegativo(distancia, "La distancia");

  if (error) {
    mostrarResultado("resultadoTrabajo", error, true);
    return;
  }

  const trabajo = fuerza * distancia;
  mostrarResultado("resultadoTrabajo", "El trabajo es " + formatear(trabajo) + " J.", false);
}

function calcularPotencia() {
  const trabajo = obtenerNumero("trabajoPotencia");
  const tiempo = obtenerNumero("tiempoPotencia");
  let error = validarNumeros([trabajo, tiempo]);

  if (!error) error = validarPositivo(tiempo, "El tiempo");

  if (error) {
    mostrarResultado("resultadoPotencia", error, true);
    return;
  }

  const potencia = trabajo / tiempo;
  mostrarResultado("resultadoPotencia", "La potencia es " + formatear(potencia) + " W.", false);
}

function calcularEnergiaCinetica() {
  const masa = obtenerNumero("masaCinetica");
  const velocidad = obtenerNumero("velocidadCinetica");
  let error = validarNumeros([masa, velocidad]);

  if (!error) error = validarPositivo(masa, "La masa");

  if (error) {
    mostrarResultado("resultadoCinetica", error, true);
    return;
  }

  const energia = (masa * Math.pow(velocidad, 2)) / 2;
  mostrarResultado("resultadoCinetica", "La energía cinética es " + formatear(energia) + " J.", false);
}

function calcularEnergiaPotencial() {
  const masa = obtenerNumero("masaPotencial");
  const gravedad = obtenerNumero("gravedadPotencial");
  const altura = obtenerNumero("alturaPotencial");
  let error = validarNumeros([masa, gravedad, altura]);

  if (!error) error = validarPositivo(masa, "La masa");
  if (!error) error = validarPositivo(gravedad, "La gravedad");
  if (!error) error = validarNoNegativo(altura, "La altura");

  if (error) {
    mostrarResultado("resultadoPotencial", error, true);
    return;
  }

  const energia = masa * gravedad * altura;
  mostrarResultado("resultadoPotencial", "La energía potencial es " + formatear(energia) + " J.", false);
}

function calcularPresion() {
  const fuerza = obtenerNumero("fuerzaPresion");
  const area = obtenerNumero("areaPresion");
  let error = validarNumeros([fuerza, area]);

  if (!error) error = validarPositivo(area, "El area");

  if (error) {
    mostrarResultado("resultadoPresion", error, true);
    return;
  }

  const presion = fuerza / area;
  mostrarResultado("resultadoPresion", "La presión es " + formatear(presion) + " Pa.", false);
}

function calcularDensidad() {
  const masa = obtenerNumero("masaDensidad");
  const volumen = obtenerNumero("volumenDensidad");
  let error = validarNumeros([masa, volumen]);

  if (!error) error = validarPositivo(masa, "La masa");
  if (!error) error = validarPositivo(volumen, "El volumen");

  if (error) {
    mostrarResultado("resultadoDensidad", error, true);
    return;
  }

  const densidad = masa / volumen;
  mostrarResultado("resultadoDensidad", "La densidad es " + formatear(densidad) + " kg/m³.", false);
}

function calcularPeso() {
  const masa = obtenerNumero("masaPeso");
  const gravedad = obtenerNumero("gravedadPeso");
  let error = validarNumeros([masa, gravedad]);

  if (!error) error = validarPositivo(masa, "La masa");
  if (!error) error = validarPositivo(gravedad, "La gravedad");

  if (error) {
    mostrarResultado("resultadoPeso", error, true);
    return;
  }

  const peso = masa * gravedad;
  mostrarResultado("resultadoPeso", "El peso es " + formatear(peso) + " N.", false);
}
