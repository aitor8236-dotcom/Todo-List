# 🎓 Recursos Avançados do React - Guia de Estudo

Este documento destaca ONDE e COMO cada recurso avançado do React foi implementado no projeto.

---

## 📌 1. HOOKS NATIVOS

### 1.1 useState
**Conceito:** Gerencia estado local em componentes funcionais

**Implementações:**

#### `src/App.jsx` - Linha 14
```javascript
const [filter, setFilter] = useState('all');
```
**Uso:** Controlar o filtro ativo (todas/pendentes/concluídas)

#### `src/components/TodoItem.jsx` - Linhas 10-11
```javascript
const [isEditing, setIsEditing] = useState(false);
const [editText, setEditText] = useState(todo.text);
```
**Uso:** Controlar modo de edição e texto temporário

#### `src/hooks/useInput.js` - Linha 8
```javascript
const [value, setValue] = useState(initialValue);
```
**Uso:** Gerenciar valor de inputs de forma reutilizável

---

### 1.2 useEffect
**Conceito:** Executa efeitos colaterais (side effects)

#### `src/hooks/useLocalStorage.js` - Linhas 22-28
```javascript
useEffect(() => {
  try {
    window.localStorage.setItem(key, JSON.stringify(storedValue));
  } catch (error) {
    console.error(`Erro ao salvar ${key} no localStorage:`, error);
  }
}, [key, storedValue]);
```
**Uso:** Sincronizar estado com localStorage automaticamente
**Dependências:** [key, storedValue] - executa quando qualquer um mudar

---

### 1.3 useContext
**Conceito:** Consome valores de um contexto React

#### `src/context/TodoContext.jsx` - Linha 82
```javascript
const context = useContext(TodoContext);
```
**Uso:** Acessar o contexto de tarefas em componentes filhos

#### Onde é usado:
- `src/App.jsx` - Linha 10
- `src/components/TodoForm.jsx` - Linha 8
- `src/components/TodoItem.jsx` - Linha 7
- `src/components/TodoStats.jsx` - Linha 8

---

### 1.4 useMemo
**Conceito:** Memoriza valores calculados para evitar recálculos desnecessários

#### `src/hooks/useFilteredTodos.js` - Linhas 12-25
```javascript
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
```
**Uso:** Filtragem só é recalculada se `todos` ou `filter` mudarem
**Performance:** Evita filtrar a lista em TODA renderização

#### `src/hooks/useFilteredTodos.js` - Linhas 28-34
```javascript
const stats = useMemo(() => {
  return {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length
  };
}, [todos]);
```
**Uso:** Estatísticas só são recalculadas quando a lista de tarefas muda

---

### 1.5 useCallback
**Conceito:** Memoriza funções para evitar recriações desnecessárias

#### `src/context/TodoContext.jsx` - Linhas 17-27
```javascript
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
```
**Uso:** Função `addTodo` só é recriada se `setTodos` mudar (nunca)
**Benefício:** Componentes que recebem essa função não re-renderizam desnecessariamente

#### Outras funções com useCallback:
- `toggleTodo` - Linha 32
- `removeTodo` - Linha 42
- `editTodo` - Linha 49
- `clearCompleted` - Linha 62
- `handleFilterChange` em `App.jsx` - Linha 18

---

## 📌 2. CONTEXT API

### 2.1 Criação do Contexto
**Arquivo:** `src/context/TodoContext.jsx`

#### Linha 4
```javascript
const TodoContext = createContext();
```
**Criação:** Define o contexto que será compartilhado

---

### 2.2 Provider
#### Linhas 9-70
```javascript
export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useLocalStorage('todos', []);
  
  // ... todas as funções ...
  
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
```
**Uso:** Envolve a aplicação e fornece o estado global

---

### 2.3 Hook Customizado para Context
#### Linhas 78-87
```javascript
export const useTodo = () => {
  const context = useContext(TodoContext);
  
  if (!context) {
    throw new Error('useTodo deve ser usado dentro de um TodoProvider');
  }
  
  return context;
};
```
**Benefícios:**
- Acesso mais fácil ao contexto
- Validação automática de uso correto
- Não precisa importar `useContext` em cada componente

---

### 2.4 Uso do Provider
**Arquivo:** `src/App.jsx` - Linhas 51-55
```javascript
function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}
```
**Importante:** Todo componente dentro de `<TodoProvider>` tem acesso ao contexto

---

## 📌 3. HOOKS CUSTOMIZADOS

### 3.1 useLocalStorage
**Arquivo:** `src/hooks/useLocalStorage.js`

**O que faz:**
- Lê dados do localStorage na inicialização
- Salva automaticamente quando o estado muda
- Trata erros de parsing/serialização
- Interface idêntica ao useState

**Como usar:**
```javascript
const [todos, setTodos] = useLocalStorage('todos', []);
```

**Benefícios:**
- Reutilizável em qualquer projeto
- Encapsula toda lógica de persistência
- Não precisa usar useEffect manualmente

---

### 3.2 useFilteredTodos
**Arquivo:** `src/hooks/useFilteredTodos.js`

