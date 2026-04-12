import { useState, type FormEvent, type SubmitEventHandler } from "react";
import type { ITodoItem } from "../../hooks/useTodos"
import './add-edit-todo.css';
interface IAddEditTodoProps {
  addEditTodo: (todo: ITodoItem) => void,
  closeDialog: () => void,
  initialData: ITodoItem | null
}
const defaultData: ITodoItem = {
  id: "",
  text: "",
  due: "",
  done: false
}
export function AddEditTodo({ addEditTodo, initialData, closeDialog }: IAddEditTodoProps) {
  const [form, setForm] = useState<ITodoItem>(initialData ?? defaultData)

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    addEditTodo(form);
    closeDialog();
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let { name, type, checked, value } = event.target;
    const isCheckbox = type === 'checkbox';
    let val: string | boolean = isCheckbox ? checked : value;
    setForm((prev) => ({ ...prev, [name]: val }));
  }

  return (
    <aside className="add-edit-todo">
      <form onSubmit={handleSubmit}>
        <label className="input-col">
          Text
          <input value={form.text} type="text" name="text" required autoFocus onChange={handleChange} />
        </label>
        <label className="input-col">
          Due date
          <input value={form.due} type="date" name="due" onChange={handleChange} />
        </label>

        <label className="input-row">
          Done
          <input checked={form.done} type="checkbox" name="done" onChange={handleChange} />
        </label>
        <button type="submit" className='btn'>Add</button>
      </form>
    </aside>
  )

}
