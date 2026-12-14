import { useState } from 'react';

export default function PostForm({ users, initialPost, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    title: initialPost?.title ?? '',
    body: initialPost?.body ?? '',
    userId: initialPost?.userId ?? '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = {
      title: values.title.trim(),
      body: values.body.trim(),
      userId: Number(values.userId),
    };
    const found = {};
    if (!data.userId) found.userId = 'Selecciona un autor.';
    if (!data.title) found.title = 'Escribe un título.';
    if (!data.body) found.body = 'Escribe el contenido.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    const saved = await onSubmit(data);
    setSaving(false);
    if (saved && !initialPost) setValues({ title: '', body: '', userId: '' });
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{initialPost ? 'Editar publicación' : 'Nueva publicación'}</h2>
      <label>
        Autor
        <select name="userId" value={values.userId} onChange={handleChange}>
          <option value="">Selecciona un usuario</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <span className="field-error">{errors.userId}</span>
      </label>
      <label>
        Título
        <input name="title" value={values.title} onChange={handleChange} />
        <span className="field-error">{errors.title}</span>
      </label>
      <label>
        Contenido
        <textarea name="body" rows="4" value={values.body} onChange={handleChange} />
        <span className="field-error">{errors.body}</span>
      </label>
      <div className="actions">
        <button className="button" disabled={saving}>
          {saving ? 'Guardando…' : initialPost ? 'Guardar cambios' : 'Crear publicación'}
        </button>
        {initialPost && (
          <button type="button" className="button secondary" onClick={onCancel}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
