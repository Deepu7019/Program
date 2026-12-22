myinventory.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let inventory = [
  { id: 1, name: 'Product1', qty: 12, price: 12 },
  { id: 2, name: 'Product2', qty: 1, price: 13 },
  { id: 3, name: 'Product3', qty: 10, price: 14 }
];

app.get('/', (req, res) => res.json(inventory));

app.post('/add', (req, res) => {
  inventory.push(req.body);
  res.json(inventory);
});

app.delete('/delete/:id', (req, res) => {
  console.log('DELETE request received:', req.params.id);

  inventory = inventory.filter(x => String(x.id) !== req.params.id);

  res.json(inventory);
});

app.listen(8000, () => {
  console.log('Server running on port 8000');
});

app.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: '', name: '', qty: '', price: '' });

  const load = () =>
    axios.get('http://localhost:8000').then(r => setItems(r.data));

  useEffect(() => { load(); }, []);

  const add = async e => {
    e.preventDefault();
    await axios.post('http://localhost:8000/add', form);
    setForm({ id: '', name: '', qty: '', price: '' });
    load();
  };

  const del = async id => {
    await axios.delete(`http://localhost:8000/delete/${id}`);
    load();
  };

  return (
    <div>
      <h2>Inventory Management</h2>

      <form onSubmit={add}>
        {['id', 'name', 'qty', 'price'].map(x => (
          <input key={x} placeholder={x} required
            value={form[x]}
            onChange={e => setForm({...form, [x]: e.target.value})}
          />
        ))}
        <button>Add Product</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Product Name</th>
            <th>Quantity</th><th>Price</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map(x => (
            <tr key={x.id}>
              <td>{x.id}</td><td>{x.name}</td>
              <td>{x.qty}</td><td>{x.price}</td>
              <td>
                <button onClick={() => del(x.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default App;

