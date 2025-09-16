import '../Header/header.css';
import logo from "../../../Images/logo.png";
import { CiFacebook } from "react-icons/ci";
import { SlSocialInstagram, SlBasket } from "react-icons/sl";
import { LiaTelegram } from "react-icons/lia";
import { FaTiktok, FaSearch, FaRegHeart } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { MdKeyboardArrowDown } from "react-icons/md";
import { TbLogout } from "react-icons/tb";
import { useDispatch, useSelector } from 'react-redux';
import { setActiveItem } from '../../../../redux/features/MenuSlice';
import { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProduct } from '../../../../redux/features/productSlice';
import { logout } from '../../../../redux/features/authSlice';
import { toggleBasket } from '../../../../redux/features/basketSlice';
import {
    selectProducts,
    selectMenuItems,
    selectActiveItem,
    selectWishListItemsByUser,
    selectBasketItemsByUser,
    selectUser
} from '../../../../redux/features/selector';
import { RootState, AppDispatch } from '../../../../redux/app/store';

// Məhsul tipi
export interface ProductType {
    id: string;
    name: string;
    brand?: string;
    category?: string;
    price: number;
    stock?: number;
    image?: string;
    text?: string;
}

export const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>(); // ✅ düzəliş
    const user = useSelector(selectUser);
    const activeItem = useSelector(selectActiveItem);
    const menuItems = useSelector(selectMenuItems);
    const products = useSelector(selectProducts);
    const wishListItems = useSelector(selectWishListItemsByUser(user?.id || ""));
    const basketItems = useSelector(selectBasketItemsByUser(user?.id || ""));
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        dispatch(getProduct()); // ✅ artıq error vermir
    }, [dispatch]);

    const filteredProducts: ProductType[] = useMemo(() => {
        if (!searchQuery) return [];
        return products.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, products]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!(event.target as HTMLElement).closest(".login-basket")) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    const handleToggleBasket = (product: ProductType) => {
        if (user?.id) {
            dispatch(toggleBasket({ userId: user.id, product }));
        }
    };

    return (
        <header>
            <div className="up-header">
                <div className="up-header-social">
                    <a href="#"><CiFacebook /></a>
                    <a href="#"><SlSocialInstagram /></a>
                    <a href="#"><LiaTelegram /></a>
                    <a href="#"><FaTiktok /></a>
                </div>
                <div className="up-header-hamburger">
                    <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <div className="burger-line"></div>
                        <div className="burger-line"></div>
                        <div className="burger-line"></div>
                    </div>
                </div>
            </div>
            <div className="down-header">
                <div onClick={() => navigate("/")} className="logo">
                    <img src={logo} alt="Logo" />
                    <h1 className='logo-text'>QARABAGH <br /> PERFUMERY</h1>
                </div>
                <div className="search-bar-container">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Öz ətrini axtar..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ outline: 'none' }}
                        />
                        <div className="search-button"><FaSearch /></div>
                    </div>
                    {searchQuery && (
                        <div className="search-results">
                            {filteredProducts.length > 0 ? (
                                <ul>
                                    {filteredProducts.map((product) => (
                                        <li key={product.id}>
                                            <Link
                                                to={`/product/${product.id}`}
                                                onClick={() => setSearchQuery("")}
                                                style={{ textDecoration: 'none', color: 'inherit' }}
                                            >
                                                {product.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>Uyğun məhsul tapılmadı.</p>
                            )}
                        </div>
                    )}
                </div>
                <div className="login-basket">
                    <div onClick={() => navigate("/wishlist")} className="favorite">
                        <FaRegHeart />
                        <p>Bəyəndiklərim</p>
                        <div className="count">{wishListItems?.length || 0}</div>
                    </div>
                    <div className="account" style={{ position: "relative" }}>
                        <div
                            onClick={() => user.loggedIn ? setIsUserMenuOpen(!isUserMenuOpen) : navigate("/login")}
                            className='account-main'
                        >
                            <VscAccount />
                            <p>{user.loggedIn ? user.name : "Daxil olun"}</p>
                        </div>
                        {isUserMenuOpen && user.loggedIn && (
                            <div className="user-dropdown">
                                <p onClick={() => { navigate(`/user/${user.id}`); setIsUserMenuOpen(false); }}>Profilim</p>
                                <p onClick={() => { dispatch(logout()); setIsUserMenuOpen(false); navigate("/login"); }} style={{ color: 'red', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    Çıxış <TbLogout />
                                </p>
                            </div>
                        )}
                    </div>
                    <div onClick={() => navigate("/your-basket")} className="basket">
                        <SlBasket />
                        <p>Səbət</p>
                        <div className="countt">{basketItems?.length || 0}</div>
                    </div>
                </div>
            </div>
            <div className="nav-bar-header">
                <nav className='navbar-header-two'>
                    <ul>
                        <li>Haqqımızda<MdKeyboardArrowDown /></li>
                        <li>Bloq<MdKeyboardArrowDown /></li>
                        <li>Kampaniyalar<MdKeyboardArrowDown /></li>
                        <li>Dəstək<MdKeyboardArrowDown /></li>
                    </ul>
                </nav>
            </div>
            <div className="nav-bar-header">
                <p>Brendlər:</p>
                <nav className="navbar-header">
                    <ul className="navbar-header-ul">
                        {menuItems?.map((item) => (
                            <li
                                className="menuTitles"
                                key={item.id}
                                onMouseEnter={() => dispatch(setActiveItem(item.id))}
                                onMouseLeave={() => dispatch(setActiveItem(null))}
                            >
                                <span>{item.title}</span>
                                {activeItem === item.id && (
                                    <div className="menuItems">
                                        <ul className="menuItems-ul">
                                            {item.items.map((subItem, index) => (
                                                <li className="menuItems-li" key={index}>{subItem}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
                <p>Bütün brendlər</p>
            </div>
            {isMobileMenuOpen && (
                <div className="mobile-menu">
                    <ul>
                        <li>Brendlər:
                            <ul className="mobile-submenu">
                                {menuItems?.map((item) => (
                                    <li key={item.id}>
                                        {item.title}
                                        <ul>
                                            {item.items.map((subItem, i) => (
                                                <li key={i}>{subItem}</li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
};
