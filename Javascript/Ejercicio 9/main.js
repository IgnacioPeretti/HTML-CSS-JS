

async function obtenerPersonajes() {
    const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
    const datos = await respuesta.json();
    return datos;
}

async function mostrarPersonajes(cantidad) {
    try {
        const datos = await obtenerPersonajes();
        const personajes = datos.results;
        const primeros = personajes.slice(0, cantidad);

        for (let i = 0; i < primeros.length; i++) {
            console.log("Nombre: " + primeros[i].name);
            console.log("Ocupación: " + primeros[i].occupation);
            console.log("Imagen: https://thesimpsonsapi.com" + primeros[i].portrait_path);
            console.log("---");
        }
    } catch (error) {
        console.log("Error al obtener los personajes de Los Simpsons.");
    }
}

mostrarPersonajes(5);