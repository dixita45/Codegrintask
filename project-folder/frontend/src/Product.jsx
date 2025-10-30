import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Product() {
  const URL = "http://localhost:5005/products"; // JSON Server URL
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    imageUrl: "",
    quantity: "",
    detail: "",
  });
  const [editId, setEditId] = useState(null);

  // Fetch all products on component load
  useEffect(() => {
    getProducts();
  }, []);

  // Get all products
  const getProducts = async () => {
    try {
      const res = await axios.get(URL);
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Add or Update product
  const handleSubmit = async () => {
    const { name, price, imageUrl, quantity, detail } = form;

    if (!name || !price || !imageUrl || !quantity || !detail) {
      return alert("Please fill all fields!");
    }

    try {
      if (editId) {
        await axios.put(`${URL}/${editId}`, form);
        setEditId(null);
      } else {
        await axios.post(URL, form);
      }

      setForm({ name: "", price: "", imageUrl: "", quantity: "", detail: "" });
      getProducts();
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  // Edit existing product
  const handleEdit = (product) => {
    setForm(product);
    setEditId(product.id);
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${URL}/${id}`);
      getProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "darkblue" }}>
        {editId ? "Edit Product" : "Add Product"}
      </h2>

      {/* Input Fields */}
      <div style={{ marginBottom: "15px" }}>
        <label>Product Name:</label><br />
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <label>Product Price:</label><br />
        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={form.price}
          onChange={handleChange}
        />
        <br /><br />

        <label>Product Image URL:</label><br />
        <input
          type="text"
          name="imageUrl"
          placeholder="e.g. https://via.placeholder.com/150"
          value={form.imageUrl}
          onChange={handleChange}
        />
        <br /><br />

        <label>Product Quantity:</label><br />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        />
        <br /><br />

        <label>Product Details:</label><br />
        <textarea
          name="detail"
          placeholder="Product Detail"
          value={form.detail}
          onChange={handleChange}
        />
        <br /><br />

        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: editId ? "orange" : "green",
            color: "white",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {editId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Product List */}
      <h3 style={{ color: "darkred" }}>Product List</h3>
      <ol type="1">
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "20px", listStyleType: "decimal" }}>
            <div
              style={{
                backgroundColor: "#f0f0f0",
                padding: "10px",
                borderRadius: "8px",
                width: "320px",
              }}
            >
              <strong>Product Name:</strong> {p.name} <br />
              <strong>Price:</strong> ₹{p.price} <br />
              <strong>Quantity:</strong> {p.quantity} <br />
              <strong>Details:</strong> {p.detail} <br />
              <strong>Image:</strong><br />
              <img
                src={p.imageUrl}
                alt={p.name}
                width="150"
                height="150"
                style={{ border: "1px solid #ccc", borderRadius: "5px" }}
                onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
              />
              <br /><br />

              <button
                onClick={() => handleEdit(p)}
                style={{
                  backgroundColor: "blue",
                  color: "white",
                  marginRight: "10px",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
