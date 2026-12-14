import { useUsers } from '../api/useUsers';
import Status from '../components/Status';
import UserCard from '../components/UserCard';

export default function Users() {
  const { users, loading, error } = useUsers();

  return (
    <section>
      <h1>Usuarios</h1>
      <Status loading={loading} error={error} empty={!users.length} emptyText="No hay usuarios disponibles.">
        <div className="grid">
          {users.map((user) => <UserCard key={user.id} user={user} />)}
        </div>
      </Status>
    </section>
  );
}
