# Store Flama

Landing de indumentaria de Clorinda, Formosa. Incluye portada, catálogo filtrable, buscador, favoritos, lookbook, bolsa de compra y consultas por WhatsApp para envío o retiro en el local.

![Portada de Store Flama](assets/images/hero.webp)

## Abrir en Windows

Desde PowerShell, ubicado en la carpeta donde querés guardar el proyecto, ejecutá

```powershell
git clone https://github.com/pfstudio8/storeFlama.git
Set-Location storeFlama
Start-Process .\index.html
```

También podés descargar el ZIP desde GitHub, extraerlo y abrir **index.html**. Conservá las carpetas junto al archivo. Los recursos visuales son locales. Para abrir Instagram o enviar una consulta por WhatsApp necesitás conexión a internet.

## Trabajar en el código

Abrí la carpeta completa en Visual Studio Code. Si tenés Node.js 20 o posterior, iniciá el servidor de desarrollo desde la raíz del proyecto.

```sh
npm run dev
```

Abrí la dirección que muestra la terminal. Por defecto es [http://127.0.0.1:3000](http://127.0.0.1:3000). Si el puerto está ocupado, el servidor elige otro disponible. Guardá los cambios y recargá el navegador. Para detener el servidor usá Ctrl+C.

La landing está hecha con HTML, CSS y JavaScript. No requiere instalar paquetes, crear cuentas ni configurar claves.

| Ubicación | Qué podés editar |
| --- | --- |
| [index.html](index.html) | Navegación, portada, secciones, redes y pie de página |
| [src/css/styles.css](src/css/styles.css) | Tipografías, colores, componentes y adaptación móvil |
| [src/js/catalog.js](src/js/catalog.js) | Productos, colores, talles y conjuntos |
| [src/js/orders.js](src/js/orders.js) | Número comercial y texto del pedido de WhatsApp |
| [src/js/app.js](src/js/app.js) | Carrusel, búsqueda, filtros, favoritos, bolsa y diálogos |
| [src/js/icons.js](src/js/icons.js) | Iconos SVG de la interfaz |
| [assets/images](assets/images) | Logo, portada, carrusel, lookbook, publicaciones y fotos de prendas |
| [assets/fonts](assets/fonts) | Fuentes locales Inter y Oswald junto con sus licencias |
| [scripts](scripts) | Servidor local y preparación de archivos para hosting |
| [tests](tests) | Pruebas de recursos, catálogo y mensajes |

## Personalizar la tienda

- Para modificar una prenda, editá su entrada en `products` y reemplazá la foto correspondiente en `assets/images/products/`. Las imágenes son verticales en proporción 4:5. El primer artículo usa `0.webp`.
- Para agregar una prenda, añadí un objeto al final de `products` y guardá su foto con el índice siguiente. Las categorías se generan automáticamente. Si reordenás artículos, actualizá las referencias de `looks` y las fotos. Los favoritos y la bolsa guardados también utilizan esos índices.
- Las primeras cuatro prendas aparecen en Últimos ingresos. El botón Ver todo muestra el catálogo completo.
- En `orders.js` usá el número internacional solo con dígitos. Para probar la bolsa, elegí un talle, modificá la cantidad y seleccioná el retiro o el envío. Revisá el borrador antes de enviarlo en WhatsApp.
- Las publicaciones de Instagram son una selección estática de seis imágenes. El enlace abre [@store_flama](https://www.instagram.com/store_flama/).

## Pruebas y publicación

```sh
npm test
npm run build
```

El primer comando verifica el código, los recursos y la composición del pedido. El segundo regenera **dist/** con los archivos para hosting estático. Editá siempre los archivos de origen. La carpeta generada se excluye de Git.

## Alcance de esta versión

Los productos, talles, fotos de campaña y logo recreado son de referencia. Antes de una apertura comercial, validá el material con Store Flama. El comercio confirma precio, disponibilidad, entrega y pago por WhatsApp. El navegador guarda localmente la bolsa y los favoritos cuando el almacenamiento está disponible. Para probar esa persistencia usá el servidor local.

Esta versión corresponde a la landing. El panel administrativo, el inventario en tiempo real, los pagos y el registro de pedidos en una base de datos quedan fuera de esta entrega.
