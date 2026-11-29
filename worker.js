// =====================================================
// worker.js - API de confirmación para los 15 de Mariana
// =====================================================

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS: permite que GitHub Pages llame al Worker
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // ---------------------------------------------
      // GET /invitado?codigo=XXXX
      // Devuelve los datos del invitado
      // ---------------------------------------------
      if (request.method === 'GET' && path === '/invitado') {
        const codigo = (url.searchParams.get('codigo') || '').trim();

        if (!codigo) {
          return json({ error: 'Código requerido' }, 400, corsHeaders);
        }

        const invitado = await env.DB
          .prepare('SELECT id, nombre_invitado, categoria, confirmacion, tipo_acompanante FROM invitados WHERE id = ?')
          .bind(codigo)
          .first();

        if (!invitado) {
          return json({ error: 'Código no encontrado' }, 404, corsHeaders);
        }

        return json(invitado, 200, corsHeaders);
      }

      // ---------------------------------------------
      // POST /confirmar
      // Body: { codigo: "XXXX", respuesta: 1 | 2 }
      // 1 = sí asistiré, 2 = no podré asistir
      // ---------------------------------------------
      if (request.method === 'POST' && path === '/confirmar') {
        const body = await request.json();
        const codigo = (body.codigo || '').trim();
        const respuesta = parseInt(body.respuesta, 10);

        if (!codigo) {
          return json({ error: 'Código requerido' }, 400, corsHeaders);
        }

        if (![1, 2].includes(respuesta)) {
          return json({ error: 'Respuesta inválida (debe ser 1 o 2)' }, 400, corsHeaders);
        }

        // Verificar que existe y no haya confirmado antes
        const invitado = await env.DB
          .prepare('SELECT id, nombre_invitado, confirmacion FROM invitados WHERE id = ?')
          .bind(codigo)
          .first();

        if (!invitado) {
          return json({ error: 'Código no encontrado' }, 404, corsHeaders);
        }

        if (invitado.confirmacion === 1 || invitado.confirmacion === 2) {
          return json({
            error: 'Ya habías confirmado anteriormente',
            nombre_invitado: invitado.nombre_invitado,
            confirmacion: invitado.confirmacion,
          }, 400, corsHeaders);
        }

        // Actualizar: solo si sigue en 0 (pendiente)
        const result = await env.DB
          .prepare('UPDATE invitados SET confirmacion = ? WHERE id = ? AND confirmacion = 0')
          .bind(respuesta, codigo)
          .run();

        if (result.meta.changes === 0) {
          return json({ error: 'No se pudo actualizar (quizá ya confirmó)' }, 400, corsHeaders);
        }

        return json({
          ok: true,
          nombre_invitado: invitado.nombre_invitado,
          confirmacion: respuesta,
        }, 200, corsHeaders);
      }

      // Ruta no encontrada
      return json({ error: 'Ruta no encontrada' }, 404, corsHeaders);

    } catch (err) {
      console.error('❌ Error en Worker:', err);
      return json({ error: 'Error interno del servidor' }, 500, corsHeaders);
    }
  },
};

// Helper para respuestas JSON con CORS
function json(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}
