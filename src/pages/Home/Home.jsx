import "./Home.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import ProductCard from "../../components/ProductCard/ProductCard";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";

import products from "../../data/products";

import { useCart } from "../../context/CartContext";

import { useState } from "react";

const Home = () => {

  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  /* ===== Filter Products ===== */

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (item) =>
            item.category === selectedCategory
        );

  return (
    <>

      <Navbar />

      <div className="home-page">

        {/* ===== Hero Section ===== */}

        <section className="hero-section">

          <div className="hero-overlay">

            <h1>
              Cash N' Crush
            </h1>

            <p>
              Premium Cafe Experience
            </p>

            <a href="#menu">
              Explore Menu
            </a>

          </div>

        </section>

        {/* ===== Menu Section ===== */}

        <section
          className="menu-section"
          id="menu"
        >

          <div className="menu-heading">

            <h2>
              Our Special Menu
            </h2>

            <p>
              Crafted with love & premium ingredients
            </p>

          </div>

          {/* ===== Category Filter ===== */}

          <CategoryFilter
            selectedCategory={
              selectedCategory
            }
            setSelectedCategory={
              setSelectedCategory
            }
          />

          {/* ===== Product Grid ===== */}

          <div className="products-grid">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />

            ))}

          </div>

        </section>

      </div>

      <Footer />

    </>
  );
};

export default Home;