from flask import Flask, render_template, request
import qrcode

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def inicio():
    if request.method == "POST":
        datos = request.form["datos"]
        img = qrcode.make(datos)
        img.save("static/qr.png")

    return render_template("index.html")

app.run(debug=True)
