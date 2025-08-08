//views/RestaurantView.jsx
import { useEffect, useState, useCallback } from "react";
import { useDebouncedCallback } from "use-debounce";
import MenuItem from "../components/MenuItem/MenuItem.jsx";
import styles from "./RestaurantView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";


const RestaurantView = () => {
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // useDebouncedCallback takes a function as a parameter and as the second parameter
  // the number of milliseconds it should wait until it is actually called so a user
  // can type freely and as long as they are typing a letter quicker than 500ms, the function won't fire yet.
  // This is to optimize user experience and communication with the server
  // Debounced effect for fetching meal data
  const debouncedEffectHook = useDebouncedCallback((term) => {
    let currentEffect = true;
    setIsLoading(true);

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`)
      .then((res) => (res.ok ? res.json() : { meals: null }))
      .then((result) => {
        if (currentEffect) {
          // The ?? operator turns 'undefined' or 'null' values into a preferred default value on the right side
        // We know that result.meals can be null if there are no results, so in that case, we provide an empty array for safety
          setDishes(result.meals ?? []);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (currentEffect) {
          setDishes([]);
          setIsLoading(false);
        }
      });
 // This cleanup function is to prevent multiple API calls coming back out of sequence and setting the value of our dishes list.
    // Example:
    // 1. First search query is pizza -> Network request takes 5 seconds to fetch data
    // 2. In the meantime, the user types burger instead -> Network request takes 1 second and shows burgers in the list
    // 3. Then, finally, the first data fetch comes back and overwrites the results, so the search box shows 'burger'
    //    but the results show pizzas. This is called "stale data"
    
    // Prevent setting state on unmounted/outdated calls
    return () => {
      currentEffect = false;
    };
  }, 500);

  // useEffect can take a variable that is a function and does not need to be defined as an anonymous () => {} arrow function
  // This is especially important when using more controlled techniques like debouncing
  
  useEffect(() => {
    debouncedEffectHook(searchTerm);
    // Clean up function is returned by debouncedEffectHook
    return debouncedEffectHook.cancel;
  }, [searchTerm, debouncedEffectHook]);

  // Called when the user types in the search field
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  return (
    <>
      <NavBar>
        <h1>ReDI React Restaurant</h1>
        <SearchField onSearch={handleSearch} />
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <div className={styles.menu}>
          {isLoading ? (
            <p>Loading dishes...</p>
          ) : dishes.length > 0 ? (
            dishes.map((dish) => <MenuItem dish={dish} key={dish.idMeal} />)
          ) : (
            <p>No dishes found :</p>
          )}
        </div>
      </div>
    </>
  );
};

export default RestaurantView;


/**
 * RestaurantView component
 *
 * - Fetches a dish list from a 3rd-party API.
 * - Allows searching meal names through a debounced input.
 * - Handles various API/network scenarios safely.
 * - Prevents displaying stale results if queries resolve out of order.
 */