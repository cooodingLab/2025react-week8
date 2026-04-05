import { use, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { createAsyncGetCart } from "../slice/cartSlice";

function Header() {
    const carts = useSelector((state) => state.cart.carts);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(createAsyncGetCart());
    }, [dispatch]);

    return(
        <div className="bg-white sticky-top">
        <div className="container">
            <nav className="navbar px-0 navbar-expand-lg navbar-light bg-white">
            <Link 
                className="navbar-brand position-absolute" to="/"
                style={{
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                }}
            >
                PAWS & WHISKERS
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse bg-white custom-header-md-open" id="navbarNav">
                <ul className="navbar-nav">
                <li className="nav-item active">
                    <Link 
                        className="nav-link ps-0" 
                        to="/product">
                            產品列表
                    </Link>
                </li>
                <li className="nav-item">
                    <Link 
                        className="nav-link" 
                        to="/login">
                            後台登入
                    </Link>
                </li>
                </ul>
            </div>
            <div className="d-flex">
                <Link to="./wishlist.html"><i className="bi bi-heart-fill me-5"></i></Link>
                <Link to="/cart" className="position-relative">
                    <i className="bi bi-cart"></i>
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                            {carts.length > 0 && <span className="cart-count">{carts.length}</span>}
                        </span>
                </Link>
            </div>
            </nav>
        </div>
        </div>
    )
}

export default Header;