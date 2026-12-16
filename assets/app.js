import { encode, privacy } from "./encoder.js";

const $ = id => document.getElementById(id);
const input = $("content");
const canvas = $("qr");
const colors = {
  Negro: "#000000",
  Azul: "#123e85",
  Verde: "#075640",
  Morado: "#572489",
  Granate: "#881d31",
};
let matrix;
let ink = colors.Negro;
let format = "PNG";

$("privacy").textContent = privacy;

function validate() {
  const tooLong = new TextEncoder().encode(input.value).length > 2300;
  $("message").textContent = tooLong ? "Acorta el contenido. El máximo es de 2300 bytes en UTF-8." : "";
  $("generate").disabled = tooLong || !input.value.trim();
  $("example").textContent = input.value ? "Borrar texto" : "Probar ejemplo";
  return !$("generate").disabled;
}

input.addEventListener("input", validate);
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    $("composer").requestSubmit();
  }
});
$("paste").onclick = async () => {
  try {
    input.value = await navigator.clipboard.readText();
    validate();
  } catch {
    $("message").textContent = "Pega el texto directamente en el cuadro con Ctrl + V o el menú de tu dispositivo.";
  }
  input.focus();
};
$("example").onclick = () => {
  input.value = input.value ? "" : "https://github.com/ericantoniovibecoding/QRetro";
  validate();
  input.focus();
};
$("help").onclick = () => $("guide").showModal();

const themes = document.querySelectorAll(".theme");
for (const button of themes) {
  button.onclick = () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    for (const toggle of themes) toggle.textContent = dark ? "Modo claro" : "Modo oscuro";
  };
}

$("composer").onsubmit = async event => {
  event.preventDefault();
  if (input.readOnly || !validate()) return;
  input.readOnly = true;
  for (const id of ["generate", "paste", "example"]) $(id).disabled = true;
  try {
    matrix = await encode(input.value);
    $("summary").textContent = input.value;
    draw();
    $("home").hidden = true;
    $("editor").hidden = false;
    $("heading").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } catch {
    $("message").textContent = "No se pudo generar el QR. Revisa el contenido y vuelve a intentarlo.";
  } finally {
    input.readOnly = false;
    for (const id of ["generate", "paste", "example"]) $(id).disabled = false;
  }
};

function showHome() {
  $("editor").hidden = true;
  $("home").hidden = false;
  validate();
  input.focus();
}

$("edit").onclick = $("back").onclick = showHome;
$("new").onclick = () => {
  matrix = null;
  input.value = "";
  $("summary").textContent = "";
  canvas.width = 0;
  resetStyle();
  showHome();
};

// Cada módulo oscuro es un cuadrado. Dejamos al menos cuatro módulos blancos por lado.
function forEachSquare(paint) {
  matrix.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) paint(x, y);
  }));
}

function layout(size) {
  const cell = Math.floor(size / (matrix.length + 8));
  const offset = Math.floor((size - matrix.length * cell) / 2);
  return { cell, offset };
}

function draw() {
  const size = Number($("size").value);
  const { cell, offset } = layout(size);
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = ink;
  forEachSquare((x, y) => ctx.fillRect(offset + x * cell, offset + y * cell, cell, cell));
  $("dimensions").textContent = `${size} × ${size} px · ${format}`;
  $("extension").textContent = format;
}

function svgFile() {
  let path = "";
  forEachSquare((x, y) => { path += `M${x} ${y}h1v1h-1z`; });
  const { cell, offset } = layout(canvas.width);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}" shape-rendering="crispEdges">
  <rect width="100%" height="100%" fill="white"/>
  <path transform="translate(${offset} ${offset}) scale(${cell})" fill="${ink}" d="${path}"/>
</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

function download(blob) {
  if (!blob) {
    $("dimensions").textContent = "Error al exportar. Prueba con un tamaño menor.";
    return;
  }
  const link = document.createElement("a");
  link.download = blob.type === "image/png" ? "QRetro.png" : "QRetro.svg";
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
$("download").onclick = () => {
  if (format === "SVG") download(svgFile());
  else canvas.toBlob(download, "image/png");
};

function select(button) {
  for (const item of button.parentElement.children) {
    item.setAttribute("aria-pressed", String(item === button));
  }
}

for (const [name, color] of Object.entries(colors)) {
  const button = document.createElement("button");
  button.title = name;
  button.setAttribute("aria-label", name);
  button.style.setProperty("--ink", color);
  button.onclick = () => {
    ink = color;
    select(button);
    draw();
  };
  $("palette").append(button);
}
for (const button of $("format").children) {
  button.onclick = () => {
    format = button.textContent;
    select(button);
    draw();
  };
}
$("size").onchange = draw;

function resetStyle() {
  ink = colors.Negro;
  format = "PNG";
  $("size").value = "1024";
  select($("palette").firstElementChild);
  select($("format").firstElementChild);
  if (matrix) draw();
}
$("reset").onclick = resetStyle;
resetStyle();
validate();
