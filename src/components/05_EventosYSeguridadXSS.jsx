import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// ----------------------------------------------------------------------------
// 1. EVENTOS:
//    - En HTML: onclick="saludar()" (cadena de texto).
//    - En JSX:  onClick={saludar}   (referencia a función en camelCase).
//    - Si necesita argumentos: onClick={() => saludar('DAM2')}.
//      ¡ERROR TÍPICO!: escribir onClick={saludar('DAM2')} ejecuta la función
//      inmediatamente al renderizar, no al hacer clic.
// 2. PREVENCIÓN DE XSS (Cross-Site Scripting):
//    - JSX escapa automáticamente cualquier cadena insertada dentro de { }.
//    - Si un atacante introduce `<script>` o `<img onerror=...>`, React lo
//      pinta como texto plano seguro sin ejecutar código JavaScript.
// ============================================================================

const PAYLOADS_XSS = [
  { etiqueta: 'Cargar payload XSS de prueba (<script>)', vector: "<script>alert('XSS Script')</script>" },
  { etiqueta: 'Cargar payload XSS de prueba (<img onerror>)', vector: "<img src='x' onerror=\"alert('XSS Imagen')\" />" },
  { etiqueta: 'Cargar payload XSS de prueba (<svg onload>)', vector: "<svg onload=\"alert('XSS SVG')\"><a href=\"javascript:alert(1)\">Clic</a></svg>" }
];

export default function EventosYSeguridadXSS() {
  const [historialEventos, setHistorialEventos] = useState([]);
  const [entradaUsuario, setEntradaUsuario] = useState(
    "<img src=x onerror=\"alert('Ataque XSS')\" /> <script>alert('Hack')</script>"
  );

  const registrarEvento = (descripcion) => {
    const nuevo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      descripcion,
      hora: new Date().toLocaleTimeString()
    };
    setHistorialEventos((prev) => [nuevo, ...prev].slice(0, 5));
  };

  // Manejador sin parámetros (se pasa como referencia: onClick={manejarClickSimple})
  const manejarClickSimple = () => {
    registrarEvento('Clic simple registrado con onClick={fn}');
  };

  // Manejador con parámetros (requiere función flecha: onClick={() => manejarConParametro(...)})
  const manejarConParametro = (accion) => {
    registrarEvento(`Acción ejecutada con parámetro: "${accion}"`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Auditoría de Eventos (últimos 5)</h3>
          <div className="btn-row">
            {/* Referencia directa a la función */}
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            {/* Función flecha para pasar argumentos sin ejecutar en el render */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setHistorialEventos([])}
            >
              Limpiar historial
            </button>
          </div>

          {historialEventos.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginTop: '0.75rem' }}>
              Sin eventos registrados todavía.
            </p>
          ) : (
            <ul className="list">
              {historialEventos.map((ev) => (
                <li key={ev.id} className="list-item" style={{ fontSize: '0.86rem' }}>
                  <span>{ev.descripcion}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{ev.hora}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />
          <div className="btn-row">
            {PAYLOADS_XSS.map((item) => (
              <button
                key={item.etiqueta}
                type="button"
                className="btn btn-secondary"
                onClick={() => setEntradaUsuario(item.vector)}
              >
                {item.etiqueta}
              </button>
            ))}
          </div>
          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all'
            }}
          >
            {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
            Salida renderizada segura: {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
