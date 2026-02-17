# 📝 Todo List Avançado - React

Uma aplicação completa de gerenciamento de tarefas desenvolvida com **React**, demonstrando o uso de recursos avançados como Hooks, Context API, Hooks Customizados e Memoization.

## ✨ Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Editar tarefas existentes
- ✅ Remover tarefas
- ✅ Filtrar tarefas (Todas, Pendentes, Concluídas)
- ✅ Visualizar estatísticas em tempo real
- ✅ Limpar todas as tarefas concluídas
- ✅ Persistência de dados no localStorage

## 🚀 Tecnologias e Recursos do React Aplicados

### 1. **Hooks Nativos**

#### `useState`
- Gerenciamento de estado local em componentes
- Utilizado em: filtros, modo de edição, inputs

#### `useEffect`
- Sincronização com localStorage
- Persistência automática de dados
- Implementado no hook customizado `useLocalStorage`

#### `useContext`
- Acesso ao estado global da aplicação
- Consumo do TodoContext em todos os componentes

#### `useMemo`
- Otimização de cálculos custosos
- Filtragem de tarefas com cache
- Cálculo de estatísticas otimizado

#### `useCallback`
- Memorização de funções
- Prevenção de recriações desnecessárias
- Aplicado em todas as ações do Context

#### `memo` (React.memo)
- Otimização de renderizações de componentes
- Aplicado em: TodoItem, TodoList, TodoFilters, TodoStats

### 2. **Context API**

**Arquivo:** `src/context/TodoContext.jsx`

- **Provider:** `TodoProvider` - Envolve toda a aplicação
- **Hook customizado:** `useTodo()` - Acesso facilitado ao contexto
- **Estado global:** Lista de tarefas compartilhada entre componentes
- **Ações centralizadas:** Todas as operações CRUD em um único lugar

**Benefícios:**
- Elimina prop drilling
- Estado centralizado
- Facilita manutenção
- Código mais limpo

### 3. **Hooks Customizados**

#### `useLocalStorage`
**Arquivo:** `src/hooks/useLocalStorage.js`

Encapsula toda a lógica de persistência no localStorage:
- Leitura inicial dos dados
- Sincronização automática
- Tratamento de erros
- Interface simples como useState

#### `useFilteredTodos`
**Arquivo:** `src/hooks/useFilteredTodos.js`

Gerencia a filtragem de tarefas com memoization:
- Filtra tarefas por status
- Calcula estatísticas
- Otimiza com useMemo
- Evita recálculos desnecessários

#### `useInput`
**Arquivo:** `src/hooks/useInput.js`

Simplifica o gerenciamento de inputs de formulário:
- Controla valor do input
- Função onChange automática
- Método reset para limpar
- Reutilizável em qualquer formulário

### 4. **Memoization**

#### Performance otimizada com:

1. **useMemo** - Memoriza valores calculados
   - Filtragem de tarefas
   - Cálculo de estatísticas

2. **useCallback** - Memoriza funções
   - Todas as ações do Context (addTodo, toggleTodo, etc.)
   - Handlers de eventos

3. **React.memo** - Previne re-renderizações
   - TodoItem só renderiza se suas props mudarem
   - TodoList só renderiza se a lista filtrada mudar
   - TodoFilters e TodoStats otimizados

