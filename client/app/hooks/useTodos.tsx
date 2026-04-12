import { useMemo, useState } from "react";
export interface ITodoItem {
  id: string,
  text: string,
  due: string,
  done: boolean
}

interface IUseTodos {
  todos: ITodoItem[],
  search: string,
  updateSearch: (term: string) => void,
  filterTodos: (term: string) => ITodoItem[],
  updateItem: (item: ITodoItem) => void
  addEditTodo: (item: ITodoItem) => void
}


export function useTodos(): IUseTodos {
  const [search, setSearch] = useState('');
  const [todos, setTodos] = useState(new Map<string, ITodoItem>());

  const updateItem = (item: ITodoItem) => {
    const newTodos = new Map(todos);
    if (!newTodos.has(item.id)) return;
    newTodos.set(item.id, { ...item });
    setTodos(newTodos);
  }

  const filterTodos = (term: string = '', reset = false) => {
    const result = term.length > 2 && !reset ? todos.values().filter(todo => todo.text.toLowerCase().includes(term.toLowerCase())) : todos.values();
    return Array.from(result);
  }
  const addEditTodo = (todo: ITodoItem) => {
    if (todo.id === "") addNewItem(todo);
    else updateItem(todo);
  }
  const addNewItem = (newTodo: Partial<ITodoItem>) => {
    const newTodos = new Map(todos);
    newTodo.id = crypto.randomUUID();
    newTodos.set(newTodo.id, newTodo as ITodoItem);
    setTodos(newTodos);
  }
  const updateSearch = (term: string) => {
    const validated = term.trimStart();
    setSearch(validated);
  }
  const filteredTodos = useMemo(() => filterTodos(search), [todos, search])
  return {
    todos: filteredTodos,
    search,
    updateSearch,
    filterTodos,
    updateItem,
    addEditTodo
  }
}
