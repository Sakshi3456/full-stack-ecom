import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const goToCategory = (category) => {
    navigate(`/products?category=${category}`);
  };

  return (
    <div className="home">

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-text">
          <span className="tag">TRENDY COLLECTION</span>
          <h1>
            Shop Smart. <br /> Live Better.
          </h1>
          <p>
            Discover fashion, electronics, beauty & more at best prices.
          </p>

          <Link to="/products" className="btn-primary">
            Shop Now
          </Link>
        </div>

        <img
          src="https://i.pinimg.com/736x/d0/09/41/d0094109ba547754e2401dc5530121d1.jpg"
          alt="Hero Banner"
        />
      </section>

      {/* ================= FEATURES ================= */}
      <section className="features">
        <Feature title="Free Shipping" desc="Orders above ₹999" />
        <Feature title="24/7 Support" desc="Always here to help" />
        <Feature title="Best Offers" desc="Up to 50% off" />
        <Feature title="Easy Returns" desc="7-day return policy" />
      </section>

      {/* ================= FASHION ================= */}
      <section className="category-section">
        <h2>Fashion</h2>
        <div className="category-grid">
          <CategoryCard
            title="Men"
            img="https://i.pinimg.com/1200x/4c/c2/7f/4cc27f780f5ef8c4de0f2a1f4471b296.jpg"
            onClick={() => goToCategory("Fashion")}
          />
          <CategoryCard
            title="Women"
            img="https://images.unsplash.com/photo-1520975916090-3105956dac38"
            onClick={() => goToCategory("Fashion")}
          />
          <CategoryCard
            title="Shoes"
            img="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            onClick={() => goToCategory("Fashion")}
          />
        </div>
      </section>

      {/* ================= ELECTRONICS ================= */}
      <section className="category-section">
        <h2>Electronics</h2>
        <div className="category-grid">
          <CategoryCard
            title="Mobiles"
            img="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
            onClick={() => goToCategory("Electronics")}
          />
          <CategoryCard
            title="Laptops"
            img="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
            onClick={() => goToCategory("Electronics")}
          />
          <CategoryCard
            title="Headphones"
            img="https://i.pinimg.com/1200x/57/71/2f/57712f7c1014b09b3a76437adb471a98.jpg"
            onClick={() => goToCategory("Electronics")}
          />
        </div>
      </section>

      {/* ================= ACCESSORIES ================= */}
      <section className="category-section">
        <h2>Accessories</h2>
        <div className="category-grid">
          <CategoryCard
            title="Watches"
            img="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            onClick={() => goToCategory("Accessories")}
          />
          <CategoryCard
            title="Bags"
            img="https://images.unsplash.com/photo-1593032465175-481ac7f401a0"
            onClick={() => goToCategory("Accessories")}
          />
          <CategoryCard
            title="Sunglasses"
            img="https://images.unsplash.com/photo-1511499767150-a48a237f0083"
            onClick={() => goToCategory("Accessories")}
          />
        </div>
      </section>

      {/* ================= TOYS ================= */}
      <section className="category-section">
        <h2>Toys</h2>
        <div className="category-grid">
          <CategoryCard
            title="Kids Toys"
            img="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8"
            onClick={() => goToCategory("Toys")}
          />
          <CategoryCard
            title="Educational Toys"
            img="https://images.unsplash.com/photo-1581235720704-06d3acfcb36f"
            onClick={() => goToCategory("Toys")}
          />
          <CategoryCard
            title="Action Figures"
            img="https://images.unsplash.com/photo-1596464716127-f2a82984de30"
            onClick={() => goToCategory("Toys")}
          />
        </div>
      </section>

      {/* ================= BEAUTY ================= */}
      <section className="category-section">
        <h2>Beauty</h2>
        <div className="category-grid">
          <CategoryCard
            title="Skincare"
            img="https://images.unsplash.com/photo-1556228720-195a672e8a03"
            onClick={() => goToCategory("Beauty")}
          />
          <CategoryCard
            title="Makeup"
            img="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
            onClick={() => goToCategory("Beauty")}
          />
          <CategoryCard
            title="Perfumes"
            img="https://i.pinimg.com/736x/12/8f/94/128f940217ef4498d44fca10d10c7b6c.jpg"
            onClick={() => goToCategory("Beauty")}
          />
        </div>
      </section>

    </div>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const Feature = ({ title, desc }) => (
  <div className="feature-card">
    <h4>{title}</h4>
    <p>{desc}</p>
  </div>
);

const CategoryCard = ({ title, img, onClick }) => (
  <div className="category-card" onClick={onClick}>
    <img src={img} alt={title} />
    <h4>{title}</h4>
  </div>
);

export default Home;



