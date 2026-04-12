import { TodoItems } from "./components/TodoItems/TodoItems";
import { TodoLayout } from "./components/TodoLayout/TodoLayout";
import { TodoSearch } from "./components/TodoSearch/TodoSearch";
import { useTodos } from "./hooks/useTodos";

export function App() {
  const { todos, updateItem, search, updateSearch, addEditTodo } = useTodos();
  return (
    <TodoLayout>
      <TodoSearch value={search} onChange={updateSearch} />

      <TodoItems
        todos={todos}
        updateItem={updateItem}
        addEditTodo={addEditTodo} />

    </TodoLayout>

  )
}

