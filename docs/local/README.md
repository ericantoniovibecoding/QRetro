# Usar QRetro en tu ordenador

[Volver al README](../../README.md) · [Abrir QRetro](https://ericantoniovibecoding.github.io/QRetro/) · [Consultar la guía web](https://ericantoniovibecoding.github.io/QRetro/documentacion.html)

Para generar los códigos con Python, usa [Python](https://www.python.org/downloads/) 3.10 o posterior y una terminal. Puedes seguir estos pasos en Visual Studio Code.

## 1. Abre el proyecto

En [GitHub](https://github.com/ericantoniovibecoding/QRetro), pulsa **Code → Download ZIP** y descomprime el archivo. En VS Code, elige **Archivo → Abrir carpeta** y selecciona la carpeta que contiene `requirements.txt`, `index.html` y `GeneradorQR`. Abre **Terminal → Nuevo terminal**.

Si ya usas Git, también puedes descargar el proyecto desde la terminal.

```bash
git clone https://github.com/ericantoniovibecoding/QRetro.git
cd QRetro
```

## 2. Instala y ejecuta Flask

Ejecuta cada comando en una línea. Los dos primeros preparan el entorno y las dependencias. El último inicia la aplicación.

### Windows · PowerShell

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe GeneradorQR\app.py
```

Si Windows no reconoce `python`, prueba `py -m venv .venv` como primer comando.

### macOS y Linux

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python GeneradorQR/app.py
```

## 3. Genera tu primer QR

Abre [http://127.0.0.1:5000](http://127.0.0.1:5000). Debajo de los botones verás que el QR se genera en tu servidor local de Python. Pulsa **Probar ejemplo → Generar QR**. Al escanear el resultado debe aparecer la dirección del repositorio de QRetro.

Para consultar las instrucciones mientras trabajas, abre [Documentación](http://127.0.0.1:5000/documentacion.html) en el pie de la portada.

## Detener y volver a abrir

Pulsa **Ctrl + C** en la terminal para detener Flask. La próxima vez, abre la carpeta en VS Code y ejecuta solo el último comando de tu sistema.

<details>
<summary><strong>Ejecutar las pruebas</strong></summary>

Desde la raíz del proyecto, usa el mismo entorno en el que instalaste las dependencias.

En Windows ejecuta lo siguiente.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

En macOS o Linux ejecuta este comando.

```bash
.venv/bin/python -m unittest discover -s tests -v
```

Las [pruebas](../../tests/test_app.py) comprueban las rutas, la documentación, el contenido de la cuadrícula y los límites de entrada.

</details>

<details>
<summary><strong>Probar la versión de GitHub Pages</strong></summary>

Desde la raíz, ejecuta `python -m http.server 8000 --bind 127.0.0.1` (o `python3` en macOS y Linux). Abre [http://127.0.0.1:8000](http://127.0.0.1:8000). En este caso Python sirve los archivos y el navegador genera los códigos con JavaScript.

En **Settings → Pages**, el proyecto usa **Deploy from a branch**, rama **main**, carpeta **/ (root)**. Las páginas de entrada son `index.html` y `documentacion.html`. No hace falta compilar.

</details>
