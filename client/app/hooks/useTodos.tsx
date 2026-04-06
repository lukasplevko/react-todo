import { useState } from "react";
export interface ITodoItem {
  id: string,
  text: string,
  due: string,
  done: boolean
}

interface IUseTodos {
  todos: ITodoItem[],
  search: string,
  filterTodos: (term: string) => void,
  toggleTodos: (todoId: string) => void
  addNewTodo: (newTodo: Partial<ITodoItem>) => void
}


export function useTodos(): IUseTodos {
  const [search, setSearch] = useState('');
  const [filteredTodos, setFilteredTodos] = useState<ITodoItem[]>([]);
  const [todos, setTodos] = useState(new Map<string, ITodoItem>());

  const toggleTodos = (id: string) => {
    const todo = todos.get(id);
    if (!todo) return;
    todo.done = !todo.done;
    todos.set(todo.id, todo);
    setTodos(todos);
    filterTodos(search)
  }
  const filterTodos = (term: string, reset = false) => {
    setSearch(term);
    const result = search.length > 2 && !reset ? todos.values().filter(todo => todo.text.toLowerCase().includes(search.toLowerCase())) : todos.values();
    setFilteredTodos(Array.from(result));
  }

  const addNewTodo = (newTodo: Partial<ITodoItem>) => {
    newTodo.id = crypto.randomUUID();
    todos.set(newTodo.id, newTodo as ITodoItem);
    setTodos(todos);
    filterTodos(search);
  }
  return {
    todos: filteredTodos,
    search,
    filterTodos,
    toggleTodos,
    addNewTodo
  }
}
