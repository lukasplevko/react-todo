import type { ITodoItem } from "../../hooks/useTodos"
import './add-new-todo.css';
interface IAddNewTodoProps {
  addNewTodo: (formData: Partial<ITodoItem>) => void
}
interface INewTodoItemForm extends Partial<ITodoItem> {

}
export function AddNewTodo({ addNewTodo }: IAddNewTodoProps) {
  const form: INewTodoItemForm = {
    text: "",
    due: "",
    done: false
  }
  function submit(formData: FormData) {
    if (!formData.get('text')) throw new Error('Missing text');
    if (!formData.get('due')) throw new Error('Missing due date');
    form.text = formData.get('text')?.toString();
    form.due = formData.get('due')?.toString();
    form.done = Boolean(formData.get('done')?.toString());
    addNewTodo(form);
  }
  return (
    <aside className="add-new-todo">
      <form action={submit}>
        <label className="input-col">
          Text
          <input type="text" name="text" autoFocus />
        </label>
        <label className="input-col">
          Due date
          <input type="date" name="due" />
        </label>

        <label className="input-row">
          Done
          <input type="checkbox" name="done" />
        </label>
        <button type="submit" className='btn'>Add</button>
      </form>

    </aside>
  )

}
