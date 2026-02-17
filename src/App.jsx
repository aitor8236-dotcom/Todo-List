import { useState, useCallback } from 'react';
import { TodoProvider, useTodo } from './context/TodoContext';
import { useFilteredTodos } from './hooks/useFilteredTodos';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import TodoStats from './components/TodoStats';
import './App.css';

/**
 * Componente principal da aplicação
 * Demonstra o uso de Context API e hooks customizados
 */
function TodoApp() {
  const { todos } = useTodo();
  const [filter, setFilter] = useState('all');

  // Usar hook customizado para filtrar tarefas com memoization
  const { filteredTodos, stats } = useFilteredTodos(todos, filter);

  // useCallback para memorizar a função de mudança de filtro
  const handleFilterChange = useCallback((newFilter) => {
    console.log(`🔀 Mudando filtro para: ${newFilter}`);
    setFilter(newFilter);
  }, []);

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📝 Todo List Avançado</h1>
          <p className="subtitle">Gerenciador de Tarefas com React</p>
        </header>

        <main className="app-main">
          <TodoForm />
          
          <TodoFilters
            currentFilter={filter}
            onFilterChange={handleFilterChange}
          />

          <TodoStats stats={stats} />

          <TodoList todos={filteredTodos} />
        </main>

        <footer className="app-footer">
          <p>
            Desenvolvido com ⚛️ React - Utilizando Hooks, Context API e Memoization
          </p>
        </footer>
      </div>
    </div>
  );
}

/**
 * Componente raiz que envolve a aplicação com o Provider
 */
function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}

export default App;
