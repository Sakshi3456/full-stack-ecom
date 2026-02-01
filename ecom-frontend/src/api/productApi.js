import axiosInstance from "./axiosInstance";

// USER / PUBLIC
export const getAllProducts = () =>
  axiosInstance.get("/products");

export const searchProducts = (keyword) =>
  axiosInstance.get(`/products/search?keyword=${keyword}`);

export const getProductsByCategory = (category) =>
  axiosInstance.get(`/products/category/${category}`);

// ADMIN – get all products
export const getAllProductsAdmin = () => {
  return axiosInstance.get("/products/admin/all");
};

// ADMIN – update product
export const updateProduct = (id, product) => {
  return axiosInstance.put(`/products/${id}`, product);
};


// ADMIN – create product
export const createProduct = (product) => {
  return axiosInstance.post("/products", product);
};

// ADMIN – toggle active/inactive
export const toggleProductStatus = (id) => {
  return axiosInstance.patch(`/products/${id}/toggle-status`);
};

