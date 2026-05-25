import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5001/api/auth/login', form);
      login(data.user, data.token);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials!');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.box}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input placeholder="Email" type="email" style={styles.input}
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Password" type="password" style={styles.input}
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          <button type="submit" style={styles.btn}>Login</button>
        </form>
        <p style={styles.foot}>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#f7fafc' },
  box: { background: 'white', padding: '32px', borderRadius: '12px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)', width: '360px' },
  title: { textAlign: 'center', marginBottom: '24px', color: '#2d3748' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  input: { padding: '10px 14px', borderRadius: '8px',
    border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none' },
  btn: { background: '#2d3748', color: 'white', border: 'none',
    padding: '12px', borderRadius: '8px', fontSize: '15px', cursor: 'pointer' },
  foot: { textAlign: 'center', marginTop: '16px', fontSize: '14px' }
};

export default Login;