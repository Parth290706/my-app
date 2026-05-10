import "./CategoryFilter.css";
import {
  FaMugHot,
  FaIceCream,
  FaHamburger,
  FaPizzaSlice,
  FaCookie,
} from "react-icons/fa";

const categories = [
  {
    name: "All",
    icon: <FaMugHot />,
  },

  {
    name: "Coffee",
    icon: <FaMugHot />,
  },

  {
    name: "Desserts",
    icon: <FaIceCream />,
  },

  {
    name: "Burger",
    icon: <FaHamburger />,
  },

  {
    name: "Pizza",
    icon: <FaPizzaSlice />,
  },

  {
    name: "Snacks",
    icon: <FaCookie />,
  },
];

const CategoryFilter = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="category-container">

      {categories.map((category, index) => (
        <button
          key={index}
          className={`category-btn ${
            selectedCategory === category.name
              ? "active-category"
              : ""
          }`}
          onClick={() =>
            setSelectedCategory(category.name)
          }
        >
          {category.icon}
          {category.name}
        </button>
      ))}

    </div>
  );
};

export default CategoryFilter;