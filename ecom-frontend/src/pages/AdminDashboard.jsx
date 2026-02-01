import { useEffect, useState } from "react";
import {
  getAllProductsAdmin,
  toggleProductStatus,
} from "../api/productApi";
import { useNavigate } from "react-router-dom";


const PAGE_SIZE = 5;

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  const loadProducts = () => {
    getAllProductsAdmin().then((res) => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleToggle = (id) => {
    toggleProductStatus(id).then(loadProducts);
  };

  // 🔍 SEARCH (SAFE)
  const filtered = products.filter((p) =>
    `${p.name || ""} ${p.category || ""} ${p.subCategory || ""} ${p.brand || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // 📄 PAGINATION
  const start = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin – Products</h2>

      {/* TOP BAR */}
      <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
        <button onClick={() => navigate("/admin/add-product")}>
          ➕ Add Product
        </button>

        <input
          placeholder="Search by name, brand, category..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ flex: 1, padding: 8 }}
        />
      </div>

      {/* TABLE */}
      <table width="100%" border="1" cellPadding="8">
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((p) => (
            <tr
              key={p.id}
              style={{
                backgroundColor: p.isActive ? "#fff" : "#f8d7da",
              }}
            >
              {/* IMAGE */}
              <td>
                <img
                  src={p.imageUrl || "https://via.placeholder.com/60"}
                  alt={p.name}
                  width="60"
                />
              </td>

              {/* NAME */}
              <td>{p.name}</td>

              {/* CATEGORY → SUBCATEGORY */}
              <td>
                {p.category}
                {p.subCategory ? ` → ${p.subCategory}` : ""}
              </td>

              {/* PRICE */}
              <td>₹{p.price}</td>

              {/* STOCK */}
              <td>{p.stockQuantity}</td>

              {/* STATUS */}
              <td>{p.isActive ? "ACTIVE" : "INACTIVE"}</td>

              {/* ACTIONS */}
              <td>
                <button
                  onClick={() =>
                    navigate(`/admin/edit-product/${p.id}`)
                  }
                >
                  Edit
                </button>

                <button
                  style={{ marginLeft: 5 }}
                  onClick={() => handleToggle(p.id)}
                >
                  {p.isActive ? "Disable" : "Enable"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={{ marginTop: 15 }}>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{
              marginRight: 5,
              fontWeight: page === i + 1 ? "bold" : "normal",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;




