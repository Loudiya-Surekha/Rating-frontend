import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get(`/admin/users/${id}`);
        setUser(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load user details");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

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
        <button className="btn btn-secondary" onClick={() => navigate("/admin/users")}>
          <i className="bi bi-arrow-left me-1"></i>Back to Users
        </button>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <button className="btn btn-outline-secondary mb-4" onClick={() => navigate("/admin/users")}>
          <i className="bi bi-arrow-left me-1"></i>Back to Users
        </button>

        <div className="card shadow-sm">
          <div className="card-header bg-white">
            <h4 className="mb-0">
              <i className="bi bi-person-circle me-2"></i>User Details
            </h4>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6">
                <table className="table table-borderless">
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted" style={{ width: "120px" }}>Name:</td>
                      <td>{user.name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Email:</td>
                      <td>{user.email}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Address:</td>
                      <td>{user.address || "—"}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Role:</td>
                      <td>
                        <span className={`badge ${
                          user.role === "ADMIN" ? "bg-danger" :
                          user.role === "OWNER" ? "bg-info" : "bg-secondary"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {user.role === "OWNER" && user.storeInfo && (
                <div className="col-md-6">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h5 className="card-title">
                        <i className="bi bi-shop me-2"></i>Store Information
                      </h5>
                      <table className="table table-borderless table-sm mb-0">
                        <tbody>
                          <tr>
                            <td className="fw-bold text-muted">Store Name:</td>
                            <td>{user.storeInfo.storeName}</td>
                          </tr>
                          <tr>
                            <td className="fw-bold text-muted">Store Email:</td>
                            <td>{user.storeInfo.storeEmail}</td>
                          </tr>
                          <tr>
                            <td className="fw-bold text-muted">Store Address:</td>
                            <td>{user.storeInfo.storeAddress || "—"}</td>
                          </tr>
                          <tr>
                            <td className="fw-bold text-muted">Rating:</td>
                            <td>
                              <span className="badge bg-warning text-dark fs-6">
                                ★ {user.storeInfo.avgRating > 0 ? user.storeInfo.avgRating : "N/A"}
                              </span>
                              <small className="text-muted ms-1">
                                ({user.storeInfo.totalRatings} ratings)
                              </small>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}