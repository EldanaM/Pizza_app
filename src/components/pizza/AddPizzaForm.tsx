import { useState } from 'react';
import type{ Pizza } from '../../types';
import styles from './AddPizzaForm.module.css';

interface Props {
  onAdd: (pizza: Pizza) => void;
}

const AddPizzaForm = ({ onAdd }: Props) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.5');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price) return;

    const newPizza: Pizza = {
      id: Date.now(),
      name,
      description,
      price: Number(price),
      rating: Number(rating),
    };

    onAdd(newPizza);
    setName('');
    setDescription('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Добавить новую пиццу (только для Admin)</h3>
      <input type="text" placeholder="Название пиццы" value={name} onChange={e => setName(e.target.value)} required />
      <textarea placeholder="Описание" value={description} onChange={e => setDescription(e.target.value)} required />
      <input type="number" placeholder="Цена" value={price} onChange={e => setPrice(e.target.value)} required />
      <input type="number" step="0.1" placeholder="Рейтинг" value={rating} onChange={e => setRating(e.target.value)} />
      <button type="submit">Добавить в каталог</button>
    </form>
  );
};

export default AddPizzaForm;