export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;
  const sumaNotas = alumnos.reduce((acc, a) => acc + a.nota, 0);
  const aprobados = alumnos.filter((a) => a.nota >= 5).length;

  const notaMedia = total > 0 ? (sumaNotas / total).toFixed(2) : '0.00';
  const porcentajeAprobados = total > 0 ? `${((aprobados / total) * 100).toFixed(1)}%` : '0.0%';

  return (
    <div className="kpi-grid" aria-label="Resumen de indicadores">
      <div className="kpi-card">
        <span className="kpi-label">Total de alumnos</span>
        <strong className="kpi-value">{total}</strong>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Nota media del grupo</span>
        <strong className="kpi-value">{notaMedia}</strong>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Porcentaje de aprobados</span>
        <strong className="kpi-value" style={{ color: 'var(--green)' }}>{porcentajeAprobados}</strong>
      </div>
    </div>
  );
}
