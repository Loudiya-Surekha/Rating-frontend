import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import SortableHeader from "../components/SortableHeader.jsx";

function StarRating({ rating, onRate }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="d-inline-flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          role="button"
          style={{
            cursor: "pointer",
            fontSize: "1.5rem",
            color: star <= (hover || rating) ? "#ffc107" : "#e0e0e0",
            transition: "color 0.15s"
          }}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onRate(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ratingMsg, setRatingMsg] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchAddress, setSearchAddress] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const navigate = useNavigate();

  const fetchStores = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchName) params.name = searchName;
      if (searchAddress) params.address = searchAddress;
      if (sortBy) {
        params.sortBy = sortBy;
        params.sortOrder = sortOrder;
      }
      const res = await API.get("/stores", { params });
      setStores(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load stores");
    } finally {
      setLoading(false);
    }
  }, [searchName, searchAddress, sortBy, sortOrder]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchStores();
  }, [navigate, fetchStores]);

  const rate = async (storeId, rating) => {
    try {
      await API.post("/rating", { storeId, rating });
      setRatingMsg("Rating submitted!");
      setTimeout(() => setRatingMsg(""), 2000);
      fetchStores();
    } catch (err) {
      setRatingMsg(err.response?.data?.message || "Failed to submit rating");
      setTimeout(() => setRatingMsg(""), 3000);
    }
  };

  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <h3 className="mb-4">
          <i className="bi bi-shop me-2"></i>All Stores
        </h3>

        {/* Search Filters */}
        <div className="filter-section">
          <div className="row g-3">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Search by store name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Search by address..."
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100" onClick={fetchStores}>
                <i className="bi bi-search me-1"></i>Search
              </button>
            </div>
          </div>
        </div>

        {ratingMsg && (
          <div className="alert alert-info py-2 alert-dismissible fade show" role="alert">
            {ratingMsg}
          </div>
        )}

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted">Loading stores...</p>
          </div>
        ) : stores.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-shop display-1 text-muted"></i>
            <p className="text-muted fs-5 mt-3">No stores found.</p>
          </div>
        ) : (
          <>
            {/* Table View */}
            <div className="table-responsive bg-white rounded shadow-sm">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <SortableHeader label="Store Name" field="name" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
                    <th>Address</th>
                    <th>Overall Rating</th>
                    <th>Your Rating</th>
                    <th>Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((store) => (
                    <tr key={store._id}>
                      <td className="fw-semibold">{store.name}</td>
                      <td className="text-muted">{store.address || "—"}</td>
                      <td>
                        <span className="badge bg-warning text-dark">
                          ★ {store.avgRating > 0 ? store.avgRating.toFixed(1) : "N/A"}
                        </span>
                        <small className="text-muted ms-1">
                          ({store.totalRatings})
                        </small>
                      </td>
                      <td>
                        {store.userRating > 0 ? (
                          <span className="badge bg-success">
                            ★ {store.userRating}
                          </span>
                        ) : (
                          <span className="text-muted">Not rated</span>
                        )}
                      </td>
                      <td>
                        <StarRating
                          rating={store.userRating}
                          onRate={(r) => rate(store._id, r)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}