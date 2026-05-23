import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { PlayerProvider } from './hooks/usePlayer';
import PlayerBar from './components/PlayerBar';
import Discover from './pages/Discover';
import Artists from './pages/Artists';
import Liked from './pages/Liked';
import Login from './pages/Login';
import './App.css';

function Header({ search, setSearch }) {
  const { user, logout } = useAuth();
  return (
    <div className="header">
      <div className="logo">wave<span>.</span></div>
      <div className="search-wrap">
        <span className="search-icon">♪</span>
        <input type="text" placeholder="Search songs, artists..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="nav-tabs">
        <NavLink to="/" className={({ isActive }) => 'tab' + (isActive ? ' active' : '')} end>Discover</NavLink>
        <NavLink to="/artists" className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>Artists</NavLink>
        <NavLink to="/liked" className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>Liked</NavLink>
      </div>
      {user
        ? <button className="auth-btn" onClick={logout}>Log out ({user.username})</button>
        : <NavLink to="/login" className="auth-btn">Log in</NavLink>
      }
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState('');
  return (
    <AuthProvider>
      <PlayerProvider>
        <BrowserRouter>
          <div className="app">
            <Header search={search} setSearch={setSearch} />
            <main>
              <Routes>
                <Route path="/" element={<Discover search={search} />} />
                <Route path="/artists" element={<Artists />} />
                <Route path="/liked" element={<Liked />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            </main>
            <PlayerBar />
          </div>
        </BrowserRouter>
      </PlayerProvider>
    </AuthProvider>
  );
}
