import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();
  return (
    <nav style={{display:'flex',gap:16,padding:12,borderBottom:'1px solid #eee'}}>
      <Link to="/">Dashboard</Link>
      <Link to="/agents">Agents</Link>
      <Link to="/upload">Upload</Link>
      <Link to="/lists">Lists</Link>
      <div style={{marginLeft:'auto'}}>
        {user ? (<>
          <span style={{marginRight:12}}>Hi, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>) : null}
      </div>
    </nav>
  );
}