**O que faz:**
- Filtra tarefas baseado no filtro ativo
- Calcula estatísticas (total, concluídas, pendentes)
- Usa useMemo para otimizar performance

**Como usar:**
```javascript
const { filteredTodos, stats } = useFilteredTodos(todos, filter);
```

**Benefícios:**
- Lógica de filtragem centralizada
- Performance otimizada
- Estatísticas sempre atualizadas

---

### 3.3 useInput
**Arquivo:** `src/hooks/useInput.js`

**O que faz:**
- Gerencia estado de inputs
- Fornece função onChange
- Método reset para limpar

**Como usar:**
```javascript
const input = useInput('');

<input
  value={input.value}
  onChange={input.onChange}
/>

input.reset(); // Limpar
```

**Benefícios:**
- Reduz código boilerplate
- Reutilizável em qualquer formulário
- Interface simples e intuitiva

---

## 📌 4. MEMOIZATION (OTIMIZAÇÃO)

### 4.1 React.memo
**Conceito:** Previne re-renderização de componentes se as props não mudaram

#### `src/components/TodoItem.jsx` - Linha 6
```javascript
const TodoItem = memo(({ todo }) => {
  console.log(`🔄 Renderizando TodoItem: ${todo.text}`);
  // ...
});
```
**Resultado:** TodoItem só renderiza se a prop `todo` mudar
**Teste:** Abra o console e altere apenas uma tarefa - apenas ela re-renderiza!

#### Outros componentes com memo:
- `TodoList.jsx` - Linha 6
- `TodoFilters.jsx` - Linha 6
- `TodoStats.jsx` - Linha 8

---

### 4.2 useMemo
**Já explicado acima** - Memoriza valores calculados

**Onde usar:**
- Cálculos complexos
- Filtragem/mapeamento de arrays grandes
- Criação de objetos/arrays derivados

**Quando NÃO usar:**
- Operações simples (somar dois números)
- Se a dependência muda sempre

---

### 4.3 useCallback
**Já explicado acima** - Memoriza funções

**Onde usar:**
- Funções passadas como props
- Funções como dependências de useEffect
- Callbacks de Context API

**Quando NÃO usar:**
- Funções apenas usadas localmente
- Se a dependência muda sempre

---

## 🎯 CHECKLIST DE REQUISITOS

### ✅ Funcionalidade Principal
- [x] Adicionar tarefa
- [x] Marcar como concluída
- [x] Remover tarefa
- [x] Filtrar tarefas (todas/concluídas/pendentes)

### ✅ Hooks
- [x] useState - Múltiplos usos
- [x] useEffect - Persistência localStorage

### ✅ Context API
- [x] Contexto criado (TodoContext)
- [x] Provider implementado (TodoProvider)
- [x] useContext utilizado (via useTodo)
- [x] Estado global gerenciado

### ✅ Hooks Customizados
- [x] useLocalStorage - Persistência
- [x] useFilteredTodos - Filtragem
- [x] useInput - Formulários

### ✅ Memoization
- [x] useMemo - Filtragem e estatísticas
- [x] useCallback - Todas as ações
- [x] React.memo - Todos os componentes de lista

---

## 🔬 TESTE SUAS OTIMIZAÇÕES

### Experimento 1: Verificar React.memo
1. Abra o console do navegador (F12)
2. Adicione 3 tarefas
3. Marque apenas a primeira como concluída
4. **Observe:** Apenas a primeira tarefa renderiza novamente!

### Experimento 2: Verificar useMemo
1. Olhe no console os logs de "Recalculando tarefas filtradas"
2. Clique em diferentes filtros
3. **Observe:** Só recalcula quando você muda o filtro

### Experimento 3: Persistência
1. Adicione várias tarefas
2. Feche a aba do navegador
3. Abra novamente
4. **Observe:** Todas as tarefas ainda estão lá!

---

## 📚 CONCEITOS IMPORTANTES

### Quando usar Context vs Props?
- **Props:** Para componentes próximos (pai → filho)
- **Context:** Para dados usados em muitos lugares (tema, usuário, tarefas)

### Quando usar useMemo/useCallback?
- **Sempre que:**
  - Passar funções/valores para componentes memoizados
  - Cálculos custosos
  - Dependências de useEffect

- **Evitar quando:**
  - Prematuramente (meça primeiro!)
  - Operações triviais
  - Pode piorar performance se usado errado

### Por que hooks customizados?
- **DRY:** Don't Repeat Yourself
- **Separação:** Lógica separada da UI
- **Testabilidade:** Mais fácil de testar
- **Reusabilidade:** Usar em múltiplos projetos

---

## 🎓 PARA ESTUDAR MAIS

1. **React Docs (Beta):** https://react.dev/
2. **Patterns.dev:** https://www.patterns.dev/
3. **Kent C. Dodds Blog:** https://kentcdodds.com/blog/
4. **React Hooks in Action (Livro)**

---

**Este projeto demonstra TODOS os conceitos de forma prática e aplicada! 🚀**
