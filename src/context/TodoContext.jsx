import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Criar o contexto
const TodoContext = createContext();

/**
 * Provider do contexto de tarefas
 * Gerencia o estado global da aplicação
 */
export const TodoProvider = ({ children }) => {
  // Usar hook customizado para persistir no localStorage
  const [todos, setTodos] = useLocalStorage('todos', []);

  /**
   * Adicionar uma nova tarefa
   * useCallback para memorizar a função e evitar recriações desnecessárias
   */
  const addTodo = useCallback((text) => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTodos(prevTodos => [...prevTodos, newTodo]);
  }, [setTodos]);

  /**
   * Alternar o status de conclusão de uma tarefa
   */
  const toggleTodo = useCallback((id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, [setTodos]);

  /**
   * Remover uma tarefa
   */
  const removeTodo = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, [setTodos]);

  /**
   * Editar o texto de uma tarefa
   */
  const editTodo = useCallback((id, newText) => {
    if (!newText.trim()) return;

    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText.trim() }
          : todo
      )
    );
  }, [setTodos]);

  /**
   * Limpar todas as tarefas concluídas
   */
  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }, [setTodos]);

  // Valor do contexto com todas as funções e estado
  const value = {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    editTodo,
    clearCompleted
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

/**
 * Hook customizado para usar o contexto de tarefas
 * Facilita o acesso ao contexto e valida seu uso
 */
export const useTodo = () => {
  const context = useContext(TodoContext);
  
  if (!context) {
    throw new Error('useTodo deve ser usado dentro de um TodoProvider');
  }
  
  return context;
};
