import { useState } from "react"

function AddProduct({ addProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    image: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image || "https://via.placeholder.com/200"
    });

    setForm({ name: "", price: "", stock: "", image: "" });
  };

  return (
    <form className="add-product" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />
      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(e) =>
          setForm({ ...form, stock: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Image URL"
        value={form.image}
        onChange={(e) =>
          setForm({ ...form, image: e.target.value })
        }
      />

      <button className="btn-primary">
        Add Product
      </button>
    </form>
  );
}

export default AddProduct