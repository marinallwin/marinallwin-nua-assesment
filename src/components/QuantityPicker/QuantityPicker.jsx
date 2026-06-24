import styles from "./QuantityPicker.module.scss";

function QuantityPicker({
  quantity,
  setQuantity,
}) {
  function decrease() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  function increase() {
    setQuantity(quantity + 1);
  }

  return (
    <div className={styles.wrapper}>
      <button onClick={decrease}>
        -
      </button>

      <span>{quantity}</span>

      <button onClick={increase}>
        +
      </button>
    </div>
  );
}

export default QuantityPicker;