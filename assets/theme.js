// Pasa solo el tema a la otra página. No hace falta almacenar las preferencias.
const themeButtons = document.querySelectorAll(".theme");

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  for (const button of themeButtons) {
    button.textContent = dark ? "Modo claro" : "Modo oscuro";
    button.hidden = false;
  }
  for (const link of document.querySelectorAll("[data-theme-link]")) {
    const path = link.getAttribute("href").split("?")[0];
    link.setAttribute("href", dark ? path + "?tema=oscuro" : path);
  }
}

setTheme(new URLSearchParams(location.search).get("tema") === "oscuro");
for (const button of themeButtons) {
  button.onclick = () => setTheme(document.documentElement.dataset.theme !== "dark");
}
