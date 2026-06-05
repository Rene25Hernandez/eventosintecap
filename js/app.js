// Función mejorada: modal con detalles más completos
function verDetalle(evento) {
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('modal-titulo');
    const descripcion = document.getElementById('modal-descripcion');
    
    // Información extendida para cada evento
    const detalles = {
        'Desarrollo Web': {
            titulo: 'Seminario de Desarrollo Web',
            texto: '📅 Fecha: 15 de mayo de 2026<br>⏰ Hora: 10:00 AM - 1:00 PM<br>📍 Modalidad: Online (Zoom)<br><br>🌐 Contenido: HTML5, CSS3, JavaScript, Git y buenas prácticas. Incluye certificado digital.'
        },
        'Fundamentos HTML5': {
            titulo: 'Taller de HTML5',
            texto: '📅 Fecha: 22 de mayo de 2026<br>⏰ Hora: 3:00 PM - 6:00 PM<br>📍 Ubicación: INTECAP Centro<br><br>📖 Aprende semántica, accesibilidad, formularios nuevos y APIs como geolocalización y almacenamiento local.'
        },
        'Fundamentos CSS3': {
            titulo: 'Taller de CSS3',
            texto: '📅 Fecha: 29 de mayo de 2026<br>⏰ Hora: 9:00 AM - 12:00 PM<br>📍 Modalidad: Online<br><br>🎨 Flexbox, Grid, animaciones, variables CSS y diseño responsive. Proyecto práctico incluido.'
        },
        'Fundamentos de los Frameworks': {
            titulo: 'Seminario de Frameworks',
            texto: '📅 Fecha: 5 de junio de 2026<br>⏰ Hora: 11:00 AM - 2:00 PM<br>📍 Ubicación: INTECAP Zona 10<br><br>⚛️ Introducción a React, Angular y Vue. Comparativa, arquitectura y tendencias actuales.'
        }
    };
    
    const info = detalles[evento] || {
        titulo: evento,
        texto: 'Información no disponible en este momento. Por favor contacta con la organización.'
    };
    
    titulo.innerText = info.titulo;
    descripcion.innerHTML = info.texto;
    
    modal.style.display = 'flex';
    
    // Configurar botón de inscripción dentro del modal
    const btnInscribir = document.getElementById('modal-inscribir');
    btnInscribir.onclick = () => {
        alert(`✅ ¡Inscripción exitosa para "${info.titulo}"!\n\nTe enviaremos los detalles al correo registrado.`);
        modal.style.display = 'none';
    };
}

// Cerrar modal al hacer clic en la X
document.querySelector('.cerrar').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Asignar evento a todos los botones "Ver más" (para evitar usar onclick en HTML)
// pero como ya se usa data-evento, lo hacemos dinámico:
document.querySelectorAll('.btn-detalle').forEach(btn => {
    btn.addEventListener('click', () => {
        const evento = btn.getAttribute('data-evento');
        verDetalle(evento);
    });
});