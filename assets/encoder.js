// GitHub Pages sirve archivos estáticos. El texto se procesa en el navegador.
import { qrcodegen } from "./vendor/qrcodegen.js";

export const privacy = "El QR se genera en tu navegador. No se guarda ningún historial.";

export function encode(text) {
  const { QrCode } = qrcodegen;
  const qr = QrCode.encodeText(text, QrCode.Ecc.MEDIUM);
  return Array.from({ length: qr.size }, (_, y) =>
    Array.from({ length: qr.size }, (_, x) => qr.getModule(x, y))
  );
}
