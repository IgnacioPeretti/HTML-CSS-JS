const lista = document.getElementById("lista-frutas");
const log = document.getElementById("log");

// Función para escribir en el log


function escribir(texto) {
    console.log(texto);
    log.innerHTML += "<p>" + texto + "</p>";



function mostrarHijos() {
    escribir("--- Hijos de la lista ---");
    console.log(lista.children);
    console.log(lista.childNodes);
    escribir(".children tiene " + lista.children.length + " elementos");
    escribir(".childNodes tiene " + lista.childNodes.length + " nodos");
}



function mostrarPadre() {
    escribir("--- Padre de fruta-2 ---");
    const fruta2 = document.getElementById("fruta-2");
    escribir("parentElement: " + fruta2.parentElement.id);
    escribir("parentNode: " + fruta2.parentNode.id);
}



function mostrarPrimerYUltimo() {
    escribir("--- Primero y último ---");
    escribir("firstElementChild: " + lista.firstElementChild.textContent);
    escribir("lastElementChild: " + lista.lastElementChild.textContent);
    escribir("firstChild: " + lista.firstChild.nodeName);
    escribir("lastChild: " + lista.lastChild.nodeName);
}



function mostrarHermanos() {
    escribir("--- Hermanos de fruta-3 ---");
    const fruta3 = document.getElementById("fruta-3");
    escribir("previousElementSibling: " + fruta3.previousElementSibling.textContent);
    escribir("nextElementSibling: " + fruta3.nextElementSibling.textContent);
    escribir("previousSibling: " + fruta3.previousSibling.nodeName);
    escribir("nextSibling: " + fruta3.nextSibling.nodeName);
}



// Enlazamos los botones con las funciones correspondientes

document.getElementById("btn-children").addEventListener("click", mostrarHijos);
document.getElementById("btn-parent").addEventListener("click", mostrarPadre);
document.getElementById("btn-first-last").addEventListener("click", mostrarPrimerYUltimo);
document.getElementById("btn-siblings").addEventListener("click", mostrarHermanos);