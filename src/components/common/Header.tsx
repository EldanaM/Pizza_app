import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { login, logout, loadUserFromStorage } from '../../store/userSlice';
import styles from './Header.module.css';

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.user);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  const handleLogout = () => dispatch(logout());

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>🍕 PizzaApp</div>

        <nav className={styles.nav}>
          {user ? (
            <>
              <span>Привет, {user.login}!</span>
              <button onClick={handleLogout}>Выйти</button>
              <a href="/cart" className={styles.cartLink}>🛒 Корзина</a>
            </>
          ) : (
            <button onClick={() => setShowLoginModal(true)}>Войти</button>
          )}
        </nav>
      </div>

      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
    </header>
  );
};

const LoginModal = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useDispatch();
  const [loginValue, setLoginValue] = useState('');  
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginValue && password) {            
      const isAdmin = loginValue === 'admin' && password === 'admin';
      dispatch(login({ login: loginValue, isAdmin }));
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h3>Вход в аккаунт</h3>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Логин" 
            value={loginValue}                          
            onChange={e => setLoginValue(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <button type="submit">Войти</button>
          <button type="button" onClick={onClose}>Отмена</button>
        </form>
        <small>Для администратора: <b>admin / admin</b></small>
      </div>
    </div>
  );
};

export default Header;