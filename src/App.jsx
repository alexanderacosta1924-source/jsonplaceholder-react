import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';
import Posts from './pages/Posts';
import UserDetail from './pages/UserDetail';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/usuarios/:userId" element={<UserDetail />} />
          <Route path="/publicaciones" element={<Posts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
