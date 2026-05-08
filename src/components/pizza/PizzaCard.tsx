import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import type { RootState } from '../../store';
import type { Pizza } from '../../types';
import styles from './PizzaCard.module.css';

interface Props {
  pizza: Pizza;
  onDelete?: (id: number) => void;
}

const PizzaCard = ({ pizza, onDelete }: Props) => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.user);

  return (
    <div className={styles.card}>
      <div className={styles.image}>🍕</div>
      <h3>{pizza.name}</h3>
      <p>{pizza.description}</p>
      <div className={styles.info}>
        <strong>{pizza.price}  Тг</strong> • ⭐ {pizza.rating}
      </div>

      {user ? (
        <button onClick={() => dispatch(addToCart(pizza as any))} className={styles.addBtn}>
          В корзину
        </button>
      ) : (
        <button disabled className={styles.disabledBtn}>Войдите, чтобы заказать</button>
      )}

      {user?.isAdmin && onDelete && (
        <button onClick={() => onDelete(pizza.id)} className={styles.deleteBtn}>Удалить</button>
      )}
    </div>
  );
};

export default PizzaCard;