import type { ITodoItem } from '../../hooks/useTodos';
import './todo-item.css';
interface ITodoItemProp {
  todoItem: ITodoItem,
  toggleItem: (itemId: string) => void;
}
export function TodoItem({ todoItem, toggleItem }: ITodoItemProp) {
  return (
    <li className={`todo-item ${todoItem.done ? 'todo-item--done' : ''} todo-item--hover`} onClick={() => toggleItem(todoItem.id)}>
      <header className='todo-item__header'>
        <span className={`todo-item__heading`}>{todoItem.text}</span>
        <span className='todo-item__created-date'>{new Date(Date.now()).toLocaleString()}</span>
      </header>
    </li>
  )
}
