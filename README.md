# Tienda de suplementos deportivos con pedidos por WhatsApp

Tienda estatica (HTML, CSS y JavaScript). No necesita servidor, base de datos ni pagos online. El cliente arma su carrito y el pedido llega a tu WhatsApp con el detalle listo.

## Publicarla gratis en GitHub Pages

1. Sube estos archivos a la raiz del repositorio.
2. En GitHub entra a Settings, luego Pages.
3. En Source elige Deploy from a branch, rama main, carpeta root, y guarda.
4. En un par de minutos tendras la direccion publica de tu tienda.

## Configurar tu WhatsApp

Edita `config.js` en GitHub (icono del lapiz) y cambia:

- `whatsapp`: tu numero solo con digitos y codigo de pais, sin el signo +. Ejemplo Mexico: `5215512345678`.
- `mensajeInicio`, `mensajeFin`, `mensajeConsulta`: los textos del mensaje.

Tambien puedes abrir `admin.html` (en tu sitio publicado o desde tu computador), llenar el formulario, pulsar Descargar archivos y subir `config.js` y `productos.js` al repositorio reemplazando los anteriores.

## Agregar o cambiar productos

Edita `productos.js` o usa `admin.html`. Cada producto tiene nombre, categoria, precio, descripcion, emoji, imagen opcional, variantes opcionales (sabores) y etiqueta opcional.

Para usar fotos reales, sube las imagenes a una carpeta `img` del repositorio y escribe `img/nombre.jpg` en el campo imagen.

## Metricas digitales

En `config.js` completa los que uses:

- `ga4`: Google Analytics 4.
- `metaPixel`: Pixel de Meta para anuncios en Facebook e Instagram.
- `clarity`: Microsoft Clarity para mapas de calor y grabaciones.

Eventos que se registran: ver producto, agregar al carrito, abrir carrito, pedido enviado por WhatsApp y consulta por WhatsApp.

## Archivos

- `index.html`: la pagina de la tienda.
- `estilos.css`: el diseno (bloques redondeados, sombras y efectos al pasar el mouse).
- `app.js`: carrito, WhatsApp y metricas.
- `config.js`: ajustes de la tienda.
- `productos.js`: catalogo.
- `admin.html`: panel para editar sin tocar codigo.
