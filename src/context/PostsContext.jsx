import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client';

const PostsContext = createContext(null);

// JSONPlaceholder no guarda cambios: las publicaciones nuevas solo existen en memoria.
const isLocal = (id) => id > 100;

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const createPost = async (data) => {
    const created = await api.createPost(data);
    setPosts((current) => {
      const id = Math.max(100, ...current.map((post) => post.id)) + 1;
      return [{ ...created, id }, ...current];
    });
  };

  const updatePost = async (id, data) => {
    if (!isLocal(id)) await api.updatePost(id, { id, ...data });
    setPosts((current) => current.map((post) => (post.id === id ? { ...post, ...data } : post)));
  };

  const deletePost = async (id) => {
    if (!isLocal(id)) await api.deletePost(id);
    setPosts((current) => current.filter((post) => post.id !== id));
  };

  const value = { posts, loading, error, createPost, updatePost, deletePost };
  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export const usePosts = () => useContext(PostsContext);
