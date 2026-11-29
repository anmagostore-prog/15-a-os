// =====================================================
// app.js - AUDIO, SCROLL, ANIMACIONES Y LÓGICA DE INVITADOS
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // =====================================================
    // 1. CONTROL DE MÚSICA (DESBLOQUEO MÓVIL Y PC)
    // =====================================================
    const audio = document.getElementById('audio-fondo');

    if (audio) {
        audio.volume = 0.5; // Volumen al 50%
        audio.loop = true;  // Repetir siempre

        let musicaIniciada = false;

        function desbloquearAudio() {
            if (musicaIniciada) return;

            // Silenciar y reproducir para obtener "permiso"
            audio.muted = true;
            audio.play()
                .then(() => {
                    // Desbloqueo exitoso: pausar, restaurar sonido y reiniciar
                    audio.pause();
                    audio.muted = false;
                    audio.currentTime = 0;
                    return audio.play();
                })
                .then(() => {
                    musicaIniciada = true;
                    console.log('✅ Música iniciada correctamente');
                    limpiarListeners();
                })
                .catch(err => {
                    console.error('❌ Error al reproducir audio:', err);
                    audio.muted = false;
                });
        }

        function limpiarListeners() {
            document.removeEventListener('touchstart', desbloquearAudio);
            document.removeEventListener('click', desbloquearAudio);
            document.removeEventListener('keydown', desbloquearAudio);
        }

        // Escuchar interacciones válidas
        document.addEventListener('touchstart', desbloquearAudio);
        document.addEventListener('click', desbloquearAudio);
        document.addEventListener('keydown', desbloquearAudio);
    }

    // =====================================================
    // 2. LÓGICA DEL BOTÓN FLOTANTE DE CONFIRMACIÓN
    // =====================================================
    const btnConfirmar = document.getElementById('btn-confirmar');
    const urlParams = new URLSearchParams(window.location.search);
    const codigoInvitado = urlParams.get('codigo');

    if (btnConfirmar) {
        if (codigoInvitado) {
            // Si el link trae el código, el botón lleva a la confirmación con ese código
            btnConfirmar.href = `confirmacion.html?codigo=${codigoInvitado}`;
            console.log('🎯 Código detectado en la URL:', codigoInvitado);
        } else {
            // Si no hay código, lo manda a WhatsApp para pedir su link
            btnConfirmar.href = 'https://wa.me/573006498710?text=Hola%2C%20quiero%20confirmar%20mi%20asistencia%20a%20los%2015%20a%C3%B1os%20de%20Mariana';
            btnConfirmar.target = '_blank';
        }
    }
});

// =====================================================
// 3. EFECTO DE SCROLL SUAVE EN LOS ENLACES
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
// 4. CONTADOR DE DÍAS PARA EL EVENTO
// =====================================================
function calcularDias() {
    const fechaEvento = new Date('2027-02-27T19:00:00'); // Ajustado a las 7:00 PM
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
// 5. ANIMACIONES ADICIONALES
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
// 6. MANEJO DE ERRORES GENERAL
// =====================================================
window.addEventListener('error', function(e) {
    console.error('❌ Error no manejado:', e.message);
});

console.log('🎀 ¡Bienvenido al sitio de los 15 años de Mariana!');
console.log('🎵 La música se activará con el primer toque o clic.');
