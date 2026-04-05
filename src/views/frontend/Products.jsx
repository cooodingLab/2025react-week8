import { useEffect, useState } from "react";
import axios from "axios";
import { currency } from "../../utils/filter";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router";
import { getProductsApi } from "../../services/products";
import { getAdminProductsApi } from "../../services/products";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;


const Products = () => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [categories, setCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('all');
  const navigate = useNavigate();
  

  const getAllProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/${API_PATH}/products/all`,);
      console.log(response.data.products);
      const result = [
        'all',
        ...new Set(response.data.products.map(product => product.category)),
      ];
      setCategories(result);
    } catch (error) {
      console.error(error);
      alert("失敗");
    }
  };

  const getProducts = async (page = 1, category) => {
    try {
      // const response = await axios.get(`${API_BASE}/api/${API_PATH}/products`,
      //   {
      //     params:{
      //       page,
      //       category:category === 'all' ? undefined:category,
      //     }
      //   }
      // );
      const response = await getProductsApi(page, category);
      // const response = await getAdminProductsApi(page, category);
      console.log(response.data.products);
      setProducts(response.data.products);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
      alert("失敗");
    }
  };

  useEffect(() => {
    getAllProducts();
    getProducts(1, currentCategory);
  }, [currentCategory]);

  const handleViewDetail = (e, id) => {
    e.preventDefault();
    navigate(`/product/${id}`);
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light justify-content-center border border-start-0 border-end-0 border-top border-bottom">
        <div className="navbar-nav flex-row overflow-auto navbar-custom-scroll">
          {
            categories.map(category => (
              <a key={category} className={`nav-item nav-link text-nowrap px-2 
                ${currentCategory === category && "active"}`} 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentCategory(category);
                }}
              >
                {category}
              </a>
            ))
          }
        </div>
      </nav>
      <div className="container mt-md-5 mt-3 mb-7">
        <div className="row">
          {/* 產品列表 */}
          {
            products.map(product => (
              <div className="col-md-3" key={product.id}>
                <div className="card border-0 mb-4 position-relative position-relative">
                  <img
                    src={product.imageUrl}
                    className="card-img-top rounded-0 custom-frame"
                    alt="..."
                  />
                  <a href="#" className="text-dark">
                    <i
                      className="far fa-heart position-absolute"
                      style={{ right: "16px", top: "16px" }}
                    ></i>
                  </a>
                  <div className="card-body p-0">
                    <h4 className="mb-0 mt-3">
                      <a href="#"
                        onClick={(e) => handleViewDetail(e, product.id)}
                      >
                        {product.title}
                      </a>
                    </h4>
                    <p className="card-text text-muted mb-0">
                      {product.category}
                    </p>
                    <p className="text-muted mt-3">NT$ {currency(product.price)}</p>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
        
        <Pagination pagination={pagination} onChangePage={getProducts} />
      </div>
    </>
  );
};

export default Products;
