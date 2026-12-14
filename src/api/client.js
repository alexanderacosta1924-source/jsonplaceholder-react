const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    ...options,
  });
  if (!response.ok) throw new Error(`Error ${response.status} al conectar con la API`);
  return response.json();
}

export const api = {
  getUsers: () => request('/users'),
  getPosts: () => request('/posts'),
  createPost: (post) => request('/posts', { method: 'POST', body: JSON.stringify(post) }),
  updatePost: (id, post) => request(`/posts/${id}`, { method: 'PUT', body: JSON.stringify(post) }),
  deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE' }),
};
