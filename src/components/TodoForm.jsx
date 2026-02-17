import { useTodo } from '../context/TodoContext';
import { useInput } from '../hooks/useInput';

/**
 * Componente de formulário para adicionar novas tarefas
 */
const TodoForm = () => {
  const { addTodo } = useTodo();
  const input = useInput('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(input.value);
    input.reset();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Adicione uma nova tarefa..."
        value={input.value}
        onChange={input.onChange}
        className="todo-input"
        autoFocus
      />
      <button type="submit" className="btn btn-add">
        Adicionar
      </button>
    </form>
  );
};

export default TodoForm;
