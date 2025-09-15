import '../Header/header.css';
import logo from "../../../Images/logo.png";
import { CiFacebook } from "react-icons/ci";
import { SlSocialInstagram } from "react-icons/sl";
import { LiaTelegram } from "react-icons/lia";
import { FaTiktok, FaSearch, FaRegHeart } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { SlBasket } from "react-icons/sl";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { setActiveItem } from '../../../../redux/features/menuSlice';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProduct } from '../../../../redux/features/productSlice';
import { RootState } from '../../../../redux/store';
import { logout } from '../../../../redux/features/authSlice';
import { TbLogout } from "react-icons/tb";

interface Product {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    stock: number;
    image: string;
}

export const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const activeItem = useSelector((state: RootState) => state.menu.activeItem);
    const menuItems = useSelector((state: RootState) => state.menu.value);
    const products = useSelector((state: RootState) => state.product.products);
    const wishListItems = useSelector((state: RootState) => state.wishList.items);
    const basketItems = useSelector((state: RootState) => state.basket.items);
    const user = useSelector((state: RootState) => state.auth); // ✅ auth state
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

    useEffect(() => {
        dispatch(getProduct());
    }, [dispatch]);

    useEffect(() => {
        const filtered = products.filter((product) =>
            product.name.toLowerCase().startsWith(searchQuery.toLowerCase())
        );
        setFilteredProducts(filtered);
    }, [searchQuery, products]);

    return (
        <header>
            {/* Üst header */}
            <div className="up-header">
                <div className="up-header-social">
                    <a href=""><CiFacebook /></a>
                    <a href=""><SlSocialInstagram /></a>
                    <a href=""><LiaTelegram /></a>
                    <a href=""><FaTiktok /></a>
                </div>
                <div className="up-header-hamburger">
                    <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <div className="burger-line"></div>
                        <div className="burger-line"></div>
                        <div className="burger-line"></div>
                    </div>
                </div>
            </div>

            {/* Aşağı header */}
            <div className="down-header">
                <div onClick={() => navigate("/")} className="logo">
                    <img src={logo} alt="" />
                    <h1 className='logo-text'>QARABAGH <br /> PERFUMERY</h1>
                </div>

                {/* Search bar */}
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
                    {searchQuery && filteredProducts.length > 0 && (
                        <div className="search-results">
                            <ul>
                                {filteredProducts.map((product) => (
                                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }} key={product.id}>
                                        <li>{product.name}</li>
                                    </Link>
                                ))}
                            </ul>
                        </div>
                    )}
                    {searchQuery && filteredProducts.length === 0 && (
                        <div className="search-results">
                            <p>Uyğun məhsul tapılmadı.</p>
                        </div>
                    )}
                </div>

                {/* Favorit / Login / Basket */}
                <div className="login-basket">
                    <div onClick={() => navigate("/wishlist")} className="favorite">
                        <FaRegHeart />
                        <p>Bəyəndiklərim</p>
                        {wishListItems?.length > 0 && <div className="count">{wishListItems.length}</div>}
                    </div>

                    {/* ✅ Login və istifadəçi adı + drop-down */}
                    <div className="login-basket" style={{ position: "relative" }}>
                        <div
                            onClick={() => user.loggedIn ? setIsUserMenuOpen(!isUserMenuOpen) : navigate("/login")}
                            style={{ display: "flex", cursor: "pointer" }}
                        >
                            <VscAccount />
                            <p>{user.loggedIn ? user.name : "Hesabım"}</p>
                        </div>

                        {isUserMenuOpen && user.loggedIn && (
                            <div className="user-dropdown" style={{
                                position: "absolute",
                                top: "70px",
                                backgroundColor: "#fff",
                                border: "1px solid #ccc",
                                borderRadius: "5px",
                                width: "150px",
                                zIndex: 100
                            }}>
                                <p
                                    style={{ padding: "10px", cursor: "pointer" }}
                                    onClick={() => { navigate(`/user/${user.id}`); setIsUserMenuOpen(false); }}
                                >
                                    Profilim
                                </p>
                                <p
                                    style={{ padding: "10px", cursor: "pointer", color: "red", display:'flex', alignItems:'center', gap:'10px' }}
                                    onClick={() => { dispatch(logout()); setIsUserMenuOpen(false); navigate("/login"); }}
                                >
                                    Çıxış <TbLogout />
                                </p>
                            </div>
                        )}
                    </div>

                    <div onClick={() => navigate("/your-basket")} className="basket">
                        <SlBasket />
                        <p>Səbət</p>
                       {basketItems?.length > 0 && <div className="countt">{basketItems.length}</div>}
                    </div>
                </div>
            </div>

            {/* Navbar */}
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

            {/* Brendlər */}
            <div className="nav-bar-header">
                <p>Brendlər:</p>
                <nav className="navbar-header">
                    <ul className="navbar-header-ul">
                        {menuItems.map((item) => (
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

            {/* Mobile menu */}
            {isMobileMenuOpen && (
                <div className="mobile-menu">
                    <ul>
                        <li>
                            Brendlər:
                            <ul className="mobile-submenu">
                                {menuItems.map((item) => (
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
