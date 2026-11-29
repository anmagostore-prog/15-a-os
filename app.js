// =====================================================
// app.js - CONTROL DE MÚSICA (AUDIO LOCAL) - CORREGIDO
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    const musicaBtn = document.getElementById('musica-btn');
    const audio = document.getElementById('audio-fondo');

    // Verificar que los elementos existen
    if (!musicaBtn || !audio) {
        console.error('❌ Botón o audio no encontrado');
        return;
    }

    // Ajustes del audio
    audio.volume = 0.5; // Volumen al 50% (ajústalo a tu gusto)
    audio.loop = true;   // Que se repita

    // Evento del botón
    musicaBtn.addEventListener('click', function() {
        console.log('🔄 Click en botón de música');

        if (audio.paused) {
            audio.play()
                .then(() => {
                    musicaBtn.innerHTML = '🔇 Desactivar Música';
                    musicaBtn.classList.add('activo');
                    console.log('✅ Música activada');
                })
                .catch(error => {
                    console.error('❌ Error al reproducir audio:', error);
                    alert('No se pudo reproducir el audio. Verifica que el archivo exista.');
                });
        } else {
            audio.pause();
            musicaBtn.innerHTML = '🎵 Activar Música';
            musicaBtn.classList.remove('activo');
            console.log('🔇 Música desactivada');
        }
    });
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
    const fechaEvento = new Date('2027-02-27T20:00:00'); // Ajustada a la fecha de tu HTML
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
console.log('🎵 Para activar la música, haz clic en el botón flotante.');
