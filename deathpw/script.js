
function mostrarSeccion(seccionId) {
    // 1. Esconder todo el contenido
    let contenidos = document.getElementsByClassName('tab-content');
    for (let i = 0; i < contenidos.length; i++) {
        contenidos[i].style.display = 'none';
    }

    // 2. Quitar el color "activo" de todos los botones
    let botones = document.getElementsByClassName('tab-button');
    for (let i = 0; i < botones.length; i++) {
        botones[i].classList.remove('active');
    }

    // 3. Mostrar la sección que queremos
    document.getElementById(seccionId).style.display = 'block';

    // 4. Poner el botón como activo (opcional: requiere lógica extra o pasar el evento)
    event.currentTarget.classList.add('active');
}