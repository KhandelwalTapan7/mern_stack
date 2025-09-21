import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      nav('/');
    } catch (e) {
      setError(e?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-indigo-50 to-white dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="w-full max-w-md card">
        <div className="card-body">
          <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Sign in to your admin dashboard.</p>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" className="btn btn-primary w-full">Sign in</button>
          </form>
        </div>
      </div>
    </div>
  );
}
