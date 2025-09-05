import { useState } from 'react';
import '../App.css';
import useLocalStorage from '../hooks/useLocalStorage';
import ItemCard from './ItemCard';


function TodoList() {
  type TodoItem = {
    text: string;
  };

  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useLocalStorage<TodoItem[]>('myItems', []);

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      addItem();
    }
  };

  const addItem = () => {
    if (inputValue.trim()) {
      setItems([...items, { text: inputValue.trim() }]);
      setInputValue('');
    }
  };

    const deleteItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };


  return (
    <>
      <h1>Список вещей</h1>
      
      <div className='input-container'>
        <input 
          className='input'
          type="text" 
          placeholder='Что добавить?'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button className='add-button' onClick={addItem}>
          Добавить
        </button>
      </div>

      <div>
        {items.map((item, index) => (
           <ItemCard 
            key={index}
            text={item.text}
            onDelete={() => deleteItem(index)}
          />
        ))}
      </div>
    </>
  );
}

export default TodoList;