import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate, NavLink } from 'react-router-dom'
import './index.css'
import AuthProvider, { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import Upload from './pages/Upload'
import Lists from './pages/Lists'
import ThemeToggle from './components/ThemeToggle'

function NavBar() {
  const { user, logout } = useAuth();
  const link = ({isActive}) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800'
    }`;
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur">
      <nav className="container max-w-6xl flex h-16 items-center gap-2">
        <div className="mr-3 text-lg font-semibold tracking-tight">🧭 Leads Admin</div>
        <NavLink to="/" className={link}>Dashboard</NavLink>
        <NavLink to="/agents" className={link}>Agents</NavLink>
        <NavLink to="/upload" className={link}>Upload</NavLink>
        <NavLink to="/lists" className={link}>Lists</NavLink>
        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          {user && <span className="hidden sm:inline text-sm text-slate-600 dark:text-slate-300">Hi, {user.name}</span>}
          {user && <button className="btn btn-outline" onClick={logout}>Logout</button>}
        </div>
      </nav>
    </header>
  );
}

function Private({ children }){
  const { user } = useAuth();
  if(!user) return <Navigate to="/login" replace />
  return (
    <>
      <NavBar />
      <main className="container max-w-6xl py-8">{children}</main>
      <footer className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Leads Admin</footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={<Private><Dashboard/></Private>} />
          <Route path="/agents" element={<Private><Agents/></Private>} />
          <Route path="/upload" element={<Private><Upload/></Private>} />
          <Route path="/lists" element={<Private><Lists/></Private>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
