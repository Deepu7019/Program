npm install axios
npm install -g json-server

db.json

{
  "employees": [
    { "id": "1", "firstName": "John", "lastName": "Doe", "email": "john@gmail.com" },
    { "id": "2", "firstName": "Jane", "lastName": "Smith", "email": "jane@gmail.com" }
  ]
}

app.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });
  const [edit, setEdit] = useState(null);

  const load = () => axios.get(API).then(r => setEmployees(r.data));

  useEffect(() => { load(); }, []);

  const save = async e => {
    e.preventDefault();
    if (edit) await axios.put(`${API}/${edit}`, form);
    else await axios.post(API, form);
    setForm({ firstName: '', lastName: '', email: '' });
    setEdit(null);
    load();
  };

  const remove = async id => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  return (
    <div>
      <h2>Employee Management</h2>

      <form onSubmit={save}>
        {['firstName', 'lastName', 'email'].map(x => (
          <input key={x} placeholder={x}
            value={form[x]} required
            onChange={e => setForm({...form, [x]: e.target.value})}
          />
        ))}
        <button>{edit ? 'Update' : 'Add Employee'}</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>First Name</th><th>Last Name</th>
            <th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => {
                  setEdit(emp.id);
                  setForm({
                    firstName: emp.firstName,
                    lastName: emp.lastName,
                    email: emp.email
                  });
                }}>Edit</button>
                <button onClick={() => remove(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

npx json-server --watch db.json --port 5000
npm start
