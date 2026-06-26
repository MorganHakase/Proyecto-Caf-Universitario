// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // Obtener referencias a los elementos del DOM
    const form = document.getElementById('formSolicitud');
    const listaSolicitudes = document.getElementById('lista-solicitudes');
    
    // Escuchar el evento 'submit' del formulario
    form.addEventListener('submit', function(evento) {
        // Prevenir que la página se recargue al enviar el formulario
        evento.preventDefault();
        
        // Obtener los valores ingresados por el usuario
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const producto = document.getElementById('producto-interes').value;
        
        // Eliminar el mensaje de "Aún no hay solicitudes" si existe
        const mensajeVacio = document.querySelector('.mensaje-vacio');
        if (mensajeVacio) {
            mensajeVacio.remove();
        }
        
        // Crear un nuevo elemento div para mostrar la solicitud (Formato Card)
        const nuevaTarjeta = document.createElement('div');
        nuevaTarjeta.classList.add('solicitud-card');
        
        // Estructurar el contenido interno de la tarjeta con los datos
        nuevaTarjeta.innerHTML = `
            <h4>${nombre}</h4>
            <p><strong>Producto de interés:</strong> ${producto}</p>
            <p><strong>Correo:</strong> ${email}</p>
        `;
        
        // Agregar la nueva tarjeta al contenedor de la lista en el HTML
        listaSolicitudes.appendChild(nuevaTarjeta);
        
        // Limpiar los campos del formulario para un nuevo ingreso
        form.reset();
        });
});