import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Users, CheckSquare, Briefcase, Plus, Trash2, Edit } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Dummy Data State
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Review frontend code', status: 'Pending', assignee: 'Alex' },
    { id: 2, title: 'Setup MongoDB connection', status: 'In Progress', assignee: 'Sam' },
    { id: 3, title: 'Design user dashboard', status: 'Completed', assignee: 'Jordan' },
  ]);
  
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Logout Handler
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // CRUD Operations
  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      status: 'Pending',
      assignee: user?.name || 'Unassigned'
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' };
      }
      return t;
    }));
  };

  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: CheckSquare, color: '#6366f1' },
    { label: 'Active Users', value: 24, icon: Users, color: '#10b981' },
    { label: 'New Leads', value: 12, icon: Briefcase, color: '#f59e0b' },
  ];

  return (
    <div className="fade-in">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <LayoutDashboard color="var(--primary)" size={24} />
          AuthFlow
        </div>
        <div className="navbar-user">
          <span style={{ fontWeight: 500 }}>Hello, {user?.name || 'User'}</span>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content container">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back to your workspace.</p>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {stats.map((stat, i) => (
            <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: `${stat.color}20`, padding: '1rem', borderRadius: '12px', color: stat.color }}>
                <stat.icon size={28} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</p>
                <h3 style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Tasks Section */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2>Recent Tasks</h2>
            
            <form onSubmit={addTask} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="input-field" 
                placeholder="New task..." 
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                style={{ padding: '0.5rem 1rem', width: '250px' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                <Plus size={18} /> Add
              </button>
            </form>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Task Name</th>
                  <th>Assignee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No tasks found. Add one above!</td>
                  </tr>
                ) : (
                  tasks.map(task => (
                    <tr key={task.id}>
                      <td style={{ fontWeight: 500 }}>{task.title}</td>
                      <td>{task.assignee}</td>
                      <td>
                        <span style={{ 
                          padding: '0.25rem 0.75rem', 
                          borderRadius: '999px', 
                          fontSize: '0.75rem', 
                          fontWeight: 600,
                          backgroundColor: task.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                          color: task.status === 'Completed' ? 'var(--success)' : '#f59e0b',
                        }}>
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => toggleStatus(task.id)} className="btn btn-outline" style={{ padding: '0.4rem', borderRadius: '6px' }} title="Toggle Status">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => deleteTask(task.id)} className="btn btn-danger" style={{ padding: '0.4rem', borderRadius: '6px' }} title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
