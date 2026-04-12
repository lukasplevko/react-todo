import './todo-search.css';
import { useRef } from 'react';
interface TodoSearchProps {
  value: string,
  onChange: (text: string, reset?: boolean) => void
}
export function TodoSearch({ value, onChange }: TodoSearchProps) {

  const inputRef = useRef<HTMLInputElement>(null);

  function clearSearch() {
    onChange('');
    inputRef.current?.focus();
  }

  return (
    <div className="todo-search__container">
      <input ref={inputRef}
        type="text"
        name='search'
        placeholder="Search for todo.."
        value={value} className='todo-search' onChange={(e) => onChange(e.target.value)} />
      <button className="todo-search__reset-btn" disabled={value.length === 0} onClick={clearSearch}>Clear</button>
    </div>
  )
}
