import './todo-layout.css'
export function TodoLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="todo-layout">
      {children}
    </section>
  )
}
