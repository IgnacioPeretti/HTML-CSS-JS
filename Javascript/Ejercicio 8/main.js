

function mostrarMensaje(nombre, callback) {
    console.log("Preparando el mensaje...");

    setTimeout(function () {
        console.log("Hola, " + nombre + "!");
        callback();
    }, 2000);
}


function avisar() {
    console.log("Mensaje mostrado correctamente");
}

mostrarMensaje("Ignacio", avisar);
