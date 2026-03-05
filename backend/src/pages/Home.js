import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div style={styles.card}>
      <img
        src={product.img_url}
        alt={product.title}
        style={styles.img}
      />

      <div style={styles.body}>
        <h3 style={styles.title}>{product.title}</h3>
        <p style={styles.desc}>{product.desc}</p>
        <p style={styles.price}>{product.price} so‘m</p>

        <button style={styles.btn}>Sotib olish</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  body: {
    padding: "15px",
  },
  title: {
    fontSize: "18px",
    marginBottom: "6px",
    color: "#0f172a",
  },
  desc: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "10px",
  },
  price: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "12px",
  },
  btn: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#1677ff",
    color: "#fff",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default ProductCard;
