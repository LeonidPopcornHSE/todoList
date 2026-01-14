import Icon from '@mdi/react';
import { mdiPlus } from '@mdi/js';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todoSlice';

const AddTodo = () => {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            dispatch(addTodo(input));
            setInput('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="add-todo-form">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Введите новую задачу..."
                className="todo-input"
            />
            <button type="submit" className="add-button"> <Icon path={mdiPlus} size={1} /> </button>
        </form>
    );
};

export default AddTodo;