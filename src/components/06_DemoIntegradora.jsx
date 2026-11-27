import { useEffect, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

const STORAGE_KEY = 'm10_2_expedientes_dam2';

const cargarExpedientesIniciales = () => {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) return EXPEDIENTES_INICIALES;
    const parseado = JSON.parse(guardado);
    return Array.isArray(parseado) ? parseado : EXPEDIENTES_INICIALES;
  } catch {
    return EXPEDIENTES_INICIALES;
  }
};

export default function DemoIntegradora() {
  const [expedientes, setExpedientes] = useState(cargarExpedientesIniciales);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  const [seleccionado, setSeleccionado] = useState(null);

  useEffect(() => {
    // No crea la clave en localStorage si estamos en el estado inicial limpio
    if (expedientes === EXPEDIENTES_INICIALES && !localStorage.getItem(STORAGE_KEY)) {
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expedientes));
  }, [expedientes]);

  const restablecerDatosIniciales = () => {
    localStorage.removeItem(STORAGE_KEY);
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorForm, setErrorForm] = useState('');

  const altaExpediente = (e) => {
    e.preventDefault();
    const nombreLimpio = nuevoNombre.trim();
    const notaNum = Number(nuevaNota);

    if (!nombreLimpio) {
      setErrorForm('El nombre completo es obligatorio.');
      return;
    }
    if (nuevaNota === '' || Number.isNaN(notaNum) || notaNum < 0 || notaNum > 10) {
      setErrorForm('La nota debe ser un número entre 0 y 10.');
      return;
    }

    const modulosLista = [
      ...new Set(
        nuevosModulos
          .split(',')
          .map((m) => m.trim().toUpperCase())
          .filter(Boolean)
      )
    ];

    const nuevoExpediente = {
      id: Date.now(),
      nombre: nombreLimpio,
      nota: Number(notaNum.toFixed(2)),
      modulos: modulosLista
    };

    setExpedientes((prev) => [...prev, nuevoExpediente]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorForm('');
  };

  const termino = busqueda.trim().toLowerCase();
  const listaFiltrada = expedientes
    .filter((a) => (!soloAprobados || a.nota >= 5))
    .filter((a) => a.nombre.toLowerCase().includes(termino))
    .sort((a, b) => {
      if (orden === 'nota-asc') return a.nota - b.nota;
      if (orden === 'nombre-asc') return a.nombre.localeCompare(b.nombre, 'es');
      return b.nota - a.nota;
    });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <ResumenKPIs alumnos={listaFiltrada} />

        <form onSubmit={altaExpediente} className="box" style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginTop: 0 }}>Alta de nuevo expediente</h3>
          <div className="grid-2">
            <div>
              <label htmlFor="alta-nombre">Nombre completo *:</label>
              <input
                id="alta-nombre"
                type="text"
                className="input"
                placeholder="Ej.: Elena Martínez"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="alta-nota">Nota (0 - 10) *:</label>
              <input
                id="alta-nota"
                type="number"
                min="0"
                max="10"
                step="0.1"
                className="input"
                placeholder="Ej.: 7.5"
                value={nuevaNota}
                onChange={(e) => setNuevaNota(e.target.value)}
                required
              />
            </div>
          </div>
          <div style={{ marginTop: '0.75rem' }}>
            <label htmlFor="alta-modulos">Módulos (separados por comas):</label>
            <input
              id="alta-modulos"
              type="text"
              className="input"
              placeholder="Ej.: DI, PSP, AD"
              value={nuevosModulos}
              onChange={(e) => setNuevosModulos(e.target.value)}
            />
          </div>
          {errorForm && (
            <p role="alert" style={{ color: 'var(--red)', marginTop: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
              {errorForm}
            </p>
          )}
          <div className="btn-row">
            <button type="submit" className="btn">Añadir expediente</button>
          </div>
        </form>

        <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="text"
              className="input"
              placeholder="Ej.: Lucía, Marcos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="orden-expedientes">Ordenar expedientes por:</label>
            <select
              id="orden-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre-asc">Nombre (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={restablecerDatosIniciales}
          >
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {listaFiltrada.length === 0 ? (
          <div className="box box-warn">
            <p style={{ color: 'var(--text-soft)' }}>
              No se encontraron expedientes con esos criterios
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {listaFiltrada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
