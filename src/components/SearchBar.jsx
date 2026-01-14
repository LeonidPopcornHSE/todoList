import Icon from '@mdi/react';
import { mdiClose } from '@mdi/js';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/todoSlice';

const SearchBar = () => {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.todos.filter);

  const handleSearchChange = (e) => {
    dispatch(setFilter(e.target.value.toLowerCase()));
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Поиск задач..."
        value={filter}
        onChange={handleSearchChange}
        className="search-input"
      />
      {filter && (
        <button 
          onClick={() => dispatch(setFilter(''))}
          className="clear-search"
          title="Очистить поиск"
        >
          <Icon path={mdiClose} size={1} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;