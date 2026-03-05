// Selección de elementos
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// Leer contenido
idInterno.textContent = nota.dataset.id;

console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);


// Cambiar título
btnCambiarTitulo.addEventListener("click", () => {

    titulo.textContent = "Panel de Noticias 2 (Actualizado)";

});


// Alternar destacado
btnToggleDestacado.addEventListener("click", () => {

    nota.classList.toggle("destacada");

});


// Cambiar imagen
btnCambiarImagen.addEventListener("click", () => {

    const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";

    imgNota.setAttribute("src", nueva);

    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";

});



// --------------------
// Parte B
// --------------------

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

function crearItem(titulo, tag) {

    const li = document.createElement("li");

    li.className = "item";

    li.innerHTML = `
<div>
<strong class="item__title"></strong>

<div class="item__meta">
<span class="pill"></span>
<span class="muted"></span>
</div>
</div>

<div class="actions">
<button data-action="toggle">Destacar</button>
<button data-action="delete">Eliminar</button>
</div>
`;

    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;

    li.querySelector(".muted").textContent =
        `Creado: ${new Date().toLocaleString()}`;

    return li;

}



// Agregar noticia
formAdd.addEventListener("submit", (e) => {

    e.preventDefault();

    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const item = crearItem(tituloVal, tagVal);

    lista.prepend(item);

    formAdd.reset();

    inpTitulo.focus();

});



// Delegación de eventos
lista.addEventListener("click", (e) => {

    const btn = e.target.closest("button");

    if (!btn) return;

    const li = e.target.closest(".item");

    const action = btn.dataset.action;

    if (action === "delete") {

        li.remove();

    }

    if (action === "toggle") {

        li.classList.toggle("destacada");

    }

});