import { useState } from 'react';
import { useUsers } from '../api/useUsers';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import Status from '../components/Status';

export default function Posts() {
  const { posts, loading, error, createPost, updatePost, deletePost } = usePosts();
  const { users } = useUsers();
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState(null);

  const run = async (action, successText) => {
    setMessage(null);
    try {
      await action();
      setMessage({ type: 'success', text: successText });
      return true;
    } catch (err) {
      setMessage({ type: 'error', text: `No se pudo completar la acción. ${err.message}` });
      return false;
    }
  };

  const handleSubmit = async (data) => {
    if (!editing) return run(() => createPost(data), 'Publicación creada correctamente.');
    const saved = await run(() => updatePost(editing.id, data), 'Publicación editada correctamente.');
    if (saved) setEditing(null);
    return saved;
  };

  const handleEdit = (post) => {
    setEditing(post);
    setMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta publicación?')) return;
    const deleted = await run(() => deletePost(id), 'Publicación eliminada correctamente.');
    if (deleted && editing?.id === id) setEditing(null);
  };

  const authorOf = (userId) => users.find((user) => user.id === userId)?.name;

  return (
    <section>
      <h1>Publicaciones</h1>
      {message && (
        <p className={`toast ${message.type}`} role="status">
          {message.text}
          <button aria-label="Cerrar mensaje" onClick={() => setMessage(null)}>×</button>
        </p>
      )}
      <div className="layout">
        <PostForm
          key={editing?.id ?? 'new'}
          users={users}
          initialPost={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
        <Status loading={loading} error={error} empty={!posts.length} emptyText="No hay publicaciones disponibles.">
          <div className="list">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                author={authorOf(post.userId)}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </Status>
      </div>
    </section>
  );
}
