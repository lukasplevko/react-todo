import { TodoItems } from "./components/TodoItems/TodoItems";
import { TodoLayout } from "./components/TodoLayout/TodoLayout";
import { TodoSearch } from "./components/TodoSearch/TodoSearch";
import { useTodos } from "./hooks/useTodos";

export function App() {
  const { todos, toggleTodos, addNewTodo, search, filterTodos } = useTodos();
  return (
    <TodoLayout>
      <TodoSearch value={search} onChange={filterTodos} />
      <TodoItems todos={todos} toggleItem={toggleTodos} addNewTodo={addNewTodo} />
    </TodoLayout>

  )
}

