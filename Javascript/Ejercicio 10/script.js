// Paso 1: agarrar los elementos del HTML

const boton = document.getElementById("boton");
const contenedor = document.getElementById("contenedor");

// Paso 2: obtener los personajes desde la API

async function obtenerPersonajes() {
    const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
    const datos = await respuesta.json();
    return datos;
}

// Paso 3: mostrar los personajes en pantalla

async function mostrarPersonajes() {
    contenedor.innerHTML = "<p>Cargando personajes...</p>";

    try {
        const datos = await obtenerPersonajes();
        const personajes = datos.results;
        const primeros = personajes.slice(0, 12);

        contenedor.innerHTML = "";

        for (let i = 0; i < primeros.length; i++) {
            const tarjeta = document.createElement("div");
            tarjeta.className = "personaje";

            tarjeta.innerHTML =
                "<img src='https://cdn.thesimpsonsapi.com/500" + primeros[i].portrait_path + "'>" +
                "<p class='nombre'>" + primeros[i].name + "</p>" +
                "<p class='ocupacion'>" + primeros[i].occupation + "</p>";

            contenedor.appendChild(tarjeta);
        }
    } catch (error) {
        contenedor.innerHTML = "<p>Error al obtener los personajes de Los Simpsons.</p>";
    }
}

// Paso 4: conectar el botón

boton.addEventListener("click", mostrarPersonajes);