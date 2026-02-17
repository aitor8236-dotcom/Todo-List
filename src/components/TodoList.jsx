import { memo } from 'react';
import TodoItem from './TodoItem';

/**
 * Componente de lista de tarefas
 * Utiliza React.memo para otimizar renderizações
 */
const TodoList = memo(({ todos }) => {
  console.log('🔄 Renderizando TodoList');

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 Nenhuma tarefa encontrada</p>
        <p className="empty-subtitle">Adicione uma nova tarefa acima!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
});

TodoList.displayName = 'TodoList';

export default TodoList;
