import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/admin/dashboard");
        setStats(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <h3 className="mb-4">
          <i className="bi bi-speedometer2 me-2"></i>Admin Dashboard
        </h3>

        {error && (
          <div className="alert alert-danger py-2">{error}</div>
        )}

        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card stat-card bg-primary text-white">
              <div className="card-body text-center py-4">
                <i className="bi bi-people-fill display-4 mb-2"></i>
                <div className="stat-number">{stats.totalUsers}</div>
                <div className="fs-6 opacity-75">Total Users</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card stat-card bg-success text-white">
              <div className="card-body text-center py-4">
                <i className="bi bi-shop display-4 mb-2"></i>
                <div className="stat-number">{stats.totalStores}</div>
                <div className="fs-6 opacity-75">Total Stores</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card stat-card bg-warning text-dark">
              <div className="card-body text-center py-4">
                <i className="bi bi-star-fill display-4 mb-2"></i>
                <div className="stat-number">{stats.totalRatings}</div>
                <div className="fs-6 opacity-75">Total Ratings</div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  <i className="bi bi-people me-2"></i>Manage Users
                </h5>
                <p className="text-muted">View, filter, and add users to the platform.</p>
                <a href="/admin/users" className="btn btn-outline-primary">
                  Go to Users <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  <i className="bi bi-shop me-2"></i>Manage Stores
                </h5>
                <p className="text-muted">View, filter, and add stores to the platform.</p>
                <a href="/admin/stores" className="btn btn-outline-success">
                  Go to Stores <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}