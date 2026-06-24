import { useCart } from "../../context/CartContext";

import styles from "./CartDrawer.module.scss";

function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    toggleCart,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const grandTotal = subtotal;

  return (
    <div
      className={`${styles.overlay} ${
        isCartOpen ? styles.show : ""
      }`}
    >
      <div className={styles.drawer}>
        <div className={styles.header}>
          <h2>Cart</h2>

          <button onClick={toggleCart}>
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className={styles.empty}>
            Your cart is empty
          </p>
        ) : (
          <>
            <div className={styles.items}>
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className={styles.item}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div
                    className={
                      styles.details
                    }
                  >
                    <h4>
                      {item.title}
                    </h4>

                    <p>
                      {item.color} |{" "}
                      {item.size}
                    </p>

                    <p>
                      $
                      {item.price.toFixed(
                        2
                      )}
                    </p>

                    <div
                      className={
                        styles.quantity
                      }
                    >
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.color,
                            item.size,
                            Math.max(
                              1,
                              item.quantity -
                                1
                            )
                          )
                        }
                      >
                        -
                      </button>

                      <span>
                        {
                          item.quantity
                        }
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.color,
                            item.size,
                            item.quantity +
                              1
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className={
                        styles.removeBtn
                      }
                      onClick={() =>
                        removeFromCart(
                          item.id,
                          item.color,
                          item.size
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={
                styles.summary
              }
            >
              <div>
                <span>
                  Subtotal
                </span>

                <span>
                  $
                  {subtotal.toFixed(
                    2
                  )}
                </span>
              </div>

              <div>
                <span>
                  Grand Total
                </span>

                <span>
                  $
                  {grandTotal.toFixed(
                    2
                  )}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;