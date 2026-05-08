import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { initialPizzas } from '../../data/pizzas';   
import Header from '../common/Header';
import Footer from '../common/Footer';
import PizzaCard from '../pizza/PizzaCard';
import AddPizzaForm from '../pizza/AddPizzaForm';
import type{ Pizza } from '../../types';
import styles from './CatalogPage.module.css';

const CatalogPage = () => {
  const [pizzas, setPizzas] = useState<Pizza[]>(initialPizzas);
  const [searchTerm, setSearchTerm] = useState('');
  const user = useSelector((state: RootState) => state.user.user);

  const filteredPizzas = pizzas.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddPizza = (newPizza: Pizza) => {
    setPizzas([...pizzas, newPizza]);
  };

  const handleDeletePizza = (id: number) => {
    setPizzas(pizzas.filter(p => p.id !== id));
  };

  return (
    <>
      <Header />
      <main className={styles.main}>
        <input
          type="text"
          placeholder="Поиск пиццы..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />

        {user?.isAdmin && <AddPizzaForm onAdd={handleAddPizza} />}

        <div className={styles.catalog}>
          {filteredPizzas.map(pizza => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              onDelete={user?.isAdmin ? handleDeletePizza : undefined}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CatalogPage;