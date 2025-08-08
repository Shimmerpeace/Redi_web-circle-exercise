import styles from "./SearchField.module.css";

const SearchField = ({ onSearch }) => {
  
  return (
    <div className={styles.wrapper}>
      <input
        placeholder="Filter dishes..."
        type="text"   
        onChange={(e) => onSearch(e.target.value)}  
      />
    </div>
  );
};

export default SearchField;
