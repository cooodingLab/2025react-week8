import { useState, useEffect } from "react";
import { useParams } from "react-router";
// import axios from "axios";
import { currency } from "../../utils/filter";
// import { updateCart } from "../../slice/cartSlice";
import { useDispatch } from "react-redux";
import { createAsyncAddCart } from "../../slice/cartSlice";
import { getSingleProductApi } from "../../services/products";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const dispatch = useDispatch();

  const getProduct = async (id) => {
    try {
      // 在 getSingleProductApi
      const response = await getSingleProductApi(id);
      console.log(response.data.product);
      setProduct(response.data.product);
      // dispatch(updateCart(response.data.product));
    } catch (error) {
      console.error(error);
      alert("失敗");
    }
  };

  useEffect(() => {
    getProduct(id);
  },[id])

  const handleAddCart = (e, id, qty=1) => {
    e.preventDefault();
    dispatch(createAsyncAddCart({ id: product.id, qty: 1 }));
  };

  return (
    <div className="container">
      <div
        style={{
          minHeight: "400px",
          backgroundImage:
            `url(${product.imageUrl})`,
          backgroundPosition: "center center",
        }}
      ></div>
      <div className="row justify-content-between mt-4 mb-7">
        <div className="col-md-7">
          <h2 className="mb-0">{product.title}</h2>
          <p className="fw-bold">NT$ {currency(product.price)}</p>
          <p>
            {product.description}
          </p>
          <div className="my-4">
            <img
              src={product.imagesUrl}
              alt=""
              className="img-fluid mt-4"
            />
            
          </div>
          <div
            className="accordion border border-bottom border-top-0 border-start-0 border-end-0 mb-3"
            id="accordionExample"
          >
            <div className="card border-0">
              <div
                className="card-header py-4 bg-white border border-bottom-0 border-top border-start-0 border-end-0"
                id="headingOne"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
              >
                <div className="d-flex justify-content-between align-items-center pe-1">
                  <h4 className="mb-0">產品特色一</h4>
                  <i className="fas fa-minus"></i>
                </div>
              </div>
              <div
                id="collapseOne"
                className="collapse show"
                aria-labelledby="headingOne"
                data-bs-parent="#accordionExample"
              >
                <div className="card-body pb-5">
                  {product.content}
                </div>
              </div>
            </div>
            <div className="card border-0">
              <div
                className="card-header py-4 bg-white border border-bottom-0 border-top border-start-0 border-end-0"
                id="headingTwo"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
              >
                <div className="d-flex justify-content-between align-items-center pe-1">
                  <h4 className="mb-0">產品特色二</h4>
                  <i className="fas fa-plus"></i>
                </div>
              </div>
              <div
                id="collapseTwo"
                className="collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#accordionExample"
              >
                <div className="card-body pb-5">
                  {product.content}
                </div>
              </div>
            </div>
            <div className="card border-0">
              <div
                className="card-header py-4 bg-white border border-bottom-0 border-top border-start-0 border-end-0"
                id="headingThree"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
              >
                <div className="d-flex justify-content-between align-items-center pe-1">
                  <h4 className="mb-0">產品特色三</h4>
                  <i className="fas fa-plus"></i>
                </div>
              </div>
              <div
                id="collapseThree"
                className="collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#accordionExample"
              >
                <div className="card-body pb-5">
                  {product.content}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="input-group mb-3 border mt-3">
            <div className="input-group-prepend">
              <button
                className="btn btn-outline-dark rounded-0 border-0 py-3"
                type="button"
                id="button-addon1"
              >
                <i className="fas fa-minus"></i>
              </button>
            </div>
            <input
              type="text"
              className="form-control border-0 text-center my-auto shadow-none"
              placeholder=""
              aria-label="Example text with button addon"
              aria-describedby="button-addon1"
              value="1"
              onChange={() => {}}
            />
            <div className="input-group-append">
              <button
                className="btn btn-outline-dark rounded-0 border-0 py-3"
                type="button"
                id="button-addon2"
              >
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>
          <a
            href="#"
            className="btn btn-dark btn-block rounded-0 py-3"
            onClick={(e) => handleAddCart(e, product.id)}
          >
            加入購物車
          </a>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
