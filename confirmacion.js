// =====================================================
// confirmacion.js - Confirmación de asistencia (D1 + Worker)
// =====================================================

// 👇 CAMBIA ESTA URL cuando tengas tu Worker desplegado
const WORKER_URL = 'https://confirmacion-15-mariana.anmagostore.workers.dev';

// -----------------------------------------------------
// Utilidades
// -----------------------------------------------------
const $ = (id) => document.getElementById(id);

function mostrarEstado(estado) {
    ['cargando', 'error', 'ya-confirmado', 'pendiente', 'gracias'].forEach((e) => {
        const el = $('estado-' + e);
        if (el) el.style.display = (e === estado) ? 'block' : 'none';
    });
}

function mostrarMensaje(tipo, texto) {
    const cont = $('mensajes');
    if (!cont) return;
    const colores = {
        error: 'background:#FEE2E2;border:2px solid #EF4444;color:#991B1B;',
        exito: 'background:#D1FAE5;border:2px solid #10B981;color:#065F46;',
        info:  'background:#DBEAFE;border:2px solid #3B82F6;color:#1E3A8A;',
    };
    cont.innerHTML = `<div style="padding:14px;border-radius:10px;margin:10px 0;${colores[tipo] || colores.info}">${texto}</div>`;
}

// -----------------------------------------------------
// 1. Leer el código de la URL
// -----------------------------------------------------
function obtenerCodigo() {
    const params = new URLSearchParams(window.location.search);
    return (params.get('codigo') || '').trim();
}

// -----------------------------------------------------
// 2. Consultar al Worker los datos del invitado
// -----------------------------------------------------
async function cargarInvitado(codigo) {
    const res = await fetch(`${WORKER_URL}/invitado?codigo=${encodeURIComponent(codigo)}`);
    if (!res.ok) throw new Error('Código no encontrado');
    return await res.json();
}

// -----------------------------------------------------
// 3. Renderizar según el estado del invitado
// -----------------------------------------------------
function renderizarInvitado(inv) {
    // Si ya confirmó (1 = sí, 2 = no)
    if (inv.confirmacion === 1 || inv.confirmacion === 2) {
        const texto = inv.confirmacion === 1
            ? `✅ <strong>${inv.nombre_invitado}</strong>, ya confirmaste tu asistencia. ¡Te esperamos! 💜`
            : `💌 <strong>${inv.nombre_invitado}</strong>, ya registramos que no podrás acompañarnos. ¡Gracias por avisar! 🌸`;
        $('mensaje-ya-confirmado').innerHTML = texto;
        mostrarEstado('ya-confirmado');
        return;
    }

    // Pendiente: mostrar saludo personalizado
    const tipo = (inv.tipo_acompanante || '').trim();
    const saludo = tipo
        ? `🌸 ¡Hola, <strong>${inv.nombre_invitado}</strong>! En los 15 años de Mariana te esperamos junto a tu <strong>${tipo}</strong>.`
        : `🌸 ¡Hola, <strong>${inv.nombre_invitado}</strong>! En los 15 años de Mariana te esperamos.`;

    $('saludo-invitado').innerHTML = saludo;

    // Guardar código para usarlo en los botones
    window.__codigoActual = inv.id;

    mostrarEstado('pendiente');
}

// -----------------------------------------------------
// 4. Enviar la confirmación al Worker
// -----------------------------------------------------
async function enviarConfirmacion(respuesta) {
    const codigo = window.__codigoActual;
    if (!codigo) return;

    const btnSi = $('btn-si');
    const btnNo = $('btn-no');
    btnSi.disabled = true;
    btnNo.disabled = true;

    mostrarMensaje('info', '⏳ Guardando tu respuesta...');

    try {
        const res = await fetch(`${WORKER_URL}/confirmar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ codigo, respuesta }), // respuesta: 1 = sí, 2 = no
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al confirmar');

        // Mostrar pantalla de gracias
        const nombre = data.nombre_invitado || '';
        const texto = respuesta === 1
            ? `💜 ¡Gracias por confirmar, <strong>${nombre}</strong>!<br>Nos vemos en los 15 de Mariana. ✨`
            : `🌸 Gracias por avisarnos, <strong>${nombre}</strong>.<br>Te extrañaremos. 💌`;
        $('mensaje-gracias').innerHTML = texto;
        mostrarEstado('gracias');

    } catch (err) {
        console.error('❌ Error al confirmar:', err);
        mostrarMensaje('error', `❌ ${err.message}`);
        btnSi.disabled = false;
        btnNo.disabled = false;
    }
}

// -----------------------------------------------------
// 5. Inicialización
// -----------------------------------------------------
document.addEventListener('DOMContentLoaded', async () => {
    const codigo = obtenerCodigo();

    if (!codigo) {
        mostrarEstado('error');
        return;
    }

    try {
        const inv = await cargarInvitado(codigo);
        renderizarInvitado(inv);
    } catch (err) {
        console.error('❌ Error cargando invitado:', err);
        mostrarEstado('error');
        return;
    }

    // Botones
    $('btn-si').addEventListener('click', () => enviarConfirmacion(1));
    $('btn-no').addEventListener('click', () => enviarConfirmacion(2));
});
