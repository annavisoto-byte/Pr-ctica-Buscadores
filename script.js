document.addEventListener("DOMContentLoaded" , () => {
const buscador = document.getElementById("buscador");
const boton = document.getElementById("btnBuscar");
const resultados = document.getElementById("resultados"); 

const paginas = ["index.html", "pagina1.html", "pagina2.html" , "página3.html"];

boton.addEventListener("click", async () => {
    const palabra = buscador.value.toLowerCase();
    resultados.innerHTML = "";

if (palabra.length === 0) {
    resultados.innerHTML = "<li>Por favor, ingresa una palabra para buscar.</li>";
    return;
}

let encontrado = false;

for (let pagina of paginas) {
    try {
        const respuesta = await fetch(pagina);
        const texto = await respuesta.text();

        if (texto.toLowerCase().includes(palabra)) {
            const li = document.createElement("li");
            li.innerHTML = `La palabra <b>${palabra}</b> se encontró en <a href="${pagina}">${pagina}</a>`;
            resultados.appendChild(li);
            encontrado = true;
        }
    } catch (error) {
        console.error("Error al cargar la página:", pagina, error);
    }
}

if (!encontrado) {
    resultados.innerHTML = "<p>No se encontró la palabra en ninguna página.</p>";
}
 });
});