import React, { useEffect, useState } from 'react';
import { getShoppingList, addShoppingItem, updateShoppingItem, deleteShoppingItem } from '../api/shoppingListApi';
import ShoppingItem from './ShoppingItem';

const ShoppingList: React.FC = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    const fetchShoppingList = async () => {
      const data = await getShoppingList();
      setItems(data);
    };

    fetchShoppingList();
  }, []);

  const handleAddItem = async () => {
    if (newItem.trim()) {
      const addedItem = await addShoppingItem({ name: newItem, purchased: false });
      setItems([...items, addedItem]);
      setNewItem('');
    }
  };

  const handleUpdateItem = async (id: number, updatedData: { purchased: boolean }) => {
    const updatedItem = await updateShoppingItem(id, updatedData);
    setItems(items.map(item => (item.id === id ? updatedItem : item)));
  };

  const handleDeleteItem = async (id: number) => {
    await deleteShoppingItem(id);
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h2>Shopping List</h2>
      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Add a new item"
      />
      <button onClick={handleAddItem}>Add</button>
      <ul>
        {items.map(item => (
          <ShoppingItem
            key={item.id}
            item={item}
            onUpdate={handleUpdateItem}
            onDelete={handleDeleteItem}
          />
        ))}
      </ul>
    </div>
  );
};

export default ShoppingList;