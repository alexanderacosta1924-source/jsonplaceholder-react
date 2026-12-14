import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <h1>Las personas y sus publicaciones, en un solo lugar</h1>
      <p>Consulta usuarios y administra publicaciones con datos de JSONPlaceholder.</p>
      <div className="actions">
        <Link className="button" to="/usuarios">Ver usuarios</Link>
        <Link className="button secondary" to="/publicaciones">Ver publicaciones</Link>
      </div>
    </section>
  );
}
