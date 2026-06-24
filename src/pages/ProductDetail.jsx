import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getProduct } from "../services/productService";
import { productMetadata } from "../data/productMetadata";
import ProductGallery from "../components/ProductGallery/ProductGallery";
import VariantSelector from "../components/VariantSelector/VariantSelector";
import QuantityPicker from "../components/QuantityPicker/QuantityPicker";
import { useCart } from "../context/CartContext";
import styles from "./ProductDetail.module.scss";

function ProductDetail() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const apiProduct = await getProduct(id);
        const metadata = productMetadata[id] || {};
        const colorFromUrl = searchParams.get("color");
        const sizeFromUrl = searchParams.get("size");

        setSelectedColor(colorFromUrl || metadata.colors?.[0]?.name || "");
        setSelectedSize(sizeFromUrl || metadata.sizes?.[0]?.size || "");

        setProduct({
          ...apiProduct,
          ...metadata,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id, searchParams]);

  function handleColorSelect(color) {
    setSelectedColor(color);
    setSearchParams({ color, size: selectedSize });
  }

  function handleSizeSelect(size) {
    setSelectedSize(size);
    setSearchParams({ color: selectedColor, size });
  }

  function handleAddToCart() {
    addToCart({
      id: product.id,
      title: product.title,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
      quantity,
      price: product.salePrice || product.price,
    });
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.loading}>Loading product...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.notFound}>Product not found</div>
        </div>
      </div>
    );
  }

  const selectedVariant = product.sizes?.find((item) => item.size === selectedSize);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.productDetail}>
          <ProductGallery images={product.images || [product.image]} />

          <div className={styles.info}>
            <h1>{product.title}</h1>

            {product.brand && <p className={styles.brand}>{product.brand}</p>}

            <div className={styles.priceSection}>
              <span className={styles.salePrice}>
                ${product.salePrice || product.price}
              </span>

              {product.salePrice && (
                <span className={styles.originalPrice}>
                  ${product.price}
                </span>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            <VariantSelector
              colors={product.colors}
              sizes={product.sizes}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              onColorSelect={handleColorSelect}
              onSizeSelect={handleSizeSelect}
            />

            <div className={styles.stockStatus}>
              {selectedVariant?.stock === 0 && <p>Sold Out</p>}

              {selectedVariant?.stock > 0 && selectedVariant?.stock <= 3 && (
                <p>Only {selectedVariant.stock} left in stock</p>
              )}

              {selectedVariant?.stock > 3 && <p>In Stock</p>}
            </div>

            <QuantityPicker quantity={quantity} setQuantity={setQuantity} />

            <button
              className={styles.addToCartBtn}
              onClick={handleAddToCart}
              disabled={selectedVariant?.stock === 0}
            >
              {selectedVariant?.stock === 0 ? "Sold Out" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;