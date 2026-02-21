import { useState } from 'react';
import type { FormEvent } from 'react';
import { useWebAuthn } from '../../hooks/useWebAuthn';

export const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const { register, loading, error } = useWebAuthn();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      alert('Por favor ingresa un nombre de usuario');
      return;
    }

    try {
      await register(username, email || undefined);
      alert('¡Registro exitoso! Ya puedes iniciar sesión.');
      setUsername('');
      setEmail('');
    } catch (err) {
      console.error('Error en registro:', err);
    }
  };

  return (
    <div className="auth-form">
      <h2>Registrarse con Passkey</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Nombre de usuario *</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingresa tu nombre de usuario"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email (opcional)</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Registrando...' : '🔐 Registrarse'}
        </button>
      </form>

      <div className="info-box">
        <p>ℹ️ Se creará un passkey en tu dispositivo para autenticación sin contraseña.</p>
      </div>
    </div>
  );
};
