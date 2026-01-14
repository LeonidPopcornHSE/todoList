import { useSelector } from 'react-redux';
import AddTodo from './components/AddTodo';
import SearchBar from './components/SearchBar';
import TodoItem from './components/TodoItem';
import { selectFilteredTodos } from './features/todoSlice';
import './App.css';

function App() {
  // Используем селектор для получения отфильтрованных задач
  const filteredTodos = useSelector(selectFilteredTodos);
  const todos = useSelector(state => state.todos.todos);
  const filter = useSelector(state => state.todos.filter);
  
  return (
    <div className="App">
      <header className="app-header">
        <h1>Список задач</h1>
      </header>

      <div className="controls-container">
        <AddTodo />
        <SearchBar />
      </div>

      <div className="todo-list-container">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p className="empty-message">
              {filter ? 'По вашему запросу ничего не найдено' : 'Задачи отсутствуют. Добавьте первую!'}
            </p>
          </div>
        ) : (
          <div className="todo-list">
            {filteredTodos.map(todo => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        )}
      </div>

      <div className="stats-container">
        <div className="stat-item">
          <span className="stat-label">Всего задач:</span>
          <span className="stat-value">{todos.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Выполнено:</span>
          <span className="stat-value">
            {todos.filter(t => t.completed).length} ({todos.length > 0 ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0}%)
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Активных:</span>
          <span className="stat-value">{todos.filter(t => !t.completed).length}</span>
        </div>
      </div>
      
      <footer className="app-footer">
        <p>ToDo App © 2026 · React + Redux Toolkit</p>
      </footer>
    </div>
  );
}

export default App;