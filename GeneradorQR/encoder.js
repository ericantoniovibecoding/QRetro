export const privacy = "El QR se genera en tu servidor local de Python. No se guarda ningún historial.";

export async function encode(text) {
  const response = await fetch("./qr", {
    method: "POST",
    body: new URLSearchParams({ datos: text }),
  });
  if (!response.ok) throw new Error("No se pudo generar el QR en Python.");
  return response.json();
}
