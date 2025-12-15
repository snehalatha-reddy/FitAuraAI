// src/hooks/useAuth.js
import { useContext } from 'react';
import { useAuth as useContextAuth } from '../context/AuthContext';

// Re-export the context hook to avoid breaking changes, 
// but internally it now relies on the key AuthContext source of truth
export const useAuth = () => {
  return useContextAuth();
};