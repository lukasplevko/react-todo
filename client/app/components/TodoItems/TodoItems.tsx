import { useState } from 'react'
import type { ITodoItem } from '../../hooks/useTodos'
import { AddNewTodo } from '../AddNewTodo/AddNewTodo'
import { TodoItem } from '../TodoItem/TodoItem'
import './todo-items.css'
interface ITodoItemProps {
  todos: ITodoItem[],
  toggleItem: (itemId: string) => void,
  addNewTodo: (item: Partial<ITodoItem>) => void
}
export function TodoItems({ todos, toggleItem, addNewTodo }: ITodoItemProps) {
  const [addNew, setAddNew] = useState(false);
  return (
    <section className='todo-items'>
      <header>
        <a className="btn todo-items-btn" onClick={() => setAddNew(!addNew)}>Add new</a>
      </header>

      <ul className="todo-items__list">
        {todos.map((todoItem) => <TodoItem todoItem={todoItem} toggleItem={toggleItem} key={todoItem.id} />)}
      </ul>
      {addNew && <AddNewTodo addNewTodo={addNewTodo} />}
    </section>
  )
}
