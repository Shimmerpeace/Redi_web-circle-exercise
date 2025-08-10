import { useState, useEffect, useCallback } from "react";
import MenuItem from "../components/MenuItem/MenuItem.jsx";
import styles from "./WishlistView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import Button from "../components/Button/Button.jsx";
import { Link } from "react-router-dom";

const WISHLIST_STORAGE_KEY = "redi_restaurant_wishlist";

const WishlistView = () => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const removeFromWishlist = useCallback((dish) => {
    setWishlist((prev) => prev.filter((item) => item.idMeal !== dish.idMeal));
  }, []);

  return (
    <>
      <NavBar>
        <h1>Your Wishlist</h1>
        <Link to="/" className={styles.backLink}>
          <Button>return Home</Button>
        </Link>
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <div className={styles.menu}>
          {wishlist.length > 0 ? (
            wishlist.map((dish) => (
              <MenuItem
                key={dish.idMeal}
                dish={dish}
                wishlisted
                onToggleWishlist={() => removeFromWishlist(dish)}
                wishlistLabel="Remove"
              />
            ))
          ) : (
            <p>Your wishlist is empty. Make a wish!</p>
          )}
        </div>
      </div>
    </>
  );
};

export default WishlistView;
