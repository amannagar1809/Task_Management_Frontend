import React, { useState, useContext } from 'react';
import { TaskProvider, useTasks } from './TaskContext';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css';

function LoginForm({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onLogin(email, password);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p>Don't have an account? <button onClick={onSwitchToRegister}>Register</button></p>
    </div>
  );
}

function RegisterForm({ onRegister, onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onRegister(username, email, password);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-form">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Register</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p>Already have an account? <button onClick={onSwitchToLogin}>Login</button></p>
    </div>
  );
}

function MainApp() {
  const { user, logout, addTask } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  if (!user) {
    return isLogin ? (
      <LoginForm onLogin={useTasks().login} onSwitchToRegister={() => setIsLogin(false)} />
    ) : (
      <RegisterForm onRegister={useTasks().register} onSwitchToLogin={() => setIsLogin(true)} />
    );
  }

  return (
    <div className="App">
      <header>
        <h1>Task Management System</h1>
        <div className="user-info">
          <span>Welcome, {user.username} ({user.role})</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <main>
        <div className="controls">
          <button onClick={() => setShowForm(true)}>Add New Task</button>
        </div>
        {showForm && <TaskForm onClose={() => setShowForm(false)} />}
        <TaskList />
      </main>
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <MainApp />
    </TaskProvider>
  );
}

export default App;
