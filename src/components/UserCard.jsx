import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <article className="card">
      <h2>{user.name}</h2>
      <p><a href={`mailto:${user.email}`}>{user.email}</a></p>
      <p className="muted">{user.company.name}</p>
      <Link className="button" to={`/usuarios/${user.id}`}>Ver publicaciones</Link>
    </article>
  );
}
