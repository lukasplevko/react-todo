import { useState } from 'react'
import type { ITodoItem } from '../../hooks/useTodos'
import { AddEditTodo } from '../AddEditTodo/AddEditTodo'
import { TodoItem } from '../TodoItem/TodoItem'
import './todo-items.css'
interface ITodoItemProps {
  todos: ITodoItem[],
  updateItem: (item: ITodoItem) => void,
  addEditTodo: (item: ITodoItem) => void
}
export function TodoItems({ todos, updateItem, addEditTodo }: ITodoItemProps) {
  const [isEdit, setIsEdit] = useState(false);
  const [item, setItem] = useState<ITodoItem | null>(null);
  const onEditItem = (item: ITodoItem) => {
    setItem(item);
    setIsEdit(true);
  }
  const onCloseDialog = () => {
    setIsEdit(false);
  }
  return (
    <section className='todo-items'>
      <header>
        <a className="btn todo-items-btn" onClick={() => setIsEdit(!isEdit)}>Add new</a>
      </header>

      <ul className="todo-items__list">
        {todos.map((todoItem) => <TodoItem
          todoItem={todoItem}
          onEditItem={onEditItem}
          updateItem={updateItem}
          key={todoItem.id} />)}
      </ul>
      {isEdit && <AddEditTodo closeDialog={onCloseDialog} addEditTodo={addEditTodo} initialData={item} />}
    </section>
  )
}
