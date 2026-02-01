import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

/* CATEGORY + SUBCATEGORY MAP */
const CATEGORY_MAP = {
  Electronics: ["All", "Mobiles", "Laptops", "Headphones", "Television", "AirConditioner"],
  Fashion: ["All", "Men", "Women", "Kids", "Shoes", "Heels"],
  Beauty: ["All", "Skincare", "Makeup", "Perfumes", "FaceCare", "BodyCare"],
  Accessories: ["All", "Watches", "Bags", "Sunglasses", "Wallets", "Bracelet"],
  Toys: ["All", "Kids", "Educational", "Action Figures", "Soft Toys"],
};

const categories = ["All", "Electronics", "Fashion", "Beauty", "Accessories", "Toys"];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");

  const [searchParams] = useSearchParams();

  /* FETCH PRODUCTS */
  useEffect(() => {
    axiosInstance.get("/products").then((res) => setProducts(res.data));
  }, []);

  /* READ CATEGORY FROM URL */
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
      setSelectedSubCategory("All");
    }
  }, [searchParams]);

  /* FILTER LOGIC */
  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== "All" && p.category !== selectedCategory) {
      return false;
    }

    if (selectedSubCategory !== "All" && p.subCategory !== selectedSubCategory) {
      return false;
    }

    return true;
  });

  /* 🔐 ADD TO CART LOGIN CHECK */
  const addToCart = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.info("Please login to add items to cart");
      window.location.href = "/login";
      return;
    }

    try {
      await axiosInstance.post("/cart/add", {
        productId,
        quantity: 1,
      });
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to cart");
    } catch (err) {
      console.error(err);
      toast.warning("Failed to add to cart");
    }
  };

  return (
    <div className="products-page">
      {/* CATEGORY BAR */}
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => {
              setSelectedCategory(cat);
              setSelectedSubCategory("All");
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SUBCATEGORY BAR */}
      {selectedCategory !== "All" && CATEGORY_MAP[selectedCategory] && (
        <div className="subcategory-bar">
          {CATEGORY_MAP[selectedCategory].map((sub) => (
            <button
              key={sub}
              className={selectedSubCategory === sub ? "active" : ""}
              onClick={() => setSelectedSubCategory(sub)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p style={{ padding: 20 }}>No products found</p>
        ) : (
          filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <div className="image-box">
                <img
                  src={p.imageUrl || "https://via.placeholder.com/300"}
                  alt={p.name}
                />
              </div>

              <h4>{p.name}</h4>
              <p className="brand">{p.brand}</p>
              <p className="price">₹{p.price}</p>

              <button onClick={() => addToCart(p.id)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;





