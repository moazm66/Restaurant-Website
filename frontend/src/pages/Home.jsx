import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, ChefHat, Heart } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";

const featured = [
  {
    id: 1,
    name: "Smash House Burger",
    categoryName: "Burgers",
    description: "Double smashed beef, cheddar, pickles & our secret sauce.",
    price: 245,
    rating: 4.9,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
  },
  {
    id: 2,
    name: "Truffle Cream Pasta",
    categoryName: "Italian",
    description: "Silky parmesan cream, mushrooms and a hint of truffle.",
    price: 285,
    rating: 4.8,
    imageUrl:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
  },
  {
    id: 3,
    name: "Crispy Chicken Bowl",
    categoryName: "Healthy",
    description: "Golden chicken, fresh greens, avocado and sesame dressing.",
    price: 220,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A LITTLE JOY IN EVERY BITE</span>
          <h1>
            Good food.
            <br />
            <em>Great</em> mood.
          </h1>

          <p>
            From comfort-food classics to fresh new favourites, find your next
            delicious moment at TastHub.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/menu">
              Explore menu <ArrowUpRight size={18} />
            </Link>
            <a className="text-link" href="#featured">
              Discover our dishes
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <i>👨🏽‍🍳</i>
              <i>👩🏻‍🍳</i>
              <i>🧑🏾‍🍳</i>
            </div>
            <span>
              <b>Freshly prepared</b>
              <br />
              with love, every day
            </span>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-blob"></div>
          <img
            className="hero-food"
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200"
            alt="A colourful table of delicious food"
          />
          <div className="floating-note note-one">✦ Fresh ingredients</div>
          <div className="floating-note note-two">
            Made for sharing <span>♥</span>
          </div>
        </motion.div>

        <div className="hero-scribble">YUM!</div>
      </section>

      <section className="benefits">
        <div>
          <span className="benefit-icon peach">
            <Clock3 />
          </span>
          <span>
            <b>Quick & easy</b>
            <small>Fresh food, fast</small>
          </span>
        </div>
        <div>
          <span className="benefit-icon lilac">
            <ChefHat />
          </span>
          <span>
            <b>Made by chefs</b>
            <small>Quality you can taste</small>
          </span>
        </div>
        <div>
          <span className="benefit-icon mint">
            <Heart />
          </span>
          <span>
            <b>Made with love</b>
            <small>Good vibes included</small>
          </span>
        </div>
      </section>

      <section className="section featured" id="featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CROWD PLEASERS</span>
            <h2>
              Fan favourites<span>.</span>
            </h2>
            <p>The dishes everyone keeps coming back for.</p>
          </div>
          <Link className="outline-btn" to="/menu">
            View full menu <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="promo">
        <div>
          <span className="eyebrow">YOUR TABLE IS WAITING</span>
          <h2>
            Hungry for
            <br />
            something <em>good?</em>
          </h2>
          <p>Explore flavours from around the world, all in one place.</p>
          <Link className="btn btn-dark" to="/menu">
            Order something lovely <ArrowUpRight size={18} />
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
          alt="Fresh colourful meal"
        />
      </section>
    </>
  );
}
