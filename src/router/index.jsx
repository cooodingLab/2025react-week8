import { createHashRouter } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

import Home from "../views/frontend/Home";
import FrontendLayout from "../layout/FrontendLayout";
import Products from "../views/frontend/Products";
import SingleProduct from "../views/frontend/SingleProduct";
import Cart from "../views/frontend/Cart";
import Checkout from "../views/frontend/Checkout";
import CheckoutSuccess from "../views/frontend/CheckoutSuccess";
import NotFound from "../views/frontend/NotFound";
import Login from "../views/Login";
import AdminProducts from "../views/admin/AdminProducts";
import AdminOrders from "../views/admin/AdminOrders";
import AdminLayout from "../layout/AdminLayout";



export const router = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path:'product',
        element: <Products />,
      },
      {
        path:'product/:id',
        element: <SingleProduct />,
      },
      {
        path:'cart',
        element: <Cart />,
      },
      {
        path:'checkout',
        element: <Checkout />,
      },
      {
        path:'checkout-success',
        element: <CheckoutSuccess />,
      },
      {
        path: 'login',
        element: <Login />,
      },
    ],
  },
  {
    // --- 後台路由區塊 ---
    path: '/admin', // 後台的根目錄
    element: (
        // 透過 ProtectedRoute 進行權限攔截，未登入或 Token 失效會被擋下並導向登入頁
        <ProtectedRoute>
            <AdminLayout />
        </ProtectedRoute>
    ),
    children: [
        {
            path: 'product',
            element: <AdminProducts />,
        },
        {
            path: 'order',
            element: <AdminOrders />,
        }
    ]
  },
  {
      // --- 錯誤處理 ---
      path: '*', // 萬用字元：當使用者輸入了上面沒有定義的網址時
      element: <NotFound />, // 顯示 404 找不到頁面
  },
]);