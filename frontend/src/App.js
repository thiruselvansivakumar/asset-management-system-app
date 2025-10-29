import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const API = process.env.REACT_APP_API || 'http://localhost:5000';


function App() {
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', status: '', purchase_date: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchAssets = async () => {
    try {
      const res = await axios.get(`${API}/assets`);
      setAssets(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch assets');
    }
  };

  useEffect(() => { fetchAssets(); }, []);

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API}/assets/${editingId}`, form);
        toast.success('Asset updated');
        setEditingId(null);
      } else {
        await axios.post(`${API}/assets`, form);
        toast.success('Asset added');
      }
      setForm({ name: '', category: '', status: '', purchase_date: '' });
      fetchAssets();
    } catch (err) {
      console.error(err);
      toast.error('Operation failed');
    }
  };

  const handleEdit = (a) => {
    setEditingId(a.id);
    setForm({ name: a.name, category: a.category, status: a.status, purchase_date: a.purchase_date });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this asset?')) return;
    await axios.delete(`${API}/assets/${id}`);
    toast.success('Deleted');
    fetchAssets();
  };

  return (
    <div className="wrap">
      <header>
        <h1>Asset Management</h1>
      </header>

      <main>
        <form className="form" onSubmit={handleSubmit}>
          <input required placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input required placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
          <input required placeholder="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} />
          <input type="date" value={form.purchase_date} onChange={e => setForm({...form, purchase_date: e.target.value})} />
          <button type="submit" className="btn">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" className="btn secondary" onClick={() => { setEditingId(null); setForm({ name: '', category: '', status: '', purchase_date: '' }); }}>Cancel</button>}
        </form>

        <div className="table-wrap">
          <table className="styled-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {assets.length === 0 && <tr><td colSpan="6" style={{textAlign:'center'}}>No assets</td></tr>}
              {assets.map(a => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.name}</td>
                  <td>{a.category}</td>
                  <td>{a.status}</td>
                  <td>{a.purchase_date}</td>
                  <td>
                    <button className="small" onClick={() => handleEdit(a)}>Edit</button>
                    <button className="small danger" onClick={() => handleDelete(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
