import type { ITodoItem } from '../../hooks/useTodos';
import './todo-item.css';
interface ITodoItemProp {
  todoItem: ITodoItem,
  updateItem: (item: ITodoItem) => void;
  onEditItem: (item: ITodoItem) => void;
}
export function TodoItem({ todoItem, updateItem, onEditItem }: ITodoItemProp) {
  const toggleItem = () => {
    const updated: ITodoItem = { ...todoItem, done: !todoItem.done }
    updateItem(updated);
  }
  const editItem = () => {
    const item = { ...todoItem };
    onEditItem(item);
  }

  return (
    <li className={`todo-item ${todoItem.done ? 'todo-item--done' : ''} todo-item--hover`} onClick={() => toggleItem()}>
      <header className='todo-item__header'>
        <span className={`todo-item__heading`}>{todoItem.text}</span>
        <button className='todo-item__edit-button' onClick={(e) => {
          e.stopPropagation();
          editItem()
        }
        }>Edit</button>
      </header>

    </li>
  )
}
