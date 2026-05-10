const products = [

  /* ===== Coffee ===== */

  {
    id: 1,
    name: "Cappuccino",
    description:
      "Rich espresso blended with creamy milk foam.",
    price: 249,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,
    name: "Cold Coffee",
    description:
      "Chilled coffee topped with chocolate cream.",
    price: 199,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    name: "Espresso",
    description:
      "Strong and bold espresso shot for coffee lovers.",
    price: 179,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 4,
    name: "Latte",
    description:
      "Smooth latte with creamy steamed milk.",
    price: 269,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 5,
    name: "Mocha",
    description:
      "Chocolate flavored coffee with whipped cream.",
    price: 289,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1200&auto=format&fit=crop",
  },

  /* ===== Burgers ===== */

  {
    id: 6,
    name: "Cheese Burger",
    description:
      "Loaded burger with cheese and crispy veggies.",
    price: 299,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 7,
    name: "Chicken Burger",
    description:
      "Juicy grilled chicken burger with sauces.",
    price: 349,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 8,
    name: "Double Patty Burger",
    description:
      "Double patty burger with extra cheese.",
    price: 399,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 9,
    name: "Veggie Burger",
    description:
      "Healthy vegetable burger with crispy patty.",
    price: 259,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 10,
    name: "Spicy Burger",
    description:
      "Hot & spicy burger for spice lovers.",
    price: 319,
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1200&auto=format&fit=crop",
  },

  /* ===== Pizza ===== */

  {
    id: 11,
    name: "Farmhouse Pizza",
    description:
      "Cheesy pizza with fresh toppings and herbs.",
    price: 499,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 12,
    name: "Margherita Pizza",
    description:
      "Classic cheese pizza with tomato sauce.",
    price: 449,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 13,
    name: "Pepperoni Pizza",
    description:
      "Loaded with delicious pepperoni slices.",
    price: 599,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 14,
    name: "Paneer Pizza",
    description:
      "Indian style paneer pizza with spicy sauce.",
    price: 529,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 15,
    name: "Cheese Burst Pizza",
    description:
      "Extra cheesy pizza with burst crust.",
    price: 649,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1200&auto=format&fit=crop",
  },

  /* ===== Desserts ===== */

  {
    id: 16,
    name: "Chocolate Brownie",
    description:
      "Soft chocolate brownie with choco syrup.",
    price: 179,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 17,
    name: "Ice Cream Sundae",
    description:
      "Vanilla ice cream with chocolate topping.",
    price: 199,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 18,
    name: "Red Velvet Cake",
    description:
      "Creamy red velvet layered cake.",
    price: 249,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 19,
    name: "Donuts",
    description:
      "Colorful soft donuts with sweet glaze.",
    price: 159,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 20,
    name: "Chocolate Pastry",
    description:
      "Soft pastry layered with chocolate cream.",
    price: 189,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
  },

  /* ===== Snacks ===== */

  {
    id: 21,
    name: "French Fries",
    description:
      "Crispy golden fries with spicy seasoning.",
    price: 149,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 22,
    name: "Garlic Bread",
    description:
      "Toasted garlic bread with cheese.",
    price: 179,
    category: "Snacks",
    image:
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  {
    id: 23,
    name: "Nachos",
    description:
      "Loaded nachos with cheese and salsa.",
    price: 229,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 24,
    name: "Sandwich",
    description:
      "Grilled sandwich with fresh veggies.",
    price: 199,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 25,
    name: "Pasta",
    description:
      "Creamy white sauce pasta with herbs.",
    price: 349,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
  },

];

export default products;