import React from 'react';

interface ShoppingItemProps {
  item: {
    id: number;
    name: string;
    purchased: boolean;
  };
  onTogglePurchased: (id: number) => void;
  onDelete: (id: number) => void;
}

const ShoppingItem: React.FC<ShoppingItemProps> = ({ item, onTogglePurchased, onDelete }) => {
  return (
    <div className="shopping-item">
      <span
        style={{ textDecoration: item.purchased ? 'line-through' : 'none' }}
        onClick={() => onTogglePurchased(item.id)}
      >
        {item.name}
      </span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
};

export default ShoppingItem;