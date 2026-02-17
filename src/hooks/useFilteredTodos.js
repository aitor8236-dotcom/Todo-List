import { useMemo } from 'react';

/**
 * Hook customizado para filtrar tarefas
 * Aplica memoization para evitar recalcular os filtros desnecessariamente
 * @param {Array} todos - Lista de tarefas
 * @param {string} filter - Tipo de filtro ('all', 'completed', 'pending')
 * @returns {Array} - Lista de tarefas filtradas
 */
export const useFilteredTodos = (todos, filter) => {
  // useMemo para memorizar o resultado da filtragem
  // Só recalcula quando todos ou filter mudarem
  const filteredTodos = useMemo(() => {
    console.log('🔄 Recalculando tarefas filtradas...');
    
    switch (filter) {
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'pending':
        return todos.filter(todo => !todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, filter]);

  // Calcular estatísticas também com memoization
  const stats = useMemo(() => {
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length
    };
  }, [todos]);

  return { filteredTodos, stats };
};
