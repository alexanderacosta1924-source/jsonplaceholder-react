export default function Status({ loading, error, empty, emptyText, children }) {
  if (loading) return <p className="notice">Cargando datos…</p>;
  if (error) return <p className="notice error" role="alert">{error}. Recarga la página.</p>;
  if (empty) return <p className="notice">{emptyText}</p>;
  return children;
}
