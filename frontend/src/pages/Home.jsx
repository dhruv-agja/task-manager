import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { token, user } = useAuth();

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get('http://localhost:5001/api/tasks',
        { headers: { Authorization: `Bearer ${token}` } });
      setTasks(data);
    } catch {
      toast.error('Failed to load tasks!');
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return toast.error('Title is required!');
    try {
      const { data } = await axios.post('http://localhost:5001/api/tasks',
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } });
      setTasks([...tasks, data]);
      setTitle('');
      setDescription('');
      toast.success('Task added successfully!');
    } catch {
      toast.error('Failed to add task!');
    }
  };

  const toggleComplete = async (task) => {
    try {
      const { data } = await axios.put(`http://localhost:5001/api/tasks/${task._id}`,
        { completed: !task.completed },
        { headers: { Authorization: `Bearer ${token}` } });
      setTasks(tasks.map(t => t._id === task._id ? data : t));
      toast.success(data.completed ? 'Task completed!' : 'Task reopened!');
    } catch {
      toast.error('Something went wrong!');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/tasks/${id}`,
        { headers: { Authorization: `Bearer ${token}` } });
      setTasks(tasks.filter(t => t._id !== id));
      toast.success('Task deleted!');
    } catch {
      toast.error('Failed to delete task!');
    }
  };

  if (!token) return (
    <div style={styles.center}>
      <h2>Please login to manage your tasks!</h2>
    </div>
  );

  return (
    <div style={styles.wrapper}>
      

      {/* Add Task Form */}
      <div style={styles.formBox}>
        <h3 style={styles.formTitle}>Add New Task</h3>
        <form onSubmit={addTask} style={styles.form}>
          <input placeholder="Task title" style={styles.input}
            value={title} onChange={e => setTitle(e.target.value)} />
          <input placeholder="Description (optional)" style={styles.input}
            value={description} onChange={e => setDescription(e.target.value)} />
          <button type="submit" style={styles.addBtn}>Add Task</button>
        </form>
      </div>

      {/* Task List */}
      <h3 style={styles.formTitle}>My Tasks ({tasks.length})</h3>
      {tasks.length === 0 ? (
        <p style={styles.noTask}>No tasks yet. Add one above!</p>
      ) : (
        tasks.map(task => (
          <div key={task._id} style={{
            ...styles.taskCard,
            borderLeft: task.completed ? '4px solid #48bb78' : '4px solid #4299e1'
          }}>
            <div style={styles.taskInfo}>
              <p style={{
                ...styles.taskTitle,
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#a0aec0' : '#2d3748'
              }}>{task.title}</p>
              {task.description && (
                <p style={styles.taskDesc}>{task.description}</p>
              )}
              <span style={{
                ...styles.badge,
                background: task.completed ? '#c6f6d5' : '#bee3f8',
                color: task.completed ? '#276749' : '#2b6cb0'
              }}>
                {task.completed ? '✅ Completed' : '🔵 Pending'}
              </span>
            </div>
            <div style={styles.taskActions}>
              <button onClick={() => toggleComplete(task)} style={styles.completeBtn}>
                {task.completed ? 'Reopen' : 'Complete'}
              </button>
              <button onClick={() => deleteTask(task._id)} style={styles.deleteBtn}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  wrapper: { padding: '24px', maxWidth: '700px', margin: '0 auto' },
  heading: { fontSize: '22px', fontWeight: '600', marginBottom: '20px', color: '#2d3748' },
  formBox: { background: 'white', padding: '20px', borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '24px' },
  formTitle: { fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: '#2d3748' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px 14px', borderRadius: '8px',
    border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none' },
  addBtn: { background: '#2d3748', color: 'white', border: 'none',
    padding: '10px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' },
  taskCard: { background: 'white', padding: '16px', borderRadius: '8px',
    marginBottom: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: '15px', fontWeight: '600', margin: '0 0 4px' },
  taskDesc: { fontSize: '13px', color: '#718096', margin: '0 0 6px' },
  badge: { fontSize: '11px', padding: '2px 8px', borderRadius: '10px', fontWeight: '600' },
  taskActions: { display: 'flex', gap: '8px', marginLeft: '12px' },
  completeBtn: { background: '#48bb78', color: 'white', border: 'none',
    padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  deleteBtn: { background: '#e53e3e', color: 'white', border: 'none',
    padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  noTask: { textAlign: 'center', color: '#a0aec0', marginTop: '20px' },
  center: { textAlign: 'center', marginTop: '80px', color: '#718096' }
};

export default Home;