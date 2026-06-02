import React, { useState } from 'react';
import './Admin.css';

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'tilak123'
};

const DEFAULT_MENU_ITEMS = [
  { id: 1, name: 'Masala Dosa', category: 'South Indian', price: '₹120', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&h=400&fit=crop', description: 'Crispy rice pancake with spiced potato filling', available: true },
  { id: 2, name: 'Idli Sambar', category: 'South Indian', price: '₹80', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&h=400&fit=crop', description: 'Steamed rice cakes with lentil stew', available: true },
  { id: 3, name: 'Vada Sambhar', category: 'South Indian', price: '₹70', image: 'https://images.unsplash.com/photo-1610194352361-4c81a6a8967e?w=600&h=400&fit=crop', description: 'Crispy lentil donuts with sambar', available: true },
  { id: 4, name: 'Uttapam', category: 'South Indian', price: '₹100', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&h=400&fit=crop', description: 'Thick rice pancake with vegetable toppings', available: true },
  { id: 5, name: 'Rava Dosa', category: 'South Indian', price: '₹110', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&h=400&fit=crop', description: 'Crispy semolina crepe', available: true },
  { id: 6, name: 'Chicken Biryani', category: 'North Indian', price: '₹280', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop', description: 'Fragrant rice with spiced chicken', available: true },
  { id: 7, name: 'Paneer Butter Masala', category: 'North Indian', price: '₹220', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop', description: 'Cottage cheese in creamy tomato sauce', available: true },
  { id: 8, name: 'Butter Naan', category: 'North Indian', price: '₹40', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop', description: 'Soft leavened bread brushed with butter', available: true },
  { id: 9, name: 'Dal Makhani', category: 'North Indian', price: '₹180', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop', description: 'Slow-cooked black lentils in creamy gravy', available: true },
  { id: 10, name: 'Shahi Paneer', category: 'North Indian', price: '₹250', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop', description: 'Paneer in rich royal gravy', available: true },
  { id: 11, name: 'Fried Rice', category: 'Chinese', price: '₹180', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop', description: 'Wok-fried rice with vegetables', available: true },
  { id: 12, name: 'Manchurian', category: 'Chinese', price: '₹160', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&h=400&fit=crop', description: 'Crispy vegetable balls in spicy sauce', available: true },
  { id: 13, name: 'Hakka Noodles', category: 'Chinese', price: '₹170', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop', description: 'Stir-fried noodles with vegetables', available: true },
  { id: 14, name: 'Chilli Paneer', category: 'Chinese', price: '₹200', image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&h=400&fit=crop', description: 'Paneer tossed in spicy chili sauce', available: true },
  { id: 15, name: 'Masala Chai', category: 'Beverages', price: '₹40', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=400&fit=crop', description: 'Spiced Indian tea', available: true },
  { id: 16, name: 'Fresh Lime Soda', category: 'Beverages', price: '₹60', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&h=400&fit=crop', description: 'Refreshing lime drink', available: true },
  { id: 17, name: 'Mango Lassi', category: 'Beverages', price: '₹80', image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&h=400&fit=crop', description: 'Creamy mango yogurt drink', available: true },
  { id: 18, name: 'Sweet Lassi', category: 'Beverages', price: '₹70', image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&h=400&fit=crop', description: 'Traditional sweet yogurt drink', available: true },
];

const CATEGORIES = ['South Indian', 'North Indian', 'Chinese', 'Beverages'];
const MENU_VERSION = '2';

function getStoredMenu() {
  const version = localStorage.getItem('tilak_menu_version');
  if (version !== MENU_VERSION) {
    localStorage.setItem('tilak_menu_version', MENU_VERSION);
    localStorage.setItem('tilak_menu', JSON.stringify(DEFAULT_MENU_ITEMS));
    return DEFAULT_MENU_ITEMS;
  }
  const stored = localStorage.getItem('tilak_menu');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('tilak_menu', JSON.stringify(DEFAULT_MENU_ITEMS));
  return DEFAULT_MENU_ITEMS;
}

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="admin-login">
      <div className="login-container">
        <h2>Admin Login</h2>
        <p className="login-subtitle">ZAICA RESTAURANT</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="login-btn">Login</button>
        </form>
        <button className="back-btn" onClick={() => window.location.href = '/'}>← Back to Website</button>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }) {
  const [menuItems, setMenuItems] = useState(getStoredMenu());
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'South Indian',
    price: '',
    image: '',
    description: '',
    available: true
  });

  const saveToStorage = (items) => {
    localStorage.setItem('tilak_menu', JSON.stringify(items));
    setMenuItems(items);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      const updated = menuItems.map(item => 
        item.id === editingItem.id ? { ...formData, id: editingItem.id } : item
      );
      saveToStorage(updated);
    } else {
      const newItem = { ...formData, id: Date.now() };
      saveToStorage([...menuItems, newItem]);
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const filtered = menuItems.filter(item => item.id !== id);
      saveToStorage(filtered);
    }
  };

  const toggleAvailability = (id) => {
    const updated = menuItems.map(item => 
      item.id === id ? { ...item, available: !item.available } : item
    );
    saveToStorage(updated);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'South Indian',
      price: '',
      image: '',
      description: '',
      available: true
    });
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Admin Panel - ZAICA RESTAURANT</h1>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Items</h3>
            <p>{menuItems.length}</p>
          </div>
          <div className="stat-card">
            <h3>Available</h3>
            <p>{menuItems.filter(i => i.available).length}</p>
          </div>
          <div className="stat-card">
            <h3>Unavailable</h3>
            <p>{menuItems.filter(i => !i.available).length}</p>
          </div>
        </div>

        <div className="menu-management">
          <div className="menu-header">
            <h2>Menu Management</h2>
            <button className="add-btn" onClick={() => setShowForm(true)}>+ Add New Item</button>
          </div>

          {showForm && (
            <div className="item-form">
              <h3>{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Item Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input
                      type="text"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="₹120"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows="2"
                  />
                </div>
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.available}
                      onChange={(e) => setFormData({...formData, available: e.target.checked})}
                    />
                    Available for ordering
                  </label>
                </div>
                <div className="form-actions">
                  <button type="submit" className="save-btn">{editingItem ? 'Update' : 'Save'}</button>
                  <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="menu-table">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.map(item => (
                  <tr key={item.id} className={!item.available ? 'unavailable' : ''}>
                    <td>
                      <img 
                        src={item.image || 'https://via.placeholder.com/50'} 
                        alt={item.name}
                        className="item-thumb"
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.price}</td>
                    <td>
                      <span className={`status ${item.available ? 'available' : 'unavailable'}`}>
                        {item.available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="toggle-btn"
                          onClick={() => toggleAvailability(item.id)}
                        >
                          {item.available ? 'OFF' : 'ON'}
                        </button>
                        <button 
                          className="edit-btn"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPanel({ onLogout }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('tilak_admin_logged_in') === 'true';
  });

  const handleLogin = () => {
    sessionStorage.setItem('tilak_admin_logged_in', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('tilak_admin_logged_in');
    setIsAuthenticated(false);
    onLogout();
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}

export { AdminPanel, getStoredMenu };
