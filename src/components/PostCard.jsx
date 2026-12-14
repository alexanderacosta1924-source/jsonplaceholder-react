export default function PostCard({ post, author, onEdit, onDelete }) {
  return (
    <article className="card">
      <h3>{post.title}</h3>
      {author && <p className="muted">Por {author}</p>}
      <p>{post.body}</p>
      {onEdit && (
        <div className="actions">
          <button className="button secondary" onClick={() => onEdit(post)}>Editar</button>
          <button className="button danger" onClick={() => onDelete(post.id)}>Eliminar</button>
        </div>
      )}
    </article>
  );
}
