# QRetro

[**Abrir QRetro**](https://ericantoniovibecoding.github.io/QRetro/) · [Informar de un error](https://github.com/ericantoniovibecoding/QRetro/issues/new)

Crea un código QR a partir de un enlace o un texto y descárgalo en **PNG** o **SVG**. La interfaz está inspirada en [StackShot](https://github.com/ericantoniovibecoding/StackShot) y se adapta a móviles y ordenadores.

## Crear un QR

1. Pega una dirección completa, como `https://ejemplo.com`, o escribe un texto. También puedes pulsar **Probar ejemplo**.
2. Pulsa **Generar QR** o usa **Ctrl + Enter** (⌘ + Enter en Mac).
3. Elige un color, el formato y el tamaño de la imagen. Puedes cambiar el contenido con **Editar texto**.
4. Escanea la vista previa para comprobar el resultado y pulsa **Descargar**.

**PNG** es práctico para mensajes y redes sociales. **SVG** se puede ampliar sin perder calidad. Ambos formatos conservan un margen blanco para facilitar la lectura.

El límite es de 2300 bytes en UTF-8. Algunos caracteres, como los emojis, ocupan varios bytes. El QR contiene el texto directamente y cualquier persona que lo escanee podrá leerlo.

## Usar Python en Visual Studio Code

Descarga el repositorio completo y abre la carpeta **QRetro** en VS Code. Usa Python 3.10 o posterior. En la terminal de Windows ejecuta estos comandos desde la carpeta que contiene `requirements.txt`.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe GeneradorQR\app.py
```

En macOS o Linux usa estos comandos.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python GeneradorQR/app.py
```

Abre [http://127.0.0.1:5000](http://127.0.0.1:5000) y deja la terminal abierta. Para detener Flask pulsa **Ctrl + C**.

## Cómo funciona

| Versión | Dónde se genera el QR |
| --- | --- |
| [GitHub Pages](https://ericantoniovibecoding.github.io/QRetro/) | El navegador calcula el código con JavaScript. El contenido se queda en la página, sin peticiones a un servicio de QR. |
| Flask local | El navegador envía el contenido a `/qr` en tu ordenador. Python usa `qrcode` y devuelve la cuadrícula de módulos claros y oscuros. |

Las dos versiones comparten `index.html`, `assets/style.css` y `assets/app.js`. Flask sirve `GeneradorQR/encoder.js` en lugar de `assets/encoder.js` para conectar la interfaz con Python. QRetro no mantiene un historial ni escribe imágenes en el servidor. Solo se crea un archivo de imagen cuando eliges descargarlo.

## Publicación en GitHub Pages

En **Settings → Pages**, el origen es **Deploy from a branch**, rama **main**, carpeta **/ (root)**. La página de entrada es `index.html` en la raíz y todas las rutas de recursos son relativas. No se necesita un paso de compilación.

Para probar esa versión en local, ejecuta `python -m http.server 8000 --bind 127.0.0.1` desde la raíz y abre [http://127.0.0.1:8000](http://127.0.0.1:8000). Al abrir el archivo HTML con doble clic, el navegador puede bloquear los módulos JavaScript.

Para comprobar las rutas y el generador de Python, ejecuta `python -m unittest discover -s tests` con el entorno virtual activado.

## Créditos

La versión web incluye [QR Code generator de Project Nayuki](https://github.com/nayuki/QR-Code-generator/blob/9a217d443937f60cc56c1458c39a211d7f2d3af5/typescript-javascript/qrcodegen.ts), convertido de TypeScript a JavaScript y exportado como módulo. Su licencia MIT se conserva en [assets/vendor/qrcodegen.js](assets/vendor/qrcodegen.js).
