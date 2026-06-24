import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { productMetadata } from "../../data/productMetadata";
import styles from "./ProductCard.module.scss";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const metadata = productMetadata[product.id];

    if (metadata && metadata.colors && metadata.sizes) {
      const availableSize = metadata.sizes.find((s) => s.stock > 0);

      if (availableSize) {
        addToCart({
          id: product.id,
          title: product.title,
          image: product.image,
          color: metadata.colors[0].name,
          size: availableSize.size,
          quantity: 1,
          price: metadata.salePrice || product.price,
        });
      }
    } else {
      addToCart({
        id: product.id,
        title: product.title,
        image: product.image,
        color: "Default",
        size: "One Size",
        quantity: 1,
        price: product.price,
      });
    }
  };

  const metadata = productMetadata[product.id];
  const inStock =
    !metadata || !metadata.sizes || metadata.sizes.some((s) => s.stock > 0);

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.title} />
        </div>
      </Link>

      <div className={styles.content}>
        <Link to={`/product/${product.id}`} className={styles.imageLink}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>

        <p className={styles.price}>
          ${metadata?.salePrice || product.price}
        </p>

        <button
          className={styles.addButton}
          onClick={handleQuickAdd}
          disabled={!inStock}
        >
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;