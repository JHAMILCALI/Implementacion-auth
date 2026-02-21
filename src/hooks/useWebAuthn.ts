import { useState } from 'react';
import { WebAuthnService } from '../services/webauthn.service';
import type { User } from '../types/auth.types';

export const useWebAuthn = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (username: string, email?: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await WebAuthnService.register(username, email);
      
      if (response.success && response.user) {
        setUser(response.user);
        return response;
      } else {
        throw new Error(response.message || 'Error en el registro');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await WebAuthnService.login();
      
      if (response.success && response.user) {
        setUser(response.user);
        return response;
      } else {
        throw new Error(response.message || 'Error en el login');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    WebAuthnService.logout();
    setUser(null);
    setError(null);
  };

  return {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: WebAuthnService.isAuthenticated(),
  };
};
