import React from 'react';
import { Header } from '../Homepage/Header/Header';
import { useSelector, useDispatch } from 'react-redux';
import RecipeReviewCard from '../Homepage/SectionThree/Card/Card';
import { Footer } from '../Homepage/Footer/Footer';
import { RootState } from '../../../redux/app/store';
import { toggleWishList } from '../../../redux/features/wishListSlice';
import './wishlist.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth);
  const wishListItems = user.id ? useSelector((state: RootState) => state.wishList.itemsByUser[user.id] ?? []) : [];

  const handleRemoveFromWishList = (item: any) => {
    if (!user.id) return;
    dispatch(toggleWishList({ userId: user.id, product: item }));
  };

  return (
    <>
      <Header />
      <div className='fav-section'>
        <div className="fav-section-center">
          <h2 style={{ textAlign: "center" }}>Bəyəndiklərim</h2>
          <div className="cards-container">
            {wishListItems.length > 0 ? (
              wishListItems.map((item) => (
                <RecipeReviewCard
                  key={item.id}
                  item={item}
                  onRemoveWishList={handleRemoveFromWishList} // çıxart düyməsini aktiv edir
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
