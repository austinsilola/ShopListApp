import axios from 'axios';

const API_URL = 'http://localhost:3000/shopping-list';

export const fetchShoppingList = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addShoppingItem = async (itemData) => {
  const response = await axios.post(API_URL, itemData);
  return response.data;
};

export const updateShoppingItem = async (itemId, updatedData) => {
  const response = await axios.put(`${API_URL}/${itemId}`, updatedData);
  return response.data;
};

export const deleteShoppingItem = async (itemId) => {
  const response = await axios.delete(`${API_URL}/${itemId}`);
  return response.data;
};