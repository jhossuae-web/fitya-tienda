// CONFIGURACION DE LA TIENDA
// Edita este archivo directamente en GitHub (icono del lapiz) y guarda con "Commit changes".
// Tambien puedes usar admin.html para generarlo con un formulario.

const CONFIG = {
  tienda: "FITYA",
  eslogan: "Tu suplemento, directo a tu WhatsApp.",

  // WhatsApp: solo numeros, con codigo de pais y sin el signo +
  // Ejemplo Bolivia: 59171234567
  whatsapp: "59171369489",

  // Textos del mensaje que le llega a tu WhatsApp
  mensajeInicio: "Hola, quiero hacer este pedido:",
  mensajeFin: "Quedo atento a la confirmacion, gracias.",
  mensajeConsulta: "Hola, tengo una consulta sobre sus suplementos.",

  moneda: "Bs",
  envioGratisDesde: 0, // 0 = desactivado. Ejemplo: 1000 muestra una barra de envio gratis

  // Textos de la tienda
  aviso: "Envio gratis hasta 4to anillo en tu primer pedido",
  subtitulo: "Arma tu pedido, envialo por WhatsApp y coordinamos la entrega en Santa Cruz. Sin registrarte, sin pagar en la web.",
  ciudad: "Santa Cruz de la Sierra",
  pagos: "QR, efectivo contra entrega o transferencia",
  mayoristas: "Precios por mayor para gimnasios y revendedores",

  // Colores (morado de la marca y acento amarillo)
  colorPrincipal: "#4104a0",
  colorOscuro: "#0b0a12",
  colorAcento: "#fbae17",

  // Metricas digitales (deja vacio lo que no uses)
  ga4: "",        // Ejemplo: G-XXXXXXXXXX
  metaPixel: "",  // Ejemplo: 123456789012345
  clarity: ""     // Ejemplo: abcd1234ef (Microsoft Clarity, mapas de calor gratis)
};
