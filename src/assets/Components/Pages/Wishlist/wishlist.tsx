import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import RecipeReviewCard from '../Homepage/SectionThree/Card/Card';
import { Header } from '../Homepage/Header/Header';
import { Footer } from '../Homepage/Footer/Footer';
import { RootState } from '../../../redux/app/store';
import { toggleWishList } from '../../../redux/features/wishListSlice';
import './wishlist.css';

interface ProductType {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  price: number;
  stock?: number;
  image?: string;
}

const Wishlist: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth);

  const allWishListItems = useSelector((state: RootState) => state.wishList.itemsByUser);
  const wishListItems: ProductType[] = user.id ? allWishListItems[user.id] ?? [] : [];

  const handleRemoveFromWishList = (item: ProductType) => {
    if (!user.id) return;
    dispatch(toggleWishList({ userId: user.id, product: item }));
  };

  return (
    <>
      <Header />
      <div className="fav-section">
        <div className="fav-section-center">
          <h2 style={{ textAlign: "center" }}>Bəyəndiklərim</h2>
          <div className="cards-container">
            {wishListItems.length > 0 ? (
              wishListItems.map((item) => (
                <RecipeReviewCard
                  key={item.id}
                  item={item}
                  onRemoveWishList={handleRemoveFromWishList}
                />
              ))
            ) : (
              <p>Bəyəndikləriniz yoxdur.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Wishlist;
