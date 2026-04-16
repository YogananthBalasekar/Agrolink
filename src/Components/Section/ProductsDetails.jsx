import React, { useState, useEffect } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { imageMap } from "./imageMap";
import Accordion from "./Accordian";

const ProductDetails = () => {
  const location = useLocation();
  const { id } = useParams();

  // State for product data
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState("Black");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    if (location.state?.productData) {
      const productData = location.state.productData;
      // Ensure price is a number
      const processedProduct = {
        ...productData,
        price:
          typeof productData.price === "string"
            ? parseFloat(productData.price.replace(/[^0-9.]/g, ""))
            : Number(productData.price),
        originalPrice: productData.originalPrice
          ? typeof productData.originalPrice === "string"
            ? parseFloat(productData.originalPrice.replace(/[^0-9.]/g, ""))
            : Number(productData.originalPrice)
          : null,
      };
      setProduct(processedProduct);
      setActiveImage(processedProduct.mainImage);
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        const response = await fetch(
          "https://run.mocky.io/v3/b7cb742d-8360-4183-977f-fe16d1961992"
        );
        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        if (data.detailedProducts) {
          // Extract numeric ID from URL param
          const urlIdNum = parseInt(id.toString().replace(/\D/g, ""));

          // Find product by numeric ID
          const foundProduct = data.detailedProducts.find((p) => {
            const productIdNum = parseInt(p.id.toString().replace(/\D/g, ""));
            return productIdNum === urlIdNum;
          });

          if (foundProduct) {
            const productIdNum = parseInt(
              foundProduct.id.toString().replace(/\D/g, "")
            );

            const imagePairs = {
              1: ["product-1.webp", "product-1-variant.webp"],
              2: ["product-2.webp", "product-2-variant.webp"],
              3: ["product-3.webp", "product-3-variant.webp"],
              4: ["product-4.webp", "product-4-variant.webp"],
              5: ["product-5.webp", "product-5-variant.webp"],
              6: ["product-6.webp", "product-6-variant.webp"],
              7: ["product-7.webp", "product-7-variant.webp"],
              8: ["product-8.webp", "product-8-variant.webp"],
            };

            const imagePair = imagePairs[productIdNum] || [
              "product-1.webp",
              "product-1-variant.webp",
            ];
            const productImages = [
              imageMap[imagePair[0]],
              imageMap[imagePair[1]] || imageMap[imagePair[0]],
            ];

            const mappedProduct = {
              ...foundProduct,
              id: `product-${productIdNum}`,
              mainImage: productImages[0],
              hoverImage: productImages[1],
              allImages: productImages,
              price:
                typeof foundProduct.price === "string"
                  ? parseFloat(foundProduct.price.replace(/[^0-9.]/g, ""))
                  : Number(foundProduct.price),
              originalPrice: foundProduct.oldPrice
                ? typeof foundProduct.oldPrice === "string"
                  ? parseFloat(foundProduct.oldPrice.replace(/[^0-9.]/g, ""))
                  : Number(foundProduct.oldPrice)
                : null,
            };

            setProduct(mappedProduct);
            setActiveImage(productImages[0]);
          } else {
            setProduct(null);
          }
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, location.state]);

  // Ensure activeImage is always valid
  useEffect(() => {
    if (
      product?.allImages &&
      product.allImages.length > 0 &&
      (!activeImage || !product.allImages.includes(activeImage))
    ) {
      setActiveImage(product.allImages[0]);
    }
  }, [product, activeImage]);

  // Image handlers
  const handleThumbnailClick = (image) => {
    if (product?.allImages.includes(image)) {
      setActiveImage(image);
    }
  };

  const handleImageNav = (direction) => {
    if (!product?.allImages) return;

    const currentIndex = product.allImages.indexOf(activeImage);
    if (currentIndex === -1) return;

    const newIndex =
      direction === "prev"
        ? currentIndex === 0
          ? product.allImages.length - 1
          : currentIndex - 1
        : currentIndex === product.allImages.length - 1
        ? 0
        : currentIndex + 1;
    setActiveImage(product.allImages[newIndex]);
  };

  // Quantity handler
  const handleQuantityChange = (action) => {
    setQuantity((prev) => {
      if (action === "increase" && prev < 24) return prev + 1;
      if (action === "decrease" && prev > 1) return prev - 1;
      return prev;
    });
  };

  // Cart handlers
  const handleAddToCart = () => {
    if (!product) return;

    const cartItem = {
      id: product.id,
      name: product.title,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
      image: activeImage,
    };
    console.log("Added to cart:", cartItem);
    alert(`${cartItem.name} added to cart!`);
  };

  const toggleWishlist = () => setIsWishlisted(!isWishlisted);

  if (loading) {
    return (
      <section id="product-list" className="product-list section">
        <div id="preloader"></div>
      </section>
    );
  }

  if (!product) {
    return (
      <main className="main">
        <div className="container text-center py-5">
          <div className="alert alert-danger" role="alert">
            Product not found
          </div>
          <Link to="/bestsellers" className="btn btn-primary mt-3">
            Back to Best Sellers
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <div className="page-title light-background">
        <div className="container">
          <nav className="breadcrumbs">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/bestsellers">Best Sellers</Link>
              </li>
              <li className="current">{product.title}</li>
            </ol>
          </nav>
          <h1>{product.title}</h1>
        </div>
      </div>

      <section id="product-details" className="product-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-5">
            {/* Product Images */}
            <div
              className="col-lg-6 mb-5 mb-lg-0"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="product-gallery">
                <div className="thumbnails-vertical">
                  <div className="thumbnails-container">
                    {product.allImages.map((image, index) => (
                      <div
                        key={index}
                        className={`thumbnail-item ${
                          activeImage === image ? "active" : ""
                        }`}
                        onClick={() => handleThumbnailClick(image)}
                      >
                        <img
                          src={image}
                          alt={`${product.title} - View ${index + 1}`}
                          className="img-fluid"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="main-image-wrapper">
                  <div className="image-zoom-container">
                    <img
                      src={activeImage}
                      alt={product.title}
                      className="img-fluid main-image"
                    />
                  </div>
                  {product.allImages.length > 1 && (
                    <div className="image-nav">
                      <button
                        className="image-nav-btn prev-image"
                        onClick={() => handleImageNav("prev")}
                        aria-label="Previous image"
                      >
                        <i className="bi bi-chevron-left"></i>
                      </button>
                      <button
                        className="image-nav-btn next-image"
                        onClick={() => handleImageNav("next")}
                        aria-label="Next image"
                      >
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
              <div className="product-info-wrapper">
                <div className="product-meta">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="product-category">
                      {product.category.replace("filter-", "")}
                    </span>
                    <div className="product-share">
                      <button className="share-btn" aria-label="Share product">
                        <i className="bi bi-share"></i>
                      </button>
                    </div>
                  </div>

                  <h1 className="product-title">{product.title}</h1>

                  <div className="product-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`bi bi-star${
                            i < Math.floor(product.rating) ? "-fill" : ""
                          }`}
                        ></i>
                      ))}
                      <span className="rating-value">
                        {product.rating?.toFixed?.(1) || "0.0"}
                      </span>
                    </div>
                    <a href="#reviews" className="rating-count">
                      {product.reviews} Review{product.reviews !== 1 ? "s" : ""}
                    </a>
                  </div>
                </div>

                <div className="product-price-container">
                  <div className="price-wrapper">
                    <span className="current-price">
                      $
                      {typeof product.price === "number"
                        ? product.price.toFixed(2)
                        : "0.00"}
                    </span>
                    {product.originalPrice && (
                      <span className="original-price">
                        $
                        {typeof product.originalPrice === "number"
                          ? product.originalPrice.toFixed(2)
                          : "0.00"}
                      </span>
                    )}
                  </div>
                  {product.originalPrice && (
                    <span className="discount-badge">
                      Save{" "}
                      {Math.round(
                        100 - (product.price / product.originalPrice) * 100
                      )}
                      %
                    </span>
                  )}
                  <div className="stock-info">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>In Stock</span>
                  </div>
                </div>

                <div className="product-short-description">
                  <p>{product.description}</p>
                </div>

                <div className="product-options">
                  <div className="option-group">
                    <div className="option-header">
                      <h6 className="option-title">Color</h6>
                      <span className="selected-option">{selectedColor}</span>
                    </div>
                    <div className="color-options">
                      {["Black", "Silver", "Blue", "Rose Gold"].map((color) => (
                        <div
                          key={color}
                          className={`color-option ${
                            selectedColor === color ? "active" : ""
                          }`}
                          onClick={() => setSelectedColor(color)}
                          style={{
                            backgroundColor:
                              color === "Black"
                                ? "#222"
                                : color === "Silver"
                                ? "#C0C0C0"
                                : color === "Blue"
                                ? "#1E3A8A"
                                : "#B76E79",
                          }}
                          aria-label={`Select ${color} color`}
                        >
                          <i className="bi bi-check"></i>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="option-group">
                    <div className="option-header">
                      <h6 className="option-title">Size</h6>
                      <span className="selected-option">{selectedSize}</span>
                    </div>
                    <div className="size-options">
                      {["S", "M", "L"].map((size) => (
                        <div
                          key={size}
                          className={`size-option ${
                            selectedSize === size ? "active" : ""
                          }`}
                          onClick={() => setSelectedSize(size)}
                          aria-label={`Select size ${size}`}
                        >
                          {size}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="option-group">
                    <h6 className="option-title">Quantity</h6>
                    <div className="quantity-selector">
                      <button
                        className="quantity-btn decrease"
                        onClick={() => handleQuantityChange("decrease")}
                        disabled={quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <i className="bi bi-dash"></i>
                      </button>
                      <input
                        type="number"
                        className="quantity-input"
                        value={quantity}
                        min="1"
                        max="24"
                        readOnly
                        aria-label="Quantity"
                      />
                      <button
                        className="quantity-btn increase"
                        onClick={() => handleQuantityChange("increase")}
                        disabled={quantity >= 24}
                        aria-label="Increase quantity"
                      >
                        <i className="bi bi-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="product-actions">
                  <button
                    className="btn btn-primary add-to-cart-btn"
                    onClick={handleAddToCart}
                  >
                    <i className="bi bi-cart-plus"></i> Add to Cart
                  </button>
                  <button
                    className="btn btn-outline-primary buy-now-btn"
                    onClick={handleAddToCart}
                  >
                    <i className="bi bi-lightning-fill"></i> Buy Now
                  </button>
                  <button
                    className={`btn btn-outline-secondary wishlist-btn ${
                      isWishlisted ? "active" : ""
                    }`}
                    onClick={toggleWishlist}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                  >
                    <i
                      className={`bi ${
                        isWishlisted ? "bi-heart-fill" : "bi-heart"
                      }`}
                    ></i>
                  </button>
                </div>
              </div>
            </div>
            <Accordion />
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetails;
