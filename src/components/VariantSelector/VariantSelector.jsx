import styles from "./VariantSelector.module.scss";

function VariantSelector({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onColorSelect,
  onSizeSelect,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.section}>
        <h3>Color</h3>

        <div className={styles.colors}>
          {colors?.map((color) => (
            <button
              key={color.name}
              className={
                selectedColor === color.name
                  ? styles.activeColor
                  : ""
              }
              style={{
                backgroundColor: color.code,
              }}
              onClick={() =>
                onColorSelect(color.name)
              }
            />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3>Size</h3>

        <div className={styles.sizes}>
          {sizes?.map((size) => {
            const isSoldOut =
              size.stock === 0;

            const isLowStock =
              size.stock > 0 &&
              size.stock <= 3;

            return (
              <button
                key={size.size}
                disabled={isSoldOut}
                onClick={() =>
                  onSizeSelect(size.size)
                }
                className={
                  selectedSize === size.size
                    ? styles.activeSize
                    : ""
                }
              >
                {size.size}

                {isSoldOut &&
                  " (Sold Out)"}

                {isLowStock &&
                  " (Low Stock)"}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default VariantSelector;