import { memo } from 'react';
import { useTodo } from '../context/TodoContext';

/**
 * Componente de estatísticas
 * Utiliza React.memo para otimização
 */
const TodoStats = memo(({ stats }) => {
  const { clearCompleted } = useTodo();

  console.log('🔄 Renderizando TodoStats');

  return (
    <div className="todo-stats">
      <div className="stats-container">
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pendentes:</span>
          <span className="stat-value pending">{stats.pending}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Concluídas:</span>
          <span className="stat-value completed">{stats.completed}</span>
        </div>
      </div>
      
      {stats.completed > 0 && (
        <button
          onClick={clearCompleted}
          className="btn btn-clear"
        >
          Limpar Concluídas
        </button>
      )}
    </div>
  );
});

TodoStats.displayName = 'TodoStats';

export default TodoStats;
