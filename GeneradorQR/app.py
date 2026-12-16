"""Servidor local de QRetro. Ejecuta python GeneradorQR/app.py."""

from pathlib import Path

import qrcode
from flask import Flask, jsonify, request, send_from_directory

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent
app = Flask(__name__, static_folder=ROOT / "assets", static_url_path="/assets")
app.config["MAX_CONTENT_LENGTH"] = 16_384


@app.get("/")
def inicio():
    return send_from_directory(ROOT, "index.html")


@app.get("/documentacion.html")
def documentacion():
    return send_from_directory(ROOT, "documentacion.html")


@app.get("/assets/encoder.js")
def motor_local():
    # La interfaz es la misma que en Pages. Aquí el cálculo se hace en Python.
    return send_from_directory(BASE, "encoder.js")


@app.post("/qr")
def generar_qr():
    datos = request.form.get("datos", "")
    if not datos.strip() or len(datos.encode("utf-8")) > 2300:
        return jsonify(error="Escribe entre 1 y 2300 bytes de texto."), 400

    # La interfaz añade el margen blanco al dibujar el PNG o el SVG.
    qr = qrcode.QRCode(border=0, error_correction=qrcode.constants.ERROR_CORRECT_M)
    qr.add_data(datos, optimize=0)
    qr.make(fit=True)
    return jsonify(qr.get_matrix())


if __name__ == "__main__":
    app.run()
