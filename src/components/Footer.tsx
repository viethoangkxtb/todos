import type { Filter } from "../App"


interface Props {
  filter: Filter
  setFilter: (f: Filter) => void
  remainingCount: number
  clearCompleted: () => void
}

function Footer({ filter, setFilter, remainingCount, clearCompleted }: Props) {
  return (
    <div className="footer">
      <span className="todo-count">
        {remainingCount} item{remainingCount !== 1 ? 's' : ''} left!
      </span>

      <div className="filters">
        <button
          className={filter === 'all' ? 'selected' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={filter === 'active' ? 'selected' : ''}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={filter === 'completed' ? 'selected' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <button className="clear-completed" onClick={clearCompleted}>
        Clear completed
      </button>
    </div>
  )
}
export default Footer
