import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import styles from "./MenuItem.module.css";

const MenuItem = ({
  dish,
  wishlisted = false, //Boolean telling if the dish is in the wishlist.
  onToggleWishlist, // Click handler for adding/removing.
  wishlistLabel = "Add", // Text for button ("Add" or "Remove").
}) => {
  const { strMeal: name, strMealThumb: image } = dish;
  const navigate = useNavigate();

  return (
    <div className={styles.menuItem}>
      <h3>{name}</h3>
      <img src={image} alt={name} />

      <div className={styles.menuItemBtnContainer}>
        <Button onClick={() => navigate(`/meals/${dish.idMeal}`)}>
          Details
        </Button>

        {/* New Wishlist Button */}
        {onToggleWishlist && (
          <Button onClick={onToggleWishlist} variant="secondary">
            {wishlisted ? "💖" : "♡"} {wishlistLabel} Wishlist
          </Button>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