**Resultado:** Aplicação extremamente performática, mesmo com muitas tarefas!

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── TodoForm.jsx      # Formulário de entrada
│   ├── TodoItem.jsx      # Item individual (com React.memo)
│   ├── TodoList.jsx      # Lista de tarefas (com React.memo)
│   ├── TodoFilters.jsx   # Botões de filtro (com React.memo)
│   └── TodoStats.jsx     # Estatísticas (com React.memo)
├── context/
│   └── TodoContext.jsx   # Context API + Provider
├── hooks/
│   ├── useLocalStorage.js    # Persistência de dados
│   ├── useFilteredTodos.js   # Filtragem com memoization
│   └── useInput.js           # Gerenciamento de inputs
├── App.jsx               # Componente principal
├── App.css              # Estilos da aplicação
├── main.jsx             # Ponto de entrada
└── index.css            # Estilos globais
```

## 🎨 Design e Interface

- **Design Moderno:** Interface dark com gradientes
- **Responsivo:** Funciona perfeitamente em mobile e desktop
- **Animações:** Transições suaves e feedback visual
- **Acessibilidade:** Labels, foco visível, semântica HTML

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

3. **Acesse no navegador:**
```
http://localhost:5173
```

### Comandos Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Visualiza o build de produção

## 📚 Conceitos Aprendidos e Aplicados

### 1. Hooks
- ✅ useState para estado local
- ✅ useEffect para efeitos colaterais
- ✅ useContext para contexto global
- ✅ useMemo para otimização de valores
- ✅ useCallback para otimização de funções

### 2. Context API
- ✅ Criação de contexto
- ✅ Provider para compartilhar estado
- ✅ Hook customizado para acessar contexto
- ✅ Evitar prop drilling

### 3. Hooks Customizados
- ✅ Encapsular lógica reutilizável
- ✅ Separação de responsabilidades
- ✅ Código mais limpo e testável
- ✅ Reusabilidade entre componentes

### 4. Memoization
- ✅ React.memo para componentes
- ✅ useMemo para valores
- ✅ useCallback para funções
- ✅ Otimização de performance

### 5. Boas Práticas
- ✅ Componentes pequenos e focados
- ✅ Separação de lógica e apresentação
- ✅ Nomes descritivos e claros
- ✅ Comentários e documentação
- ✅ Estrutura organizada de pastas
- ✅ Tratamento de erros

## 🔍 Detalhes de Implementação

### Persistência de Dados
Os dados são automaticamente salvos no `localStorage` através do hook `useLocalStorage`. Toda vez que a lista de tarefas é modificada, os dados são sincronizados.

### Otimização de Renderizações
Você pode abrir o console do navegador e ver quando cada componente renderiza. Graças ao uso de `React.memo`, `useMemo` e `useCallback`, as renderizações são minimizadas.

### Filtragem Inteligente
O hook `useFilteredTodos` utiliza `useMemo` para garantir que a filtragem só seja recalculada quando necessário, melhorando significativamente a performance.

## 🎯 Objetivos Alcançados

✅ **Funcionalidade Principal:** Todas as operações CRUD funcionando perfeitamente  
✅ **Hooks:** useState, useEffect utilizados extensivamente  
✅ **Context API:** Estado global gerenciado com Context  
✅ **Hooks Customizados:** 3 hooks customizados criados e utilizados  
✅ **Memoization:** useMemo, useCallback e React.memo aplicados corretamente  
✅ **localStorage:** Dados persistidos automaticamente  
✅ **Performance:** Aplicação otimizada com renderizações mínimas  
✅ **UI/UX:** Interface moderna, responsiva e intuitiva  

## 🚀 Possíveis Melhorias Futuras

- [ ] Adicionar testes unitários (Jest + React Testing Library)
- [ ] Implementar drag-and-drop para reordenar tarefas
- [ ] Adicionar categorias/tags às tarefas
- [ ] Implementar busca por texto
- [ ] Adicionar datas de vencimento
- [ ] Dark/Light theme toggle
- [ ] Exportar/Importar tarefas (JSON)
- [ ] Backend com API REST
- [ ] Autenticação de usuários

## 📖 Aprendizados

Este projeto demonstra como construir uma aplicação React moderna e performática utilizando:

1. **Arquitetura escalável** com separação clara de responsabilidades
2. **Estado global** gerenciado de forma eficiente com Context API
3. **Lógica reutilizável** através de hooks customizados
4. **Performance otimizada** com técnicas de memoization
5. **Persistência de dados** com localStorage
6. **UI/UX profissional** com design responsivo

## 👨‍💻 Autor

Desenvolvido como projeto educacional para demonstrar recursos avançados do React.

## 📄 Licença

Este projeto é livre para uso educacional.

---

**Desenvolvido com ⚛️ React e 💙**
