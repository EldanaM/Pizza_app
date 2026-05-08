import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../../store/cartSlice';
import styles from './Cart.module.css';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = () => {
    alert(` Заказ успешно оформлен!\n\nИтого: ${total} ₽\nСпасибо за заказ! `);
  };

  return (
    <div className={styles.cart}>
      <h2> Ваша корзина</h2>
      
      {cartItems.length === 0 ? (
        <p>Корзина пока пуста</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <span>{item.name}</span>
              <div className={styles.quantity}>
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              </div>
              <span>{item.price * item.quantity} ₽</span>
              <button onClick={() => dispatch(removeFromCart(item.id))} className={styles.removeBtn}>✕</button>
            </div>
          ))}
          <h3>Итого: {total} ₽</h3>
          <button onClick={handleOrder} className={styles.orderBtn}>Оформить заказ</button>
        </>
      )}
    </div>
  );
};

export default Cart;