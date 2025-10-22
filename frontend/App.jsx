import { useState, useEffect } from "react";

function App() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: "", mealType: "Breakfast", price: "" });

  const fetchMenu = async () => {
    const res = await fetch("/api/menu");
    const data = await res.json();
    setMenu(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", mealType: "Breakfast", price: "" });
    fetchMenu();
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>BUBT Cafeteria 🍽️</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Item Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <select
          value={form.mealType}
          onChange={(e) => setForm({ ...form, mealType: e.target.value })}
        >
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
        </select>
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <button type="submit">Add</button>
      </form>

      <h2>Menu List</h2>
      <ul>
        {menu.map((item) => (
          <li key={item._id}>
            {item.name} — {item.mealType} — {item.price}৳
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;