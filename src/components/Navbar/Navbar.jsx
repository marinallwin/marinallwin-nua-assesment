import { useCart } from "../../context/CartContext";

import styles from "./Navbar.module.scss";

import { HiOutlineShoppingBag } from "react-icons/hi2";

function Navbar() {
  const { cartItems, toggleCart } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <header className={styles.navbar}>
      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.logo}>Nua Store</h2>

          <button className={styles.cartBtn} onClick={toggleCart}>
            <HiOutlineShoppingBag size={26} />

            {totalItems > 0 && (
              <span className={styles.badge}>{totalItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
