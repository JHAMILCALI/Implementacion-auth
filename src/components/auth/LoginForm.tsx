import type { FormEvent } from 'react';
import { useWebAuthn } from '../../hooks/useWebAuthn';

export const LoginForm = () => {
  const { login, loading, error } = useWebAuthn();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    try {
      await login();
      alert('¡Login exitoso!');
    } catch (err) {
      console.error('Error en login:', err);
    }
  };

  return (
    <div className="auth-form">
      <h2>Iniciar Sesión con Passkey</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Autenticando...' : '🔑 Iniciar Sesión'}
        </button>
      </form>

      <div className="info-box">
        <p>ℹ️ Haz clic para autenticarte con tu passkey guardado.</p>
      </div>
    </div>
  );
};
