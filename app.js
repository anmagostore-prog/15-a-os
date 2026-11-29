// =====================================================
// app.js - AUDIO CON PRIMER CLIC/SCROLL
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('audio-fondo');

    if (!audio) {
        console.error('❌ Elemento de audio no encontrado');
        return;
    }

    // Ajustes
    audio.volume = 0.5; // Volumen al 50% (ajústalo si quieres)
    audio.loop = true;  // Repetir siempre

    // Bandera para no activar dos veces
    let musicaIniciada = false;

    // Función que intenta reproducir el audio
    function iniciarMusica() {
        if (musicaIniciada) return;

        audio.play()
            .then(() => {
                musicaIniciada = true;
                console.log('✅ Música iniciada tras interacción del usuario');
                // Quitar los listeners una vez logrado
                document.removeEventListener('click', iniciarMusica);
                document.removeEventListener('touchstart', iniciarMusica);
                document.removeEventListener('keydown', iniciarMusica);
                window.removeEventListener('scroll', iniciarMusica);
            })
            .catch(error => {
                console.error('❌ No se pudo reproducir el audio:', error);
                // Si falla, dejamos los listeners para reintentar en el próximo gesto
            });
    }

    // Escuchar el primer gesto del usuario en cualquier parte de la página
    document.addEventListener('click', iniciarMusica);
    document.addEventListener('touchstart', iniciarMusica); // móviles
    document.addEventListener('keydown', iniciarMusica);   // teclado
    window.addEventListener('scroll', iniciarMusica);      // scroll
});

// =====================================================
// 2. EFECTO DE SCROLL SUAVE EN LOS ENLACES
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// =====================================================
// 3. CONTADOR DE DÍAS PARA EL EVENTO
// =====================================================
function calcularDias() {
    const fechaEvento = new Date('2027-02-27T20:00:00');
    const fechaActual = new Date();
    const diferencia = fechaEvento - fechaActual;

    if (diferencia > 0) {
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        console.log(`🎉 Faltan ${dias} días, ${horas} horas y ${minutos} minutos para los 15 años de Mariana`);
    } else {
        console.log('🎉 ¡Ya llegó el gran día!');
    }
}

calcularDias();

// =====================================================
// 4. ANIMACIONES ADICIONALES
// =====================================================
window.addEventListener('load', function() {
    const cards = document.querySelectorAll('.norma-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });
});

// =====================================================
// 5. MANEJO DE ERRORES GENERAL
// =====================================================
window.addEventListener('error', function(e) {
    console.error('❌ Error no manejado:', e.message);
});

console.log('🎀 ¡Bienvenido al sitio de los 15 años de Mariana!');
console.log('🎵 La música se activará con el primer clic o scroll.');
