import Icon from '@mdi/react';
import { mdiClose } from '@mdi/js';
import { mdiPencil } from '@mdi/js';
import { mdiContentSave } from '@mdi/js';
import { mdiDelete } from '@mdi/js';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import { deleteTodo, toggleTodo, editTodo } from '../features/todoSlice';

const TodoItem = ({ todo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const dispatch = useDispatch();

    const handleSave = () => {
        if (editText.trim()) {
            dispatch(editTodo({ id: todo.id, newText: editText }));
            setIsEditing(false);
        }
    };

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="todo-checkbox"
            />

            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="edit-input"
                        autoFocus
                    />
                    <button onClick={handleSave} className="save-button"><Icon path={mdiContentSave} size={1} /></button>
                    <button onClick={() => setIsEditing(false)} className="cancel-button"><Icon path={mdiClose} size={1} /></button>
                </>
            ) : (
                <>
                    <span className="todo-text" onDoubleClick={() => setIsEditing(true)}>
                        {todo.text}
                    </span>
                    <button onClick={() => setIsEditing(true)} className="edit-button"><Icon path={mdiPencil} size={1} /></button>
                    <button onClick={() => dispatch(deleteTodo(todo.id))} className="delete-button"><Icon path={mdiDelete} size={1} /></button>
                </>
            )}
        </div>
    );
};

export default TodoItem;