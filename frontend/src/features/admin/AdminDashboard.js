import React from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const stats = [
    { label: 'NEW ITEMS', value: 741 },
    { label: 'NEW ORDERS', value: 123 },
    { label: 'REFUNDS', value: 12 },
    { label: 'MESSAGE', value: 1 },
    { label: 'GROUPS', value: 4 },
  ];

  const sales = [
    { label: 'Confirmed', value: 68 },
    { label: 'Packed', value: 52 },
    { label: 'Refunded', value: 18 },
    { label: 'Shipped', value: 80 },
  ];

  const categories = [
    { label: 'Clothing', icon: '👕' },
    { label: 'Hats', icon: '🧢' },
    { label: 'Bags', icon: '👜' },
    { label: 'Skates', icon: '🛼' },
    { label: 'Backpacks', icon: '🎒' },
    { label: 'Glasses', icon: '👓' },
  ];

  const stores = [
    { name: 'Manchester, UK', employees: 23, items: 308, orders: 2 },
    { name: 'Yorkshire, UK', employees: 11, items: 291, orders: 15 },
    { name: 'Hull, UK', employees: 5, items: 41, orders: 11 },
    { name: 'Leicester, UK', employees: 16, items: 261, orders: 8 },
  ];

  const maxSales = Math.max(...sales.map(s => s.value));

  return (
    <div className="dashboard">
      <section className="card">
        <h2 className="card-title">Recent Activity</h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="row">
        <div className="card sales-card">
          <h2 className="card-title">Sales</h2>
          <div className="bar-chart">
            {sales.map((s) => (
              <div key={s.label} className="bar-wrap">
                <div
                  className="bar"
                  style={{ height: `${(s.value / maxSales) * 100}%` }}
                />
                <div className="bar-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card categories-card">
          <h2 className="card-title">Top Item Categories</h2>
          <div className="categories-grid">
            {categories.map((c) => (
              <div key={c.label} className="category-card">
                <div className="category-icon">{c.icon}</div>
                <div className="category-label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="row">
        <div className="card stock-card">
          <h2 className="card-title">Stock Numbers</h2>
          <ul className="stock-list">
            <li><span>Low stock items</span><span>12</span></li>
            <li><span>Item categories</span><span>6</span></li>
            <li><span>Refunded items</span><span>1</span></li>
          </ul>
        </div>

        <div className="card stores-card">
          <h2 className="card-title">Stores List</h2>
          <table className="stores-table">
            <thead>
              <tr>
                <th>Store</th>
                <th>Employees</th>
                <th>Items</th>
                <th>Orders</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((st) => (
                <tr key={st.name}>
                  <td>{st.name}</td>
                  <td>{st.employees}</td>
                  <td>{st.items}</td>
                  <td>{st.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
