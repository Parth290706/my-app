import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Cart from "../pages/Cart/Cart";

const AppRoutes = () => {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/cart"
        element={<Cart />}
      />

    </Routes>
  );
};

export default AppRoutes;