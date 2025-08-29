let layoutEnFilas = false;
let colorDescripcionCambiado = false;


function cambiarLayoutContenido() {
    const seccionesContenido = document.getElementById('secciones-contenido');

    if (!layoutEnFilas) {
        seccionesContenido.classList.add('filas');
        layoutEnFilas = true;
    } else {
        seccionesContenido.classList.remove('filas');
        layoutEnFilas = false;
    }
}

function cambiarTitulo() {
    const nuevoTitulo = document.getElementById('nuevo-titulo').value;
    const titulo = document.getElementById('titulo-principal');

    if (nuevoTitulo.trim() !== '') {
        titulo.textContent = nuevoTitulo;
        document.title = nuevoTitulo;
        document.getElementById('nuevo-titulo').value = '';
    }
}

function cambiarColorDescripcion() {
    const tituloDescripcion = document.getElementById('titulo-descripcion');
    const textoDescripcion = document.querySelectorAll('#texto-descripcion p');

    if (!colorDescripcionCambiado) {
        tituloDescripcion.style.color = '#1c7dd3ff';
        tituloDescripcion.style.borderLeftColor = '#1c7dd3ff';
        textoDescripcion.forEach(p => p.style.color = '#1c7dd3ff');

        colorDescripcionCambiado = true;
    } else {
        tituloDescripcion.style.color = '#000000';
        tituloDescripcion.style.borderLeftColor = '#000000';
        textoDescripcion.forEach(p => p.style.color = '#000000ff');
        colorDescripcionCambiado = false;
    }
}


function agregarImagen() {
    const urlImagen = document.getElementById('url-imagen').value;
    const contenedorImagen = document.getElementById('contenedor-imagen-dinamica');

    if (urlImagen.trim() !== '') {
        contenedorImagen.innerHTML = `
            <div class="contenedor-imagen">
                <img src="${urlImagen}" alt="Imagen del libro" class="imagen-libro" 
                     onerror="this.src='https://via.placeholder.com/200x250/cccccc/666666?text=Imagen+no+encontrada'">
            </div>
        `;
        document.getElementById('url-imagen').value = '';
    } else {
        contenedorImagen.innerHTML = `
            <div class="contenedor-imagen">
                <img src="https://via.placeholder.com/200x250/3498db/ffffff?text=HTML+CSS+Libro" 
                     alt="Imagen del libro" class="imagen-libro">
            </div>
        `;
    }
}