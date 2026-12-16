<div align="center">

<img src="assets/qretro.svg" width="46" height="46" alt="">

# QRetro

Convierte un enlace o un texto en un código QR. Elige el color, comprueba el resultado y descárgalo en PNG o SVG.

[**Abrir QRetro**](https://ericantoniovibecoding.github.io/QRetro/) · [**Documentación web**](https://ericantoniovibecoding.github.io/QRetro/documentacion.html) · [**Usarlo en local**](docs/local/README.md) · [Informar de un error](https://github.com/ericantoniovibecoding/QRetro/issues/new)

<p>
  <img src="assets/vendor/devicon/html5.svg" width="30" height="30" alt="HTML5" title="HTML5">
  <img src="assets/vendor/devicon/css3.svg" width="30" height="30" alt="CSS3" title="CSS3">
  <img src="assets/vendor/devicon/javascript.svg" width="30" height="30" alt="JavaScript" title="JavaScript">
  <img src="assets/vendor/devicon/python.svg" width="30" height="30" alt="Python" title="Python">
  <img src="assets/vendor/devicon/flask.svg" width="30" height="30" alt="Flask" title="Flask">
  <img src="assets/vendor/devicon/githubactions.svg" width="30" height="30" alt="GitHub Actions" title="GitHub Actions">
</p>

</div>

## Cómo usar QRetro

1. Escribe un texto o pega una dirección completa, por ejemplo `https://ejemplo.com`. Si quieres probar la herramienta, pulsa **Probar ejemplo** con el cuadro vacío.
2. Pulsa **Generar QR** o usa <kbd>Ctrl</kbd> + <kbd>Enter</kbd> en Windows y Linux, o <kbd>⌘</kbd> + <kbd>Enter</kbd> en Mac.
3. Elige el color, el formato y el tamaño. Escanea la vista previa con la cámara del móvil para comprobar el contenido.
4. Pulsa **Descargar**. En pantallas pequeñas, busca el botón azul con una flecha hacia abajo.

## Personalizar el código

| Si quieres… | Usa | Qué cambia |
| --- | --- | --- |
| Corregir el enlace | **Editar texto** | Regresas al cuadro de texto y conservas los ajustes al generar el QR de nuevo. |
| Cambiar el color | **Color del código** | Elige negro, azul, verde, morado o granate sobre fondo blanco. |
| Recuperar el diseño inicial | **Restablecer** | Vuelve al negro, al formato PNG y a 1024 × 1024 px. El contenido se mantiene. |
| Empezar de cero | **Nuevo QR** | Borra el contenido actual y recupera los ajustes iniciales. |

En el móvil, los ajustes aparecen debajo de la vista previa. El **Modo oscuro** cambia la interfaz y mantiene intactos los colores de la descarga.

## Descargar y compartir

| Formato | Cuándo elegirlo |
| --- | --- |
| **PNG** | Para enviar el QR por mensaje o insertarlo en una presentación. Elige 512, 1024 o 2048 píxeles por lado. |
| **SVG** | Para imprimirlo en un cartel o cambiar su tamaño en un editor vectorial sin perder nitidez. |

Conserva el margen blanco alrededor del código. Si vas a imprimirlo, prueba una copia al tamaño y a la distancia a los que se va a escanear.

## Cómo se genera el QR

En [GitHub Pages](https://ericantoniovibecoding.github.io/QRetro/), el [generador web](assets/encoder.js) calcula una cuadrícula de módulos claros y oscuros en el navegador. Con [Flask](GeneradorQR/app.py), la interfaz envía el texto a `/qr` en tu ordenador y Python devuelve esa cuadrícula.

En ambas versiones, [el editor](assets/app.js) dibuja los módulos en Canvas para la vista previa y el PNG. Para el SVG, guarda los cuadrados como trazados vectoriales. El margen blanco mide al menos cuatro módulos por lado.

QRetro no guarda un historial ni genera archivos de imagen en el servidor. Cualquiera que escanee el QR podrá leer el contenido. Para cambiar el destino de un QR ya descargado, genera y comparte uno nuevo.

<details>
<summary><strong>Solución de problemas</strong></summary>

- **El botón Pegar no funciona.** Haz clic en el cuadro y usa <kbd>Ctrl</kbd> + <kbd>V</kbd> o <kbd>⌘</kbd> + <kbd>V</kbd>. En el móvil, mantén pulsado el cuadro y elige **Pegar**.
- **El móvil muestra texto en vez de abrir la página.** Incluye el prefijo `https://` y genera otro QR.
- **El contenido es demasiado largo.** QRetro acepta hasta 2300 bytes en UTF-8. Una letra como `a` ocupa un byte, `á` ocupa dos y `🌍` ocupa cuatro.

</details>

## Tecnologías

| Herramientas | Función |
| --- | --- |
| HTML y CSS | La [portada](index.html), la [guía web](documentacion.html) y los [estilos](assets/style.css) se adaptan al móvil y al escritorio. |
| JavaScript, Canvas y SVG | Generan la vista previa y las descargas a partir de la cuadrícula del QR. |
| Python, Flask y [qrcode](https://github.com/lincolnloop/python-qrcode) | El [servidor local](GeneradorQR/app.py) recibe el texto y calcula la cuadrícula en memoria. |
| GitHub Actions y GitHub Pages | Publican los archivos estáticos de la raíz de `main`. |

## Desarrollo

La [guía de instalación local](docs/local/README.md) explica cómo abrir el proyecto en Visual Studio Code, arrancar Flask y ejecutar las pruebas. Si encuentras un error, [abre una incidencia](https://github.com/ericantoniovibecoding/QRetro/issues/new) con los pasos para reproducirlo y un ejemplo sin datos personales.

## Créditos

- Interfaz inspirada en [StackShot](https://github.com/ericantoniovibecoding/StackShot).
- Iconos de [Devicon 2.17.0](https://github.com/devicons/devicon/tree/v2.17.0) bajo [licencia MIT](assets/vendor/devicon/LICENSE).
- [QR Code generator de Project Nayuki](https://github.com/nayuki/QR-Code-generator/blob/9a217d443937f60cc56c1458c39a211d7f2d3af5/typescript-javascript/qrcodegen.ts), convertido de TypeScript a JavaScript y exportado como módulo. La licencia MIT se conserva en [qrcodegen.js](assets/vendor/qrcodegen.js).
