import { useState } from 'react'
import './App.css'
import { RegisterForm } from './components/auth/RegisterForm'
import { LoginForm } from './components/auth/LoginForm'
import { useWebAuthn } from './hooks/useWebAuthn'

function App() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')
  const { user, logout } = useWebAuthn()

  return (
    <div className="app-container">
      <header>
        <h1>🔐 Autenticación con Passkeys</h1>
        <p>Prueba de WebAuthn con NestJS Backend</p>
      </header>

      {user ? (
        <div className="user-info">
          <h2>¡Bienvenido, {user.username}! 👋</h2>
          <div className="user-details">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Usuario:</strong> {user.username}</p>
            {user.email && <p><strong>Email:</strong> {user.email}</p>}
            {user.createdAt && (
              <p><strong>Registrado:</strong> {new Date(user.createdAt).toLocaleString('es-ES')}</p>
            )}
          </div>
          <button onClick={logout} className="btn-secondary">
            🚪 Cerrar Sesión
          </button>
        </div>
      ) : (
        <div className="auth-container">
          <div className="tabs">
            <button
              className={activeTab === 'login' ? 'active' : ''}
              onClick={() => setActiveTab('login')}
            >
              Iniciar Sesión
            </button>
            <button
              className={activeTab === 'register' ? 'active' : ''}
              onClick={() => setActiveTab('register')}
            >
              Registrarse
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'login' ? <LoginForm /> : <RegisterForm />}
          </div>
        </div>
      )}

      <footer>
        <p>Backend: <code>http://localhost:3000</code></p>
        <p>WebAuthn + NestJS + React + Vite</p>
      </footer>
    </div>
  )
}

export default App
