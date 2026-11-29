// =====================================================
// app.js - AUDIO CON DESBLOQUEO PARA MÓVIL Y PC
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('audio-fondo');

    if (!audio) {
        console.error('❌ Elemento de audio no encontrado');
        return;
    }

    // Ajustes
    audio.volume = 0.5; // Volumen al 50%
    audio.loop = true;  // Repetir siempre

    let musicaIniciada = false;

    // Función de desbloqueo: reproducir silenciosamente para obtener permiso
    function desbloquearAudio() {
        if (musicaIniciada) return;

        // 1. Silenciar y reproducir para obtener "permiso de reproducción"
        audio.muted = true;
        audio.play()
            .then(() => {
                // 2. Desbloqueo exitoso: pausar, restaurar sonido y reiniciar
                audio.pause();
                audio.muted = false;
                audio.currentTime = 0;

                // 3. Reproducción oficial con sonido
                return audio.play();
            })
            .then(() => {
                musicaIniciada = true;
                console.log('✅ Música iniciada correctamente');
                limpiarListeners();
            })
            .catch(err => {
                console.error('❌ Error al reproducir audio:', err);
                audio.muted = false; // Restaurar por si acaso
            });
    }

    function limpiarListeners() {
        document.removeEventListener('touchstart', desbloquearAudio);
        document.removeEventListener('click', desbloquearAudio);
        document.removeEventListener('keydown', desbloquearAudio);
    }

    // Escuchar interacciones válidas (touchstart en móvil, click en PC, keydown teclado)
    document.addEventListener('touchstart', desbloquearAudio);
    document.addEventListener('click', desbloquearAudio);
    document.addEventListener('keydown', desbloquearAudio);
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
console.log('🎵 La música se activará con el primer toque o clic.');
