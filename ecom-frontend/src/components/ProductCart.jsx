const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="product-card">
      <img
        src={product.imageUrl || "https://via.placeholder.com/300"}
        alt={product.name}
      />

      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="price">₹{product.price}</p>
      </div>

      <button onClick={() => onAdd(product.id)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

