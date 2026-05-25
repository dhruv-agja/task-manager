import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>✅ TaskManager</Link>
      <div style={styles.links}>
        {user ? (
          <>
            <span style={styles.user}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 24px', background: '#2d3748', color: 'white' },
  logo: { color: 'white', textDecoration: 'none', fontSize: '20px', fontWeight: '600' },
  links: { display: 'flex', gap: '16px', alignItems: 'center' },
  link: { color: 'white', textDecoration: 'none', fontSize: '14px' },
  user: { color: '#a0aec0', fontSize: '14px' },
  btn: { background: '#e53e3e', color: 'white', border: 'none',
    padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }
};

export default Navbar;