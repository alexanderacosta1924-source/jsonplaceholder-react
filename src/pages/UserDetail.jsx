import { Link, useParams } from 'react-router-dom';
import { useUsers } from '../api/useUsers';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';
import Status from '../components/Status';

export default function UserDetail() {
  const { userId } = useParams();
  const { users, loading: loadingUsers, error: usersError } = useUsers();
  const { posts, loading: loadingPosts, error: postsError } = usePosts();

  const user = users.find((item) => item.id === Number(userId));
  const userPosts = posts.filter((post) => post.userId === Number(userId));

  return (
    <section>
      <Link to="/usuarios">Volver a usuarios</Link>
      <Status
        loading={loadingUsers || loadingPosts}
        error={usersError || postsError}
        empty={!user}
        emptyText="No encontramos ese usuario."
      >
        <h1>{user?.name}</h1>
        <p className="muted">{user?.email}, {user?.company.name}</p>
        {userPosts.length ? (
          <div className="grid">
            {userPosts.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        ) : (
          <p className="notice">Este usuario todavía no tiene publicaciones.</p>
        )}
      </Status>
    </section>
  );
}
