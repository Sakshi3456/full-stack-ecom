import { useState } from "react";
import { createProduct } from "../api/productApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

/* CATEGORY → SUBCATEGORY MAP */
const categoryMap = {
  Electronics: ["All", "Mobiles", "Laptops", "Headphones" ,"Television", "AirConditioner"],
  Fashion: ["All", "Men", "Women", "Kids" ,"Shoes", " Heels"],
  Beauty: ["All", "Skincare", "Makeup", "Perfumes", "FaceCare", " BodyCare"],
  Accessories: ["All", "Watches", "Bags", "Sunglasses", " Wallets" , "Bracelet"],
  Toys: ["All", "Kids", "Educational", "Action Figures","Soft Toys"],
};

const AddProduct = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    category: "",
    subCategory: "",
    brand: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 Handle category change (reset subcategory)
  const handleCategoryChange = (e) => {
    setForm({
      ...form,
      category: e.target.value,
      subCategory: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createProduct({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity),
        category: form.category,
        subCategory: form.subCategory,
        brand: form.brand,
        imageUrl: form.imageUrl,
      });

      toast.success("Product saved successfully");
      navigate("/admin");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Product not saved. Check backend validation."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px" }}>
      <h2>Add Product</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
        <input
          name="name"
          placeholder="Product Name"
          required
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          required
          onChange={handleChange}
        />

        <input
          name="stockQuantity"
          type="number"
          placeholder="Stock Quantity"
          required
          onChange={handleChange}
        />

        {/* CATEGORY */}
        <select
          name="category"
          value={form.category}
          required
          onChange={handleCategoryChange}
        >
          <option value="">Select Category</option>
          {Object.keys(categoryMap).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* SUBCATEGORY */}
        {form.category && (
          <select
            name="subCategory"
            value={form.subCategory}
            required
            onChange={handleChange}
          >
            <option value="">Select Subcategory</option>
            {categoryMap[form.category].map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        )}

        <input
          name="brand"
          placeholder="Brand"
          required
          onChange={handleChange}
        />

        <input
          name="imageUrl"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="3"
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;


