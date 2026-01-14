import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    todos: [
        { id: 1, text: 'Изучить React', completed: false },
        { id: 2, text: 'Сделать ToDo приложение', completed: false },
        { id: 3, text: 'Разобраться с Redux', completed: false },
        { id: 4, text: 'Добавить поиск', completed: false },
        { id: 5, text: 'Сделать адаптивный дизайн', completed: false }
    ],
    filter: ''
};

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        // Добавление задачи
        addTodo: (state, action) => {
            const newTodo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            };
            state.todos.push(newTodo);
        },

        // Удаление задачи
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },

        // Переключение статуса выполнения
        toggleTodo: (state, action) => {
            const todo = state.todos.find(t => t.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },

        // Редактирование задачи
        editTodo: (state, action) => {
            const { id, newText } = action.payload;
            const todo = state.todos.find(t => t.id === id);
            if (todo) {
                todo.text = newText;
            }
        },

        // Установка фильтра для поиска
        setFilter: (state, action) => {
            state.filter = action.payload;
        }
    }
});

// Селектор для получения отфильтрованных задач
export const selectFilteredTodos = (state) => {
  const { todos, filter } = state.todos;
  if (!filter) return todos;
  
  return todos.filter(todo => 
    todo.text.toLowerCase().includes(filter.toLowerCase())
  );
};

export const { addTodo, deleteTodo, toggleTodo, editTodo, setFilter } = todoSlice.actions;

export default todoSlice.reducer;