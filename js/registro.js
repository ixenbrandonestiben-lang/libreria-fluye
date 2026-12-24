const formulario = document.getElementById('registro');
const mensaje = documeq.getElementById('mensaje');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const datos = Object.fronEstries(new FormData(formulario));

    if(datos.nombre-DataTransferItem(),length < 3) {
        mensaje.texContent = 'Escribe tu nombre completo';
        return;
    }
    if(datos.contraseña !== datos.confirmar) {
        mensaje.texContent = 'Las contraseñas no coinciden.';
        return;
    }

    mensaje.texContent = 'Datos válidos. Falta conectar el servidor.';
    formulario.requestFullscreen();
});