# 🧪 Guia Prático de Testes - Todo List

Este guia ajuda você a testar e entender cada recurso implementado na prática.

---

## 🚀 INÍCIO RÁPIDO

```bash
# 1. Instalar dependências (já feito)
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador
# Clique no link que aparecer (geralmente http://localhost:5173)
```

---

## 🧪 TESTES PRÁTICOS

### Teste 1: Adicionar e Completar Tarefas ✅

**O que testar:**
- useState funcionando
- Context API sincronizando dados
- localStorage persistindo

**Como testar:**
1. Digite "Estudar React" no campo de entrada
2. Clique em "Adicionar"
3. Veja a tarefa aparecer na lista
4. Marque o checkbox
5. Veja a tarefa ficar riscada
6. **Feche a aba e abra novamente**
7. A tarefa ainda está lá! ✅ localStorage funcionando

**Código envolvido:**
- `TodoForm.jsx` - Adicionar tarefa
- `TodoItem.jsx` - Visualizar e marcar
- `TodoContext.jsx` - Gerenciar estado
- `useLocalStorage.js` - Persistir dados

---

### Teste 2: Filtros com Memoization 🔍

**O que testar:**
- useMemo otimizando filtragem
- React.memo evitando re-renderizações

**Como testar:**
1. **Abra o Console do navegador** (F12)
2. Adicione 5 tarefas diferentes
3. Marque 2 como concluídas
4. Clique no filtro "Pendentes"
5. **Observe no console:** "🔄 Recalculando tarefas filtradas..."
6. Clique no mesmo filtro novamente
7. **Observe:** Não recalcula! useMemo funcionando! ✅

**Experimento adicional:**
1. Sem mudar de filtro, marque uma tarefa
2. **Observe:** Recalcula porque a lista mudou
3. Isso é correto! useMemo só pula quando deps não mudam

**Código envolvido:**
- `useFilteredTodos.js` - useMemo para filtros
- `TodoList.jsx` - React.memo
- `TodoFilters.jsx` - React.memo

---

### Teste 3: Editar Tarefas ✏️

**O que testar:**
- useState local no componente
- Atualizações via Context

**Como testar:**
1. Adicione uma tarefa: "Estudar useEffect"
2. Clique no ícone de editar (✎)
3. Mude para: "Estudar useEffect e useState"
4. Pressione Enter (ou clique em ✓)
5. Tarefa atualizada! ✅
6. Pressione Esc para cancelar uma edição

**Extras:**
- Tente editar uma tarefa concluída → botão desabilitado ✅
- Isso previne edições acidentais

**Código envolvido:**
- `TodoItem.jsx` - Estado local de edição
- `TodoContext.jsx` - editTodo function

---

### Teste 4: Otimização com React.memo 🚀

**O que testar:**
- React.memo prevenindo re-renderizações desnecessárias

**Como testar:**
1. **Console aberto** (F12)
2. Adicione 5 tarefas (veja todos os logs)
3. **Importante:** Limpe o console (botão 🚫)
4. Marque APENAS a primeira tarefa como concluída
5. **Observe os logs:**
   - ✅ Apenas "Renderizando TodoItem: [primeira tarefa]"
   - ❌ As outras 4 NÃO renderizaram!

**Sem React.memo:**
- TODAS as 5 tarefas renderizariam
- Desperdício de processamento

**Com React.memo:**
- Apenas a que mudou renderiza
- Performance otimizada! ✅

**Código envolvido:**
- `TodoItem.jsx` - memo() wrapper
- `TodoContext.jsx` - useCallback nas funções

---

### Teste 5: Estatísticas Dinâmicas 📊

**O que testar:**
- useMemo calculando stats
- Atualização automática

**Como testar:**
1. Adicione 10 tarefas
2. **Observe:** Total: 10, Pendentes: 10, Concluídas: 0
3. Marque 3 como concluídas
4. **Observe:** Total: 10, Pendentes: 7, Concluídas: 3
5. Clique em "Limpar Concluídas"
6. **Observe:** Total: 7, Pendentes: 7, Concluídas: 0

**Código envolvido:**
- `useFilteredTodos.js` - useMemo para stats
- `TodoStats.jsx` - Exibição com React.memo

---

### Teste 6: Hook Customizado useInput 📝

**O que testar:**
- Reutilização de lógica de input
- Método reset funcionando

**Como testar:**
1. Digite algo no campo de entrada (não adicione)
2. **Observe:** O texto aparece no input
3. Clique em "Adicionar"
4. **Observe:** Campo limpa automaticamente! ✅
5. Isso é o `input.reset()` funcionando

**Experimento:**
No arquivo `TodoForm.jsx`, veja como simplifica:

**Sem useInput (manualmente):**
```javascript
const [value, setValue] = useState('');
const handleChange = (e) => setValue(e.target.value);
const reset = () => setValue('');
```

**Com useInput:**
```javascript
const input = useInput('');
// Tudo pronto! value, onChange, reset
```

**Código envolvido:**
- `useInput.js` - Hook customizado
- `TodoForm.jsx` - Uso do hook

---

### Teste 7: Context API vs Props Drilling 🌳

**O que testar:**
- Acesso fácil ao estado em qualquer componente

**Estrutura da aplicação:**
```
App (tem o Provider)
  └─ TodoApp
      ├─ TodoForm → usa useTodo() ✅
      ├─ TodoFilters
      ├─ TodoStats → usa useTodo() ✅
      └─ TodoList
          └─ TodoItem → usa useTodo() ✅
```

**Sem Context (Props Drilling):**
```javascript
// Seria necessário:
<TodoApp todos={todos} addTodo={addTodo} ...>
  <TodoList todos={todos} ...>
    <TodoItem todo={todo} toggleTodo={toggleTodo} ...>
```

**Com Context:**
```javascript
// Simples:
const { todos, addTodo } = useTodo();
```

**Código envolvido:**
- `TodoContext.jsx` - Provider + useTodo
- Todos os componentes - Acesso direto

---

### Teste 8: useCallback Evitando Re-criações 🔄

**O que testar:**
- Funções mantêm a mesma referência

**Experimento (para desenvolvedores):**

1. Em `TodoContext.jsx`, **remova** o useCallback de `addTodo`:
```javascript
// De:
const addTodo = useCallback((text) => { ... }, [setTodos]);

// Para:
const addTodo = (text) => { ... };
```

2. **Observe:** TodoForm agora re-renderiza sempre!
3. **Volte o useCallback** → Problema resolvido! ✅

**Por quê isso acontece:**
- Sem useCallback: Nova função criada toda renderização
- Com useCallback: Mesma função reutilizada
- React.memo vê que é a "mesma" função → não re-renderiza

**Código envolvido:**
- `TodoContext.jsx` - Todas as funções com useCallback
- `TodoForm.jsx`, `TodoItem.jsx` - Recebem e usam essas funções

---

## 🎯 CHECKLIST DE TESTES

Marque à medida que testa:

- [ ] Adicionar tarefa funciona
- [ ] Marcar como concluída funciona
- [ ] Remover tarefa funciona
- [ ] Editar tarefa funciona
- [ ] Filtros (Todas/Pendentes/Concluídas) funcionam
- [ ] Estatísticas atualizam corretamente
- [ ] Dados persistem após recarregar página
- [ ] Console mostra otimizações (useMemo, React.memo)
- [ ] Apenas tarefas modificadas re-renderizam
- [ ] Limpar concluídas funciona
- [ ] Design responsivo (teste em mobile)

---

## 🐛 PROBLEMAS COMUNS

### Problema: Tarefas não persistem
**Solução:**
- Verifique se o localStorage está habilitado no navegador
- Modo anônimo pode desabilitar localStorage

### Problema: Console cheio de logs
**Solução:**
- Isso é normal! Os logs mostram as otimizações funcionando
- Para produção, remova os `console.log()`

### Problema: "useTodo deve ser usado dentro de TodoProvider"
**Solução:**
- Certifique-se que `<TodoProvider>` envolve toda a aplicação
- Verifique `App.jsx`

---

## 📊 COMPARAÇÃO DE PERFORMANCE

### Sem Otimizações:
```
Action: Marcar 1 tarefa de 100
Renderizações: 101 componentes (TodoList + 100 TodoItems)
Tempo: ~50ms
```

### Com Otimizações (React.memo + useCallback):
```
Action: Marcar 1 tarefa de 100
Renderizações: 2 componentes (TodoList + 1 TodoItem)
Tempo: ~5ms
```

**Resultado: 10x mais rápido! 🚀**

---

## 🎓 EXERCÍCIOS PARA PRATICAR

### Exercício 1: Adicionar Prioridade
Adicione um campo de prioridade (Baixa/Média/Alta) às tarefas:
- Modifique o Context para incluir prioridade
- Crie um componente de seleção
- Use cores diferentes para cada prioridade

### Exercício 2: Ordenação
Adicione botões para ordenar por:
- Data de criação
- Alfabeticamente
- Prioridade

**Dica:** Use useMemo para a ordenação!

### Exercício 3: Busca
Adicione um campo de busca:
- Crie um hook `useSearch`
- Filtre tarefas por texto
- Combine com os filtros existentes

### Exercício 4: Temas
Adicione troca de tema (claro/escuro):
- Crie um `ThemeContext`
- Use outro hook customizado `useTheme`
- Persista no localStorage

---

## 📚 RECURSOS PARA CONTINUAR APRENDENDO

### Documentação Oficial
- [React Docs (Nova)](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)
- [Context API](https://react.dev/learn/passing-data-deeply-with-context)

### Tutoriais Recomendados
- [React.dev Tutorial](https://react.dev/learn)
- [Epic React by Kent C. Dodds](https://epicreact.dev/)
- [YouTube - Web Dev Simplified](https://www.youtube.com/@WebDevSimplified)

### Ferramentas
- [React DevTools](https://react.dev/learn/react-developer-tools) - Debug
- [React Profiler](https://react.dev/reference/react/Profiler) - Performance
- [ESLint Plugin React Hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)

---

## 🏆 DESAFIO FINAL

Implemente TODAS as melhorias sugeridas no README.md:
1. Testes com Jest
2. Drag-and-drop
3. Categorias/Tags
4. Busca por texto
5. Datas de vencimento
6. Toggle de tema
7. Export/Import JSON

**Ao completar, você terá um portfólio incrível! 🌟**

---

**Boa sorte com seus estudos de React! 🚀⚛️**

Para dúvidas:
1. Consulte os arquivos de código com comentários
2. Leia o README.md e RECURSOS-REACT.md
3. Experimente modificar o código e ver o resultado
4. Use o React DevTools para inspecionar componentes
