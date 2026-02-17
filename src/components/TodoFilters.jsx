import { memo } from 'react';

/**
 * Componente de filtros
 * Utiliza React.memo pois raramente muda
 */
const TodoFilters = memo(({ currentFilter, onFilterChange }) => {
  console.log('🔄 Renderizando TodoFilters');

  const filters = [
    { id: 'all', label: 'Todas', icon: '📋' },
    { id: 'pending', label: 'Pendentes', icon: '⏳' },
    { id: 'completed', label: 'Concluídas', icon: '✅' }
  ];

  return (
    <div className="todo-filters">
      {filters.map(filter => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`filter-btn ${currentFilter === filter.id ? 'active' : ''}`}
        >
          <span className="filter-icon">{filter.icon}</span>
          {filter.label}
        </button>
      ))}
    </div>
  );
});

TodoFilters.displayName = 'TodoFilters';

export default TodoFilters;
