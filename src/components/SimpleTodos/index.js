import {useState} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

// Pre-filled code (already given by CCBP)
const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

// Your component
const SimpleTodo = props => {
  // Use the prop from tests if available, else fallback to the pre-filled list
  const {initialTodosList: todosFromProps} = props
  const [todos, setTodos] = useState(todosFromProps || initialTodosList)

  // Delete todo by id
  const deleteTodo = id => {
    const updatedTodos = todos.filter(todo => todo.id !== id)
    setTodos(updatedTodos)
  }

  return (
    <div className="simple-todos-container">
      <h1 className="app-heading">Simple Todos</h1>
      <ul className="todos-list">
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
        ))}
      </ul>
    </div>
  )
}

export default SimpleTodo
