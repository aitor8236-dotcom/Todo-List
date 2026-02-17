import { memo, useState } from 'react';
import { useTodo } from '../context/TodoContext';

/**
 * Componente individual de tarefa
 * Utiliza React.memo para evitar re-renderizações desnecessárias
 */
const TodoItem = memo(({ todo }) => {
  const { toggleTodo, removeTodo, editTodo } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  console.log(`🔄 Renderizando TodoItem: ${todo.text}`);

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  const handleRemove = () => {
    removeTodo(todo.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSaveEdit = () => {
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
          id={`todo-${todo.id}`}
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="todo-edit-input"
            autoFocus
          />
        ) : (
          <label htmlFor={`todo-${todo.id}`} className="todo-text">
            {todo.text}
          </label>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSaveEdit}
              className="btn btn-save"
              title="Salvar"
            >
              ✓
            </button>
            <button
              onClick={handleCancelEdit}
              className="btn btn-cancel"
              title="Cancelar"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className="btn btn-edit"
              title="Editar"
              disabled={todo.completed}
            >
              ✎
            </button>
            <button
              onClick={handleRemove}
              className="btn btn-remove"
              title="Remover"
            >
              🗑
            </button>
          </>
        )}
      </div>
    </li>
  );
});

TodoItem.displayName = 'TodoItem';

export default TodoItem;
