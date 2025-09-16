import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { SlBasket } from "react-icons/sl";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishList } from '../../../../../redux/features/wishListSlice';
import { toggleBasket } from '../../../../../redux/features/basketSlice';
import { RootState } from '../../../../../redux/app/store';
import './card.css';

interface ProductType {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  price: number;
  stock?: number;
  image?: string;
  text?: string;
}

interface Props {
  item: ProductType;
  onRemoveWishList?: (item: ProductType) => void;
  onRemoveBasket?: (item: ProductType) => void;
}

const RecipeReviewCard: React.FC<Props> = ({ item, onRemoveWishList, onRemoveBasket }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth);

  const wishListItems = useSelector((state: RootState) =>
    user?.id ? state.wishList.itemsByUser[user.id] ?? [] : []
  );

  const basketItems = useSelector((state: RootState) =>
    user?.id ? state.basket.itemsByUser[user.id] ?? [] : []
  );

  const isWished = wishListItems.some(w => w.id === item.id);
  const isBasket = basketItems.some(b => b.id === item.id);

  const handleToggleWishList = () => {
    if (!user.id) return;
    dispatch(toggleWishList({ userId: user.id, product: item }));
  };

  const handleToggleBasket = () => {
    if (!user.id) return;
    dispatch(toggleBasket({ userId: user.id, product: item }));
  };

  const handleGoToDetail = () => navigate(`/detail/${item.id}`);

  return (
    <Card sx={{ maxWidth: 407 }} className="card" style={{ boxShadow: "10px 10px 20px yellow" }}>
      <CardHeader
        title={<span onClick={handleGoToDetail} style={{ cursor: 'pointer' }}>{item.name}</span>}
        subheader={item.brand}
        className="card-tittle"
      />
      <CardMedia
        component="img"
        image={item.image}
        alt={item.name}
        sx={{ width: '100%', objectFit: 'cover', height: '200px', padding: '10px' }}
        onClick={handleGoToDetail}
        style={{ cursor: 'pointer' }}
      />
      <CardContent>
        <Typography>Qiymət: {item.price} ₼</Typography>
        <Typography>Məhsulun sayı: {item.stock}</Typography>
        <Typography>Kateqoriya: {item.category}</Typography>
        <div className="star">
          <span><FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt /></span>
          <span>(4.5)</span>
        </div>
        {item.text && <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.text}</Typography>}
      </CardContent>

      <div className="fav-basket">
        {onRemoveWishList ? (
          <div onClick={() => onRemoveWishList(item)} className="fav" style={{ color: "white" }}>
            <IoHeart className="fav-icon" /> Bəyənməkdən çıxart!
          </div>
        ) : (
          <div onClick={handleToggleWishList} className="fav">
            {isWished ? <><IoHeart className="fav-icon" /> Bəyənildi!</> : <><IoHeartOutline className="fav-icon" /> Bəyən!</>}
          </div>
        )}

        {onRemoveBasket ? (
          <div onClick={() => onRemoveBasket(item)} className="baskett" style={{ color: "white" }}>
            <SlBasket className="basket-icon" /> Səbətdən çıxart!
          </div>
        ) : (
          <div onClick={handleToggleBasket} className="baskett">
            {isBasket ? <><SlBasket className="basket-icon" /> Səbətə əlavə olundu!</> : <><SlBasket className="basket-icon" /> Səbətə əlavə et!</>}
          </div>
        )}
      </div>
    </Card>
  );
};

export default RecipeReviewCard;
