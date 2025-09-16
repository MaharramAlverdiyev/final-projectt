import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import RecipeReviewCard from '../Homepage/SectionThree/Card/Card';
import { Header } from '../Homepage/Header/Header';
import { Footer } from '../Homepage/Footer/Footer';
import { RootState } from '../../../redux/app/store';
import { toggleBasket } from '../../../redux/features/basketSlice';
import './basket.css';

interface ProductType {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  price: number;
  stock?: number;
  image?: string;
}

const Basket: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth);

  const allBasketItems = useSelector((state: RootState) => state.basket.itemsByUser);
  const basketItems: ProductType[] = user.id ? allBasketItems[user.id] ?? [] : [];

  const handleRemoveFromBasket = (item: ProductType) => {
    if (!user.id) return;
    dispatch(toggleBasket({ userId: user.id, product: item }));
  };

  return (
    <>
      <Header />
      <div className="basket-section">
        <div className="basket-section-center">
          <h2 style={{ textAlign: "center" }}>Səbətim</h2>
          <div className="cards-container">
            {basketItems.length > 0 ? (
              basketItems.map((item) => (
                <RecipeReviewCard
                  key={item.id}
                  item={item}
                  onRemoveBasket={handleRemoveFromBasket}
                />
              ))
            ) : (
              <p>Səbətiniz boşdur.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Basket;
