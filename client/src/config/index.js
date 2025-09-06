export const registerFormControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [
      { id: "books", label: "Academic Books" },
      { id: "electronics", label: "Electronics & Gadgets" },
      { id: "stationery", label: "Stationery & Supplies" },
      { id: "essentials", label: "Campus Essentials" },
      { id: "dorm", label: "Dorm & Living" },
    ],
  },
  {
    label: "Condition",
    name: "brand",
    componentType: "select",
    options: [
      { id: "new", label: "New" },
      { id: "like-new", label: "Like New" },
      { id: "good", label: "Good" },
      { id: "fair", label: "Fair" },
      { id: "used", label: "Used" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

export const shoppingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Home",
    path: "/shop/home",
  },
  {
    id: "products",
    label: "Products",
    path: "/shop/listing",
  },
  {
    id: "wishlist",  // Add this wishlist item
    label: "Wishlist",
    path: "/shop/wishlist",
  },

  {
    id: "books",
    label: "Books",
    path: "/shop/listing",
  },
  {
    id: "electronics",
    label: "Electronics",
    path: "/shop/listing",
  },
  {
    id: "stationery",
    label: "Stationery",
    path: "/shop/listing",
  },
  {
    id: "essentials",
    label: "Campus Essentials",
    path: "/shop/listing",
  },
  {
    id: "dorm",
    label: "Dorm & Living",
    path: "/shop/listing",
  },
  {
    id: "search",
    label: "Search",
    path: "/shop/search",
  },
];

export const categoryOptionsMap = {
  books: "Academic Books",
  electronics: "Electronics & Gadgets",
  stationery: "Stationery & Supplies",
  essentials: "Campus Essentials",
  dorm: "Dorm & Living",
};

export const brandOptionsMap = {
  new: "New",
  "like-new": "Like New",
  good: "Good",
  fair: "Fair",
  used: "Used",
};

export const filterOptions = {
  category: [
    { id: "books", label: "Academic Books" },
    { id: "electronics", label: "Electronics & Gadgets" },
    { id: "stationery", label: "Stationery & Supplies" },
    { id: "essentials", label: "Campus Essentials" },
    { id: "dorm", label: "Dorm & Living" },
  ],
  brand: [
    { id: "new", label: "New" },
    { id: "like-new", label: "Like New" },
    { id: "good", label: "Good" },
    { id: "fair", label: "Fair" },
    { id: "used", label: "Used" },
  ],
};

export const sortOptions = [
  { id: "price-lowtohigh", label: "Price: Low to High" },
  { id: "price-hightolow", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Pincode",
    name: "pincode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your pincode",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Notes",
    name: "notes",
    componentType: "textarea",
    placeholder: "Enter any additional notes",
  },
];