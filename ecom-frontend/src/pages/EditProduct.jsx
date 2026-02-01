import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { updateProduct } from "../api/productApi";
import { toast } from "react-toastify";

/* SAME CATEGORY MAP */
const CATEGORY_MAP = {
  Electronics: ["Mobiles", "Laptops", "Headphones", "Television", "AirConditioner"],
  Fashion: ["Men", "Women", "Kids", "Shoes", "Heels"],
  Beauty: ["Skincare", "Makeup", "Perfumes", "FaceCare", "BodyCare"],
  Accessories: ["Watches", "Bags", "Sunglasses", "Wallets", "Bracelet"],
  Toys: ["Kids", "Educational", "Action Figures", "Soft Toys"],
};

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");

  /* LOAD PRODUCT */
  useEffect(() => {
    axiosInstance.get(`/products/${id}`).then((res) => {
      setForm(res.data);
      setCategory(res.data.category || "");
      setSubCategory(res.data.subCategory || "");
    });
  }, [id]);

  if (!form) return <p>Loading...</p>;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    await updateProduct(id, {
      ...form,
      category,
      subCategory,
    });
    toast.success("Product updated");
    navigate("/admin");
  };

  return (
  <div className="edit-product-page">
    <div className="edit-product-card">
      <h2>Edit Product</h2>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Product Name"
      />

      <input
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        name="stockQuantity"
        value={form.stockQuantity}
        onChange={handleChange}
        placeholder="Stock Quantity"
      />

      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setSubCategory("");
        }}
      >
        <option value="">Select Category</option>
        {Object.keys(CATEGORY_MAP).map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {category && CATEGORY_MAP[category] && (
        <select
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
        >
          <option value="">Select SubCategory</option>
          {CATEGORY_MAP[category].map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      )}

      <input
        name="imageUrl"
        value={form.imageUrl}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <div className="image-preview">
        <img src={form.imageUrl} alt="preview" />
      </div>

      <button className="save-btn" onClick={save}>
        Save Changes
      </button>
    </div>
  </div>
  );
};

export default EditProduct;


