import { useState, useEffect } from 'react';

/**
 * Hook customizado para gerenciar dados no localStorage
 * @param {string} key - Chave para armazenar no localStorage
 * @param {any} initialValue - Valor inicial se não houver dados
 * @returns {[any, function]} - [valor, função para atualizar]
 */
export const useLocalStorage = (key, initialValue) => {
  // Inicializar o estado a partir do localStorage ou usar o valor inicial
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erro ao carregar ${key} do localStorage:`, error);
      return initialValue;
    }
  });

  // Atualizar o localStorage sempre que o valor mudar
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Erro ao salvar ${key} no localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
