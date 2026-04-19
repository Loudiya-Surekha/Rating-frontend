import { useEffect, useState } from "react";
import API from "../services/api";

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/owner/dashboard");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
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

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <h3 className="mb-4">
          <i className="bi bi-speedometer2 me-2"></i>Store Owner Dashboard
        </h3>

        {/* Store Info */}
        <div className="row g-4 mb-4">
          <div className="col-md-6">
            <div className="card stat-card bg-primary text-white">
              <div className="card-body text-center py-4">
                <i className="bi bi-shop display-4 mb-2"></i>
                <h5>{data.store.name}</h5>
                <div className="opacity-75">{data.store.email}</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card bg-warning text-dark">
              <div className="card-body text-center py-4">
                <i className="bi bi-star-fill display-4 mb-2"></i>
                <div className="stat-number">
                  {data.store.avgRating > 0 ? data.store.avgRating : "N/A"}
                </div>
                <div>Average Rating</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card stat-card bg-success text-white">
              <div className="card-body text-center py-4">
                <i className="bi bi-people-fill display-4 mb-2"></i>
                <div className="stat-number">{data.store.totalRatings}</div>
                <div className="opacity-75">Total Ratings</div>
              </div>
            </div>
          </div>
        </div>

        {/* Ratings Table */}
        <div className="card shadow-sm">
          <div className="card-header bg-white">
            <h5 className="mb-0">
              <i className="bi bi-list-stars me-2"></i>User Ratings
            </h5>
          </div>
          <div className="card-body p-0">
            {data.ratings.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-star display-1 text-muted"></i>
                <p className="text-muted mt-3">No ratings yet.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>User Name</th>
                      <th>User Email</th>
                      <th>Rating</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.ratings.map((r) => (
                      <tr key={r._id}>
                        <td className="fw-semibold">{r.userName}</td>
                        <td>{r.userEmail}</td>
                        <td>
                          <span className="badge bg-warning text-dark">
                            {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                          </span>
                          <span className="ms-1">{r.rating}/5</span>
                        </td>
                        <td className="text-muted">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}