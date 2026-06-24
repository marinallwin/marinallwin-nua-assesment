import { useState } from "react";

import styles from "./ProductGallery.module.scss";

function ProductGallery({ images }) {
  const [selectedImage, setSelectedImage] =
    useState(images[0]);

  return (
    <div className={styles.gallery}>
      <img
        src={selectedImage}
        alt="Product"
        className={styles.mainImage}
      />

      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="Thumbnail"
            onClick={() =>
              setSelectedImage(image)
            }
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;