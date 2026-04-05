import { adminApi, api, API_PATH } from "./api";
import axios from "axios";

export const getProductsApi = (page = 1, category) => {
  return api.get(`/api/${API_PATH}/products`, {
    params: {
      page,
      category: category === "all" ? undefined : category,
    },
  });
};

// getProduct
export const getSingleProductApi = (id) => {
  return api.get(`/api/${API_PATH}/product/${id}`);
};

export const getAdminProductsApi = (page = 1, category) => {
  return adminApi.get(`/api/${API_PATH}/admin/products`, {
    params: {
      page,
      category: category === "all" ? undefined : category,
    },
  });
};
