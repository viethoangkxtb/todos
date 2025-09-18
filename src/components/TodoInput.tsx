import type { RefObject } from "react"


interface Props {
  addTodo: (text: string) => boolean | void
  toggleAll: () => void
  allCompleted: boolean
  inputExpanded: boolean
  setInputExpanded: (v: boolean) => void
  inputRef: RefObject<HTMLInputElement | null>
  hasTodos: boolean
}

function TodoInput({
  addTodo,
  toggleAll,
  allCompleted,
  inputExpanded,
  setInputExpanded,
  inputRef,
  hasTodos
}: Props) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const ok = addTodo(e.currentTarget.value)
      if (ok) e.currentTarget.value = ''
    }
  }

  return (
    <div className="input-container">
      {hasTodos && (
        <div
          tabIndex={0}
          className={`chevron ${allCompleted ? 'all-completed' : 'not-all-completed'}`}
          onClick={e => {
            e.stopPropagation()
            toggleAll()
          }}
          onFocus={e => e.stopPropagation()}
        >
          ❯
        </div>
      )}
      <input
        ref={inputRef}
        className={`new-todo ${inputExpanded ? 'expanded' : ''}`}
        placeholder="What needs to be done?"
        onKeyDown={handleKeyDown}
        onFocus={() => setInputExpanded(true)}
        onBlur={() => setInputExpanded(false)}
      />
    </div>
  )
}
export default TodoInput
